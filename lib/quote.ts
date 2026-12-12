// Shared constants + validation for quote requests (used by the form and the API route).
import { isOutsideUsualArea } from "./serviceArea";

/** How a request from outside the usual area is marked for the owners. Decided from the ZIP alone. */
export function areaFlag(zip: string) {
  const outOfArea = isOutsideUsualArea(zip);
  return {
    outOfArea,
    subjectPrefix: outOfArea ? "[Outside usual area] " : "",
    rows: (outOfArea ? [["Outside usual area", "yes"]] : []) as [string, string][],
  };
}
export const MAX_IMAGES = 5;
export const MAX_IMAGE_BYTES = 1_200_000; // per image, after client-side compression
export const MAX_TOTAL_BYTES = 4_000_000; // stays under Vercel's 4.5MB request limit
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

/** Identify an image by its magic bytes — never trust the client-declared MIME type. */
export function sniffImageType(buf: Uint8Array): (typeof ALLOWED_IMAGE_TYPES)[number] | null {
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (
    buf.length > 12 &&
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) return "image/webp";
  return null;
}

export const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export const MAX_REQUEST_BYTES = 4_500_000;
export const HONEYPOT_FIELD = "lc_hp_field";

/** Optional "Preferred Time" choices. Anything else is treated as not given. */
export const PREFERRED_TIMES = ["Morning", "Afternoon", "Flexible"] as const;
export type PreferredTime = (typeof PREFERRED_TIMES)[number];
export const sanitizePreferredTime = (value: string): PreferredTime | "" =>
  PREFERRED_TIMES.find((t) => t === value.trim()) ?? "";
export const CONTACT_FALLBACK =
  "Please email us at lordkiqs@gmail.com or call (407) 536-7428.";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Phone: digits, spaces, dashes, dots, parentheses, optional leading "+",
 * optional extension (ext 12, ext. 12, x12, #12). Needs 10-15 digits before the extension.
 * Used by BOTH the form and the API route so they can never disagree.
 */
export function isValidPhone(input: string): boolean {
  const value = input.trim();
  const main = value.replace(/\s*(?:ext\.?|x|#)\s*\d{1,6}$/i, "");
  if (!/^\+?[\d\s\-.()]+$/.test(main)) return false;
  const digits = main.replace(/\D/g, "").length;
  return digits >= 10 && digits <= 15;
}

/**
 * Contact rule shared by the form and the API: at least one of phone or email,
 * and whatever is provided must be valid. Returns the problem per field.
 */
export function contactErrors(email: string, phone: string): { email?: string; phone?: string } {
  const e = email.trim();
  const p = phone.trim();
  if (!e && !p) return { phone: "Enter a phone number or an email", email: "Enter a phone number or an email" };
  const errors: { email?: string; phone?: string } = {};
  if (e && !EMAIL_RE.test(e)) errors.email = "Please enter a valid email address";
  if (p && !isValidPhone(p)) errors.phone = "Enter a valid phone number with at least 10 digits";
  return errors;
}
