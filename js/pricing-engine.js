/* Pure pricing logic (browser + Node). One source: AKRU_CONFIG.pricing. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.AkruPricing = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function parseArea(raw, pricing) {
    var max = (pricing && pricing.maxArea) || 100000;
    if (raw === null || raw === undefined) return { ok: false, error: "Enter a plot area in sq. yd." };
    var s = String(raw).trim().replace(/,/g, "");
    if (s === "") return { ok: false, error: "Enter a plot area in sq. yd." };
    if (/^-\s*\d*\.?\d+$/.test(s)) return { ok: false, error: "Plot area must be greater than zero." };
    if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return { ok: false, error: "Enter numbers only, for example 171.94." };
    var n = Number(s);
    if (!isFinite(n)) return { ok: false, error: "Enter a valid number." };
    if (n <= 0) return { ok: false, error: "Plot area must be greater than zero." };
    if (n > max) return { ok: false, error: "Plot area must be " + max.toLocaleString("en-IN") + " sq. yd. or less." };
    return { ok: true, value: n };
  }

  function compute(pricing, area, category) {
    var preferential = category === "preferential";
    var bsp = round2(area * pricing.bspPerSqYd);
    var plc = preferential ? round2(area * pricing.plcPerSqYd) : 0;
    var dc = pricing.developmentCharges || { method: "unset", amount: null };
    var devConfigured = false, dev = null;
    if (dc.method === "perSqYd" && typeof dc.amount === "number" && dc.amount >= 0) {
      devConfigured = true; dev = round2(dc.amount * area);
    } else if (dc.method === "fixed" && typeof dc.amount === "number" && dc.amount >= 0) {
      devConfigured = true; dev = round2(dc.amount);
    }
    var subtotal = round2(bsp + plc);
    return {
      area: area,
      category: preferential ? "preferential" : "standard",
      rate: pricing.bspPerSqYd,
      bsp: bsp,
      plc: plc,
      plcApplies: preferential,
      devConfigured: devConfigured,
      dev: dev,
      subtotal: subtotal,
      total: devConfigured ? round2(subtotal + dev) : null
    };
  }

  var nf = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  var nfArea = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 4 });
  var nf2 = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function formatINR(n) {
    return "\u20B9" + (Number.isInteger(n) ? nf.format(n) : nf2.format(n));
  }
  function formatArea(n) {
    return nfArea.format(n);
  }

  return { parseArea: parseArea, compute: compute, formatINR: formatINR, formatArea: formatArea, round2: round2 };
});
