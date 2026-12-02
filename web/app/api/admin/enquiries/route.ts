import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { getEnquiries, saveEnquiries } from "@/lib/store";

async function allowed() {
  const jar = await cookies();
  return verifySession(jar.get(SESSION_COOKIE)?.value);
}

function csvCell(value: string) {
  return '"' + value.replace(/"/g, '""') + '"';
}

export async function GET() {
  if (!(await allowed())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const rows = getEnquiries();
  const header = ["id", "createdAt", "status", "name", "countryCode", "phone", "email", "city", "plotSize", "budget", "contactMethod", "interest", "message", "plotId", "estimate", "page", "referrer", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "crmDelivered"];
  const lines = [header.join(",")].concat(rows.map((row) => header.map((key) => csvCell(String(row[key as keyof typeof row] ?? ""))).join(",")));
  return new NextResponse(lines.join("\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=akru-enquiries.csv" } });
}

export async function PATCH(request: Request) {
  if (!(await allowed())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const id = body && typeof body === "object" && "id" in body ? String((body as { id: unknown }).id) : "";
  const status = body && typeof body === "object" && "status" in body ? String((body as { status: unknown }).status) : "";
  if (!["new", "contacted", "closed"].includes(status)) return NextResponse.json({ error: "Unknown status." }, { status: 400 });
  const rows = getEnquiries();
  const row = rows.find((item) => item.id === id);
  if (!row) return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  row.status = status as "new" | "contacted" | "closed";
  saveEnquiries(rows);
  return NextResponse.json({ ok: true });
}
