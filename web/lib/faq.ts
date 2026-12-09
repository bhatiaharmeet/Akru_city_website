import { formatArea, formatINR } from "./pricing";
import type { SiteContent } from "./types";

export function buildFaqs(site: SiteContent) {
  const bsp = formatINR(site.pricing.bspPerSqYd);
  const plc = formatINR(site.pricing.plcPerSqYd);
  const sizes = site.pricing.quickSizes.map((n) => formatArea(n) + " sq. yd.").join(", ");
  const dev = site.pricing.developmentCharges;
  const devAnswer =
    dev.method === "perSqYd" && dev.amount !== null
      ? "Development charges are " + formatINR(dev.amount) + " per sq. yd. Stamp duty, registration and other statutory charges are additional."
      : dev.method === "fixed" && dev.amount !== null
        ? "A fixed development charge of " + formatINR(dev.amount) + " applies. Stamp duty, registration and other statutory charges are additional."
        : "Development charges are additional. Contact the project team for the current rate.";
  const inventory = site.plots.length
    ? site.plots.length + " plots are listed on Plot Availability with size and status."
    : "Illustrative plot sizes for pricing include " + sizes + ". Contact the team for current availability.";
  const plan = site.paymentPlan.published && site.paymentPlan.rows.length
    ? "The payment schedule is: " + site.paymentPlan.rows.map((row) => row.milestone + " — " + row.detail).join("; ") + "."
    : "Request the payment plan and the project team will share the current schedule.";
  const approvals = site.documents.map((doc) => doc.title + ": " + doc.status).join(". ") + ".";
  const brochure = site.contact.brochureUrl
    ? "Use Download Brochure in the header, footer, or mobile bar."
    : "Submit a Download Brochure enquiry and the project team will share it.";

  return [
    { q: "Where is Akru City located?", a: "Akru City is in Akru, near Dholera SIR, Ahmedabad District, Gujarat, India." },
    { q: "What is the current plot price?", a: "The basic sale price is " + bsp + " per square yard." },
    { q: "What are development charges?", a: devAnswer },
    { q: "What is PLC?", a: "Preferential location charges are " + plc + " per square yard on preferential plots. A standard plot has no PLC." },
    { q: "What plot sizes are available?", a: inventory },
    { q: "What is the payment plan?", a: plan },
    { q: "What legal approvals are available?", a: approvals },
    { q: "Is registration open?", a: "See Sale Deed and Registration Information on Legal Documents, or submit an enquiry." },
    { q: "Can I construct a house?", a: "Akru City is a residential plotted development. Construction follows applicable permissions and approved plans." },
    { q: "Is Akru City inside Dholera SIR?", a: "Akru City is in Akru, near Dholera SIR, Ahmedabad District, Gujarat." },
    { q: "Can NRIs purchase plots?", a: "NRI buyers can submit an NRI enquiry. The project team will confirm eligibility." },
    { q: "How can I arrange a site visit?", a: "Use Book Consultation and share your contact details." },
    { q: "How can I download the brochure?", a: brochure },
    { q: "How can I check plot availability?", a: "Open Plot Availability or the master plan." },
  ];
}
