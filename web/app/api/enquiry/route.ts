import { NextResponse } from "next/server";
import { INTENTS, type Enquiry } from "@/lib/types";
import { getEnquiries, getSite, saveEnquiries } from "@/lib/store";
import { leadratConfigured, sendToLeadrat } from "@/lib/crm";

const hits = new Map<string, number[]>();

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[^\S\n]+/g, " ").trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "The enquiry could not be read." }, { status: 400 });
  const data = body as Record<string, unknown>;
  if (clean(data.company_website, 80)) return NextResponse.json({ ok: true });
  if (typeof data.started === "number" && Date.now() - data.started < 1200) {
    return NextResponse.json({ error: "Please take a moment and send the form again." }, { status: 400 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many enquiries from this connection. Please try again shortly." }, { status: 429 });
  recent.push(now);
  hits.set(ip, recent);

  const name = clean(data.name, 80);
  const phone = clean(data.phone, 20).replace(/[^\d]/g, "");
  const email = clean(data.email, 120);
  const interest = clean(data.interest, 40);
  if (name.length < 2) return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
  if (!/^\d{8,15}$/.test(phone)) return NextResponse.json({ error: "Enter a valid mobile number." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Enter a valid email or leave it blank." }, { status: 400 });
  if (!INTENTS.some((item) => item.value === interest)) return NextResponse.json({ error: "Choose an enquiry type." }, { status: 400 });
  if (data.consent !== true) return NextResponse.json({ error: "Consent is required." }, { status: 400 });

  const enquiry: Enquiry = {
    id: now.toString(36) + Math.random().toString(36).slice(2, 8),
    createdAt: new Date().toISOString(),
    status: "new",
    name,
    countryCode: clean(data.countryCode, 8) || "+91",
    phone,
    email,
    city: clean(data.city, 80),
    plotSize: clean(data.plotSize, 40),
    budget: clean(data.budget, 40),
    contactMethod: clean(data.contactMethod, 40),
    interest,
    message: clean(data.message, 2000),
    plotId: clean(data.plotId, 40),
    estimate: clean(data.estimate, 80),
    page: clean(data.page, 160),
    referrer: clean(data.referrer, 300),
    utm_source: clean(data.utm_source, 80),
    utm_medium: clean(data.utm_medium, 80),
    utm_campaign: clean(data.utm_campaign, 80),
    utm_content: clean(data.utm_content, 80),
    utm_term: clean(data.utm_term, 80),
    crmDelivered: false,
  };

  const site = getSite();
  const deliveries: boolean[] = [];
  if (leadratConfigured()) deliveries.push(await sendToLeadrat(enquiry));
  if (site.integrations.crmWebhook.startsWith("https://")) {
    try {
      const res = await fetch(site.integrations.crmWebhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(enquiry), signal: AbortSignal.timeout(10000) });
      deliveries.push(res.ok);
    } catch {
      deliveries.push(false);
    }
  }
  enquiry.crmDelivered = deliveries.length > 0 && deliveries.every(Boolean);

  const rows = getEnquiries();
  rows.unshift(enquiry);
  saveEnquiries(rows.slice(0, 5000));
  return NextResponse.json({ ok: true });
}
