import { createHash, createHmac, timingSafeEqual } from "crypto";

const MAX_AGE_MS = 12 * 60 * 60 * 1000;

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
}

export function passwordOk(input: string) {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || !input) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export function signSession() {
  const exp = Date.now() + MAX_AGE_MS;
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  const body = String(exp);
  const sig = createHmac("sha256", secret).update(body).digest("base64url");
  return body + "." + sig;
}

export function verifySession(token?: string) {
  if (!token || !process.env.ADMIN_SESSION_SECRET) return false;
  const [body, sig] = token.split(".");
  if (!body || !sig) return false;
  const expected = createHmac("sha256", process.env.ADMIN_SESSION_SECRET).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  const exp = Number(body);
  return Number.isFinite(exp) && exp > Date.now();
}

export const SESSION_COOKIE = "akru_session";
