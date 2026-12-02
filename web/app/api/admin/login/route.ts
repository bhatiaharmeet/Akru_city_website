import { NextResponse } from "next/server";
import { adminConfigured, passwordOk, SESSION_COOKIE, signSession } from "@/lib/auth";

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "The dashboard is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET." }, { status: 503 });
  }
  const body = await request.json().catch(() => null);
  const password = body && typeof body === "object" && "password" in body ? String((body as { password: unknown }).password) : "";
  if (!passwordOk(password)) return NextResponse.json({ error: "That password was not accepted." }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, signSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}
