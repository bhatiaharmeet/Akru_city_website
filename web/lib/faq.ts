import { formatArea, formatINR } from "./pricing";
import type { SiteContent } from "./types";

export function buildFaqs(site: SiteContent) {
  const bsp = formatINR(site.pricing.bspPerSqYd);
  const plc = formatINR(site.pricing.plcPerSqYd);
  const sizes = site.pricing.quickSizes.map((n) => formatArea(n) + " sq. yd.").join(", ");
  const dev = site.pricing.developmentCharges;
  const devAnswer =
    dev.method === "perSqYd" && dev.amount !== null
      ? "Development charges are published at " + formatINR(dev.amount) + " per sq. yd. Stamp duty, registration and other statutory charges remain additional."
      : dev.method === "fixed" && dev.amount !== null
        ? "A fixed development charge of " + formatINR(dev.amount) + " is published. Stamp duty, registration and other statutory charges remain additional."
        : "Development charges are additional. A specific rate has not been published on this website, and they are not treated as zero.";
  const inventory = site.plots.length
    ? "Management has published " + site.plots.length + " plots. Sizes and status are shown on Plot Availability and remain subject to confirmation at the time of booking."
    : "A published inventory has not been uploaded. Illustrative calculator sizes are " + sizes + ". Those sizes are for pricing only and are not a statement of what is available.";
  const plan = site.paymentPlan.published && site.paymentPlan.rows.length
    ? "The published schedule is: " + site.paymentPlan.rows.map((row) => row.milestone + " — " + row.detail).join("; ") + "."
    : "A payment schedule has not been published. Use Request Payment Plan. This website does not invent a schedule or copy one from another development.";
  const approvals = site.documents.map((doc) => doc.title + ": " + doc.status).join(". ") + ".";
  const brochure = site.contact.brochureUrl
    ? "Use Download Brochure in the header, footer, or mobile bar."
    : "The brochure file has not been published. Submit a Download Brochure enquiry and the project team can share it when it is available.";

  return [
    { q: "Where is Akru City located?", a: "Akru City is in Akru, near Dholera SIR, Ahmedabad District, Gujarat, India. Survey number 1205/P is subject to document verification." },
    { q: "What is the current plot price?", a: "The basic sale price is " + bsp + " per square yard. Prices are subject to change and plot availability." },
    { q: "What are development charges?", a: devAnswer },
    { q: "What is PLC?", a: "Preferential location charges are " + plc + " per square yard on applicable preferential plots. A standard plot has no PLC." },
    { q: "What plot sizes are available?", a: inventory },
    { q: "What is the payment plan?", a: plan },
    { q: "What legal approvals are available?", a: approvals + " Nothing on this website should be read as a granted approval unless the status says the document is published." },
    { q: "Is registration open?", a: "Registration status has not been confirmed on this website beyond the document status above. Submit an enquiry and the project team will confirm the current position." },
    { q: "Can I construct a house?", a: "Akru City is a residential plotted development. Construction is subject to applicable permissions and approved plans. This website does not confirm that building permission has been granted." },
    { q: "Is Akru City inside Dholera SIR?", a: "Akru City is described as near Dholera SIR. This website does not state that the project is inside Dholera SIR." },
    { q: "Can NRIs purchase plots?", a: "NRI buyers can submit an NRI enquiry. Eligibility to purchase is subject to applicable law and confirmation by the project. This website does not state that a purchase is approved." },
    { q: "How can I arrange a site visit?", a: "Use Book Consultation and share your contact details. A visit is confirmed only when the project team responds." },
    { q: "How can I download the brochure?", a: brochure },
    { q: "How can I check plot availability?", a: site.plots.length ? "Open Plot Availability or the master plan. The colour key shows the status uploaded by management, and it remains subject to confirmation." : "Open Plot Availability. Until management uploads inventory, no plot is marked available, booked, or on hold." },
  ];
}
