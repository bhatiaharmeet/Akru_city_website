import type { Enquiry } from "./types";

const LEADRAT_URL = "https://connect.leadrat.com/api/v1/integration/Website";

const interestLabel: Record<string, string> = {
  brochure: "Download Brochure",
  "price-list": "Request Price List",
  "site-visit": "Book a Site Visit",
  virtual: "Schedule Virtual Consultation",
  callback: "Request Callback",
  legal: "Request Legal Documents",
  "payment-plan": "Request Payment Plan",
  whatsapp: "WhatsApp Enquiry",
  nri: "NRI Enquiry",
};

function two(n: number) {
  return String(n).padStart(2, "0");
}

export function leadratConfigured() {
  return Boolean(process.env.LEADRAT_API_KEY);
}

export function toLeadrat(enquiry: Enquiry) {
  const d = new Date(enquiry.createdAt);
  const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
  const notes = [
    "Enquiry type: " + (interestLabel[enquiry.interest] || enquiry.interest),
    enquiry.plotId && "Plot: " + enquiry.plotId,
    enquiry.plotSize && "Preferred plot size: " + enquiry.plotSize + " sq. yd.",
    enquiry.estimate && "Estimate shown: " + enquiry.estimate,
    enquiry.contactMethod && "Preferred contact: " + enquiry.contactMethod,
    enquiry.message && "Message: " + enquiry.message,
    "Page: " + enquiry.page,
  ].filter(Boolean).join(" | ");

  const budget = enquiry.budget && enquiry.budget !== "Prefer not to say" ? enquiry.budget : "";

  return {
    name: enquiry.name,
    countryCode: enquiry.countryCode,
    mobile: enquiry.phone,
    email: enquiry.email,
    city: enquiry.city,
    project: process.env.LEADRAT_PROJECT || "Akru City",
    leadExpectedBudget: budget,
    notes,
    submittedDate: two(ist.getUTCDate()) + "-" + two(ist.getUTCMonth() + 1) + "-" + ist.getUTCFullYear(),
    submittedTime: two(ist.getUTCHours()) + ":" + two(ist.getUTCMinutes()) + ":" + two(ist.getUTCSeconds()),
    subSource: process.env.LEADRAT_SUBSOURCE || "Akru City Website",
    additionalProperties: {
      EnquiryType: interestLabel[enquiry.interest] || enquiry.interest,
      UtmSource: enquiry.utm_source,
      UtmMedium: enquiry.utm_medium,
      UtmCampaign: enquiry.utm_campaign,
      UtmContent: enquiry.utm_content,
      UtmTerm: enquiry.utm_term,
      Referrer: enquiry.referrer,
      WebsiteEnquiryId: enquiry.id,
    },
  };
}

export async function sendToLeadrat(enquiry: Enquiry): Promise<boolean> {
  const key = process.env.LEADRAT_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch(LEADRAT_URL, {
      method: "POST",
      headers: { "API-Key": key, "Content-Type": "application/json" },
      body: JSON.stringify([toLeadrat(enquiry)]),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
