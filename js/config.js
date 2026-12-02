/*
 * Akru City - single editable source for pricing, contacts, inventory and copy
 * that must stay consistent across the calculator, master plan and PDF cost sheet.
 * Values marked null / "" were NOT supplied in the design documents and are left
 * unconfigured on purpose (never guessed).
 */
window.AKRU_CONFIG = {
  project: {
    name: "Akru City",
    tagline: "A Bond with Happiness",
    location: "Akru, near Dholera SIR, Gujarat"
  },

  pricing: {
    currency: "INR",
    bspPerSqYd: 9999,
    plcPerSqYd: 1000,

    // Development charges. Not supplied in the documents.
    //   method: "unset"   -> shown as "Additional" (never treated as zero)
    //   method: "perSqYd" -> amount x area
    //   method: "fixed"   -> approved fixed charge
    developmentCharges: { method: "unset", amount: null },

    // Statutory / other charges are always listed separately, never folded in.
    statutoryNote: "Stamp duty, registration and other applicable charges are payable separately, as applicable.",

    quickSizes: [117, 150, 171.94, 200, 250, 300],
    defaultArea: 200,
    maxArea: 100000
  },

  disclaimer:
    "This estimate is indicative and does not constitute a booking confirmation or sale agreement. " +
    "Prices are subject to revision and availability. Development charges, applicable PLC, stamp duty, " +
    "registration and other charges are payable as applicable. Final pricing must be confirmed by an " +
    "authorised project representative.",

  // Approved contact details were not supplied. Leave empty until confirmed.
  // phone / whatsapp: digits with country code, e.g. "91XXXXXXXXXX"
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    brochureUrl: ""
  },

  // Real inventory was not supplied and must not be invented.
  // Add objects like { id: "A-01", area: 200, category: "standard" | "preferential", status: "available" }.
  // Append ?demo=1 to master-plan.html to preview the interaction with clearly labelled SAMPLE plots.
  inventory: { plots: [] },

  demoInventory: [
    { id: "SAMPLE-01", area: 117, category: "standard" },
    { id: "SAMPLE-02", area: 150, category: "standard" },
    { id: "SAMPLE-03", area: 171.94, category: "preferential" },
    { id: "SAMPLE-04", area: 200, category: "standard" },
    { id: "SAMPLE-05", area: 200, category: "preferential" },
    { id: "SAMPLE-06", area: 250, category: "standard" },
    { id: "SAMPLE-07", area: 300, category: "preferential" },
    { id: "SAMPLE-08", area: 117, category: "preferential" }
  ],

  // Lead capture. Set endpoint to a secure backend / CRM webhook that accepts JSON POST.
  // While empty, forms validate but report that the service is not connected (no false success).
  leads: { endpoint: "" }
};
