import { NextResponse } from "next/server";
import {
  CONTACT_FALLBACK, EXT, HONEYPOT_FIELD, MAX_IMAGES, MAX_IMAGE_BYTES,
  MAX_REQUEST_BYTES, MAX_TOTAL_BYTES, areaFlag, contactErrors, sanitizePreferredTime, sniffImageType,
} from "@/lib/quote";
import { sqftOptionLabel } from "@/lib/pricing";
import { isValidZipFormat } from "@/lib/serviceArea";

export const runtime = "nodejs";

const TEXT_FIELDS = [
  "name", "email", "phone", "contactMethod", "propertyType", "squareFootage",
  "serviceType", "frequency", "bedrooms", "bathrooms", "zipCode", "hasPets",
  "specialRequests", "inHomeEstimate", "referralSource", "preferredDate", "preferredTime", "estimatedPrice",
] as const;
const MAX_LEN: Record<string, number> = { specialRequests: 2000, email: 254, name: 100 };

// Best-effort per-instance rate limit (use Upstash/Vercel KV for a hard global limit).
// Only SUCCESSFUL sends are recorded, so validation errors never lock anyone out.
const sends = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_SENDS = 5;
function recentSends(ip: string) {
  const now = Date.now();
  const recent = (sends.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  sends.set(ip, recent);
  return recent;
}
function recordSend(ip: string) {
  recentSends(ip).push(Date.now());
  if (sends.size > 5000) sends.clear();
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (recentSends(ip).length >= MAX_SENDS) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  // Same-origin check (CSRF / cross-site abuse).
  const origin = req.headers.get("origin");
  if (origin) {
    let originHost: string | null = null;
    try {
      originHost = new URL(origin).host;
    } catch {
      /* malformed Origin */
    }
    if (!originHost || originHost !== req.headers.get("host")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  // Reject oversized bodies before buffering them.
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_REQUEST_BYTES) {
    return NextResponse.json({ error: "Your photos are too large. Try fewer or smaller photos." }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill this, humans never see it. Pretend success.
  if (String(form.get(HONEYPOT_FIELD) ?? "").trim()) {
    console.warn("Quote honeypot triggered", { ip });
    return NextResponse.json({ ok: true });
  }

  const f: Record<string, string> = {};
  for (const k of TEXT_FIELDS) {
    f[k] = String(form.get(k) ?? "").slice(0, MAX_LEN[k] ?? 200).trim();
  }

  const badContact = Object.keys(contactErrors(f.email, f.phone)).length > 0;
  if (!f.name || badContact || !isValidZipFormat(f.zipCode) || !f.serviceType) {
    return NextResponse.json({ error: "Please check your name, phone or email, ZIP and service." }, { status: 400 });
  }

  const files = form.getAll("images").filter((v): v is File => typeof v !== "string");
  if (files.length > MAX_IMAGES) {
    return NextResponse.json({ error: `You can attach up to ${MAX_IMAGES} photos.` }, { status: 400 });
  }
  const attachments: { filename: string; content: string }[] = [];
  let total = 0;
  for (const [i, file] of files.entries()) {
    total += file.size;
    if (file.size > MAX_IMAGE_BYTES || total > MAX_TOTAL_BYTES) {
      return NextResponse.json({ error: "Photos are too large. Try fewer or smaller photos." }, { status: 413 });
    }
    const buf = new Uint8Array(await file.arrayBuffer());
    const type = sniffImageType(buf);
    if (!type) return NextResponse.json({ error: "Only JPG, PNG or WebP photos are allowed." }, { status: 415 });
    attachments.push({ filename: `photo-${i + 1}.${EXT[type]}`, content: Buffer.from(buf).toString("base64") });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL || "Lord Cleaners <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("Quote email not configured: set RESEND_API_KEY and QUOTE_TO_EMAIL");
    return NextResponse.json(
      { error: `Online quotes are temporarily unavailable. ${CONTACT_FALLBACK}`, code: "not_configured" },
      { status: 503 },
    );
  }

  const area = areaFlag(f.zipCode);
  const rows: [string, string][] = [
    ...area.rows,
    ["Estimated price (site calculator)", f.estimatedPrice || "n/a"],
    ["Service", f.serviceType], ["Property", f.propertyType || "Not specified"], ["Square footage", sqftOptionLabel(f.squareFootage)],
    ["Bedrooms / Bathrooms", `${f.bedrooms} / ${f.bathrooms}`], ["Frequency", f.frequency || "Not specified"],
    ["Preferred date", f.preferredDate || "Not specified"],
    ["Preferred Time", sanitizePreferredTime(f.preferredTime) || "Not specified"],
    ["Name", f.name], ["Email", f.email || "Not provided"], ["Phone", f.phone || "Not provided"],
    ["Contact method", f.contactMethod || "Not specified"], ["ZIP", f.zipCode],
    ["Pets", f.hasPets || "Not specified"],
    ["In-person estimate requested", f.inHomeEstimate === "Yes" ? "Yes" : "No"],
    ["Referral", f.referralSource || "Not specified"],
    ["Photos attached", String(attachments.length)],
    ["Special requests", f.specialRequests || "None"],
  ];
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: to.split(",").map((s) => s.trim()), ...(f.email ? { reply_to: f.email } : {}),
      subject: oneLine(`${area.subjectPrefix}Quote request: ${f.serviceType} - ${f.name}${attachments.length ? ` (${attachments.length} photos)` : ""}`),
      html, text, attachments,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: `Could not send your request. ${CONTACT_FALLBACK}` }, { status: 502 });
  }
  recordSend(ip);
  return NextResponse.json({ ok: true });
}
