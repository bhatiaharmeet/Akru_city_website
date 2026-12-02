import type { PlotCategory, Pricing, Quote } from "./types";

export function round2(n: number) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const inr2 = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const areaFmt = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 });

export function formatINR(n: number) {
  return "\u20B9" + (Number.isInteger(n) ? inr.format(n) : inr2.format(n));
}

export function formatArea(n: number) {
  return areaFmt.format(n);
}

export function parseArea(raw: string, max = 100000): { ok: true; value: number } | { ok: false; error: string } {
  const s = String(raw ?? "").trim().replace(/,/g, "");
  if (s === "") return { ok: false, error: "Enter a plot area in sq. yd." };
  if (/^-\s*\d*\.?\d+$/.test(s)) return { ok: false, error: "Plot area must be greater than zero." };
  if (!/^(?:\d*\.?\d+|\d+\.)$/.test(s)) return { ok: false, error: "Enter numbers only, for example 171.94." };
  const n = Number(s);
  if (!Number.isFinite(n)) return { ok: false, error: "Enter a valid number." };
  if (n <= 0) return { ok: false, error: "Plot area must be greater than zero." };
  if (n > max) return { ok: false, error: "Plot area must be " + max.toLocaleString("en-IN") + " sq. yd. or less." };
  return { ok: true, value: n };
}

export function compute(pricing: Pricing, area: number, category: PlotCategory): Quote {
  const preferential = category === "preferential";
  const bsp = round2(area * pricing.bspPerSqYd);
  const plc = preferential ? round2(area * pricing.plcPerSqYd) : 0;
  const dc = pricing.developmentCharges || { method: "unset" as const, amount: null };
  let devConfigured = false;
  let dev: number | null = null;
  if (dc.method === "perSqYd" && typeof dc.amount === "number" && dc.amount >= 0) {
    devConfigured = true;
    dev = round2(dc.amount * area);
  } else if (dc.method === "fixed" && typeof dc.amount === "number" && dc.amount >= 0) {
    devConfigured = true;
    dev = round2(dc.amount);
  }
  const subtotal = round2(bsp + plc);
  return {
    area,
    category: preferential ? "preferential" : "standard",
    rate: pricing.bspPerSqYd,
    bsp,
    plc,
    plcApplies: preferential,
    devConfigured,
    dev,
    subtotal,
    total: devConfigured && dev !== null ? round2(subtotal + dev) : null,
  };
}

export function devLabel(quote: Quote) {
  return quote.devConfigured && quote.dev !== null ? formatINR(quote.dev) : "Development Charges Additional";
}
