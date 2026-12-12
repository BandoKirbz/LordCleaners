import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/quote";

export const runtime = "nodejs";

const AGENT_ID = "agent_4901m9mayrs2fqn8arrbsh8b42r2";
const MAX_AGE_SECONDS = 30 * 60;
const MAX_FUTURE_SECONDS = 5 * 60;
const MAX_BODY_BYTES = 5_000_000;

const FIELDS: [key: string, label: string][] = [
  ["caller_name", "Caller name"],
  ["callback_phone", "Callback phone"],
  ["email", "Email"],
  ["service_city_or_zip", "City / ZIP"],
  ["service_type", "Service type"],
  ["home_size", "Home size"],
  ["preferred_date_time", "Preferred date / time"],
  ["frequency", "Frequency"],
  ["airbnb_details", "Airbnb details"],
  ["pets", "Pets"],
  ["special_requests", "Special requests"],
  ["call_reason", "Call reason"],
  ["lead_quality", "Lead quality"],
  ["urgent_followup", "Urgent follow-up"],
  ["language", "Language"],
];

type Json = Record<string, unknown>;
const isObj = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

/** Everything from the payload is optional; coerce to a short single-purpose string. */
function str(v: unknown, max = 1000): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "string") return v.trim().slice(0, max);
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return "";
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function verifySignature(header: string | null, rawBody: string, secret: string): boolean {
  if (!header) return false;
  let t = "";
  const sigs: string[] = [];
  for (const part of header.split(",")) {
    const [k, ...rest] = part.trim().split("=");
    const v = rest.join("=");
    if (k === "t") t = v;
    else if (k === "v0") sigs.push(v);
  }
  const ts = Number(t);
  if (!t || !Number.isFinite(ts) || sigs.length === 0) return false;

  const age = Math.floor(Date.now() / 1000) - ts;
  if (age > MAX_AGE_SECONDS || age < -MAX_FUTURE_SECONDS) return false;

  const expected = createHmac("sha256", secret).update(`${t}.${rawBody}`).digest();
  return sigs.some((sig) => {
    if (!/^[0-9a-f]{64}$/i.test(sig)) return false;
    return timingSafeEqual(expected, Buffer.from(sig, "hex"));
  });
}

export async function POST(req: Request) {
  const secret = process.env.ELEVENLABS_WEBHOOK_SECRET;
  if (!secret) {
    console.error("ElevenLabs webhook not configured: set ELEVENLABS_WEBHOOK_SECRET");
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  const rawBody = await req.text();
  // content-length can be missing (chunked requests), so check what actually arrived too.
  if (Buffer.byteLength(rawBody) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }
  if(!verifySignature(req.headers.get("elevenlabs-signature"), rawBody, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: unknown;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!isObj(event) || event.type !== "post_call_transcription") {
    return NextResponse.json({ ok: true, ignored: "type" });
  }
  const data = isObj(event.data) ? event.data : {};
  if (data.agent_id !== AGENT_ID) {
    return NextResponse.json({ ok: true, ignored: "agent" });
  }

  const analysis = isObj(data.analysis) ? data.analysis : {};
  const collected = isObj(analysis.data_collection_results) ? analysis.data_collection_results : {};
  const metadata = isObj(data.metadata) ? data.metadata : {};
  const phoneCall = isObj(metadata.phone_call) ? metadata.phone_call : {};

  const f: Record<string, string> = {};
  for (const [key] of FIELDS) {
    const entry = collected[key];
    f[key] = isObj(entry) ? str(entry.value) : "";
  }
  const summary = str(analysis.transcript_summary, 3000);
  const callSuccessful = str(analysis.call_successful, 40);
  const durationSecs = Number(metadata.call_duration_secs);
  const duration = Number.isFinite(durationSecs)
    ? `${Math.floor(durationSecs / 60)}m ${Math.round(durationSecs % 60)}s`
    : "";
  const conversationId = str(data.conversation_id, 200);
  const callerNumber = str(phoneCall.external_number, 40);
  const urgent = /^(true|yes|1)$/i.test(f.urgent_followup);

  // tel: link only from characters a phone number can contain.
  const dialable = (f.callback_phone || callerNumber).replace(/[^\d+]/g, "");
  const telHref = dialable.replace(/\D/g, "").length >= 7 ? `tel:${dialable}` : "";
  const historyUrl = conversationId
    ? `https://elevenlabs.io/app/agents/history/${encodeURIComponent(conversationId)}`
    : "";

  const subject = oneLine(
    `${urgent ? "[URGENT] " : ""}New call lead: ${f.caller_name || "Unknown"} - ${
      f.service_type || f.call_reason || "General inquiry"
    } (${f.lead_quality || "unrated"})`,
  ).slice(0, 200);

  const rows: [string, string][] = FIELDS.map(([key, label]) => [label, f[key]] as [string, string]).filter(
    ([, v]) => v,
  );
  if (callerNumber && callerNumber !== f.callback_phone) rows.push(["Caller ID", callerNumber]);
  if (callSuccessful) rows.push(["Call outcome", callSuccessful]);
  if (duration) rows.push(["Duration", duration]);

  const html = `<div style="font-family:sans-serif;font-size:14px">
${urgent ? '<p style="color:#b91c1c;font-weight:bold">URGENT follow-up requested</p>' : ""}
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td valign="top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>
${summary ? `<h3>Summary</h3><p>${esc(summary).replace(/\n/g, "<br>")}</p>` : ""}
<p>${telHref ? `<a href="${esc(telHref)}" style="font-size:16px"><b>Tap to call ${esc(f.callback_phone || callerNumber)}</b></a><br>` : ""}${
    historyUrl ? `<a href="${esc(historyUrl)}">View conversation in ElevenLabs</a>` : ""
  }</p></div>`;
  const text = [
    urgent ? "URGENT follow-up requested" : "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    summary ? `\nSummary:\n${summary}` : "",
    telHref ? `\nCall: ${telHref.slice(4)}` : "",
    historyUrl ? `Conversation: ${historyUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL || "Lord Cleaners <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("Call lead email not configured: set RESEND_API_KEY and QUOTE_TO_EMAIL");
    return NextResponse.json({ error: "Email not configured" }, { status: 503 });
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // ElevenLabs retries on 5xx; this keeps a retry from sending a duplicate email.
        ...(conversationId ? { "Idempotency-Key": `call-lead-${conversationId}` } : {}),
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        ...(EMAIL_RE.test(f.email) ? { reply_to: f.email } : {}),
        subject,
        html,
        text,
      }),
    });
  } catch (err) {
    console.error("Call lead email request failed", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Email failed" }, { status: 500 });
  }
  if (!res.ok) {
    console.error("Call lead email failed", res.status, (await res.text().catch(() => "")).slice(0, 200));
    return NextResponse.json({ error: "Email failed" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

// POST only: any other method gets a 405 from Next automatically.
