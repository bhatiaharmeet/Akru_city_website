"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { buildPdf, PdfPage, wrap } from "@/lib/pdf";
import { compute, devLabel, formatArea, formatINR, parseArea } from "@/lib/pricing";
import { track } from "@/lib/track";
import { DISCLAIMER, type PlotCategory, type Pricing } from "@/lib/types";

export function Calculator({ pricing, initialArea = "200", initialCategory = "standard", initialPlot = "", whatsapp = "" }: {
  pricing: Pricing;
  initialArea?: string;
  initialCategory?: PlotCategory;
  initialPlot?: string;
  whatsapp?: string;
}) {
  const reduce = useReducedMotion();
  const [area, setArea] = useState(initialArea);
  const [category, setCategory] = useState<PlotCategory>(initialCategory === "preferential" ? "preferential" : "standard");
  const [plot, setPlot] = useState(initialPlot);
  const [name, setName] = useState("");
  const parsed = parseArea(area, pricing.maxArea);
  const quote = parsed.ok ? compute(pricing, parsed.value, category) : null;

  const share = useMemo(() => {
    if (!quote) return "#";
    const lines = [
      "Akru City estimate",
      "Area: " + formatArea(quote.area) + " sq. yd.",
      "Category: " + (quote.plcApplies ? "Preferential location" : "Standard"),
      "Basic sale price: " + formatINR(quote.bsp),
      "PLC: " + (quote.plcApplies ? formatINR(quote.plc) : "Nil"),
      "Development charges: " + (quote.devConfigured && quote.dev !== null ? formatINR(quote.dev) : "Additional"),
      quote.total !== null ? "Estimated total: " + formatINR(quote.total) : "Estimated cost: " + formatINR(quote.subtotal) + " + development and statutory charges",
    ];
    const text = encodeURIComponent(lines.join("\n"));
    return whatsapp ? "https://wa.me/" + whatsapp + "?text=" + text : "https://wa.me/?text=" + text;
  }, [quote, whatsapp]);

  function download() {
    if (!quote) return;
    const page = new PdfPage();
    page.rect(0, 0, 595, 150, "#103B32");
    page.text("AKRU CITY", 48, 58, { font: "F3", size: 28, color: "#F8F5EE" });
    page.text("A Bond With Happiness", 48, 84, { size: 11, color: "#C9A96E" });
    page.text("Plot cost sheet", 48, 118, { size: 12, color: "#F8F5EE" });
    const rows = [
      ["Date", new Date().toLocaleDateString("en-IN")],
      ["Customer", name.trim() || "Not provided"],
      ["Plot", plot.trim() || "Not selected"],
      ["Area", formatArea(quote.area) + " sq. yd."],
      ["Category", quote.plcApplies ? "Preferential location" : "Standard"],
      ["Basic sale price rate", formatINR(quote.rate) + " per sq. yd."],
      ["Basic sale price", formatINR(quote.bsp)],
      ["PLC", quote.plcApplies ? formatINR(quote.plc) : "Nil"],
      ["Development charges", quote.devConfigured && quote.dev !== null ? formatINR(quote.dev) : "Additional"],
      ["Stamp duty and registration", "As applicable"],
      [quote.total !== null ? "Estimated total" : "Estimated cost", quote.total !== null ? formatINR(quote.total) : formatINR(quote.subtotal)],
    ];
    rows.forEach((row, i) => {
      const y = 190 + i * 28;
      page.text(row[0], 48, y, { size: 11 });
      page.text(row[1], 547, y, { size: 11, align: "right", font: "F2" });
      page.line(48, y + 8, 547, "#DCE5DC");
    });
    let y = 190 + rows.length * 28 + 20;
    wrap(DISCLAIMER, 9, 500).forEach((line) => {
      page.text(line, 48, y, { size: 9, color: "#202824" });
      y += 13;
    });
    page.text("Amounts are shown as Rs. because this PDF font has no rupee sign.", 48, y + 8, { size: 9 });
    const blob = buildPdf([page]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Akru-City-Cost-Sheet-" + formatArea(quote.area).replace(/,/g, "") + "sqyd.pdf";
    a.click();
    URL.revokeObjectURL(url);
    track("cost_sheet_download", { area: String(quote.area) });
  }

  const query = quote
    ? "intent=site-visit&area=" + quote.area + "&category=" + quote.category + "&plot=" + encodeURIComponent(plot) + "&estimate=" + encodeURIComponent(formatINR(quote.total ?? quote.subtotal))
    : "intent=site-visit";

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="bg-white p-6 md:p-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl text-green">Calculate Your Plot Price</h2>
          <p className="num text-gold">{formatINR(pricing.bspPerSqYd)} / sq. yd.</p>
        </div>
        <p className="mt-2 text-sm">Your Land. Your Investment. Your Future.</p>
        <fieldset className="mt-8">
          <legend className="label">Plot area</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {pricing.quickSizes.map((size) => (
              <button key={size} type="button" className={"min-h-12 border px-3 text-sm num " + (area === String(size) ? "border-green bg-green text-ivory" : "border-green/20")} onClick={() => setArea(String(size))}>
                {formatArea(size)}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="field mt-6">
          <label htmlFor="calc-area">Custom area (sq. yd.)</label>
          <input id="calc-area" value={area} inputMode="decimal" onChange={(e) => setArea(e.target.value)} />
          <p className="text-sm text-green/70">Decimals are accepted, for example 171.94. Sizes are editable by management.</p>
          {!parsed.ok && <p className="err" role="alert">{parsed.error}</p>}
        </div>
        <fieldset className="mt-6 grid gap-3 sm:grid-cols-2">
          <legend className="label sm:col-span-2">Plot category</legend>
          {(["standard", "preferential"] as PlotCategory[]).map((value) => (
            <label key={value} className={"flex min-h-16 cursor-pointer items-center gap-3 border p-3 " + (category === value ? "border-gold" : "border-green/15")}>
              <input type="radio" name="category" checked={category === value} onChange={() => setCategory(value)} />
              <span><b className="block">{value === "standard" ? "Standard plot" : "Preferential location plot"}</b><span className="text-sm">{value === "standard" ? "No PLC" : formatINR(pricing.plcPerSqYd) + " / sq. yd."}</span></span>
            </label>
          ))}
        </fieldset>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="field"><label htmlFor="calc-plot">Plot number</label><input id="calc-plot" value={plot} onChange={(e) => setPlot(e.target.value)} /></div>
          <div className="field"><label htmlFor="calc-name">Name on the cost sheet</label><input id="calc-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        </div>
        <p className="mt-3 text-sm">No personal details are required to calculate.</p>
      </div>
      <div className="bg-green p-6 text-ivory md:p-8" aria-live="polite">
        <h3 className="font-serif text-3xl">Your estimate</h3>
        {quote ? (
          <>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4"><dt>Area</dt><dd className="num">{formatArea(quote.area)} sq. yd.</dd></div>
              <div className="flex justify-between gap-4"><dt>Category</dt><dd>{quote.plcApplies ? "Preferential location" : "Standard"}</dd></div>
              <div className="flex justify-between gap-4"><dt>Basic sale price</dt><dd className="num">{formatINR(quote.bsp)}</dd></div>
              <div className="flex justify-between gap-4"><dt>PLC</dt><dd className="num">{quote.plcApplies ? formatINR(quote.plc) : "Nil"}</dd></div>
              <div className="flex justify-between gap-4"><dt>Development charges</dt><dd className="num">{devLabel(quote)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Stamp duty and registration</dt><dd>As applicable</dd></div>
            </dl>
            <div className="mt-8 border-t border-ivory/20 pt-6">
              <p className="text-xs tracking-[0.18em] uppercase text-gold">{quote.total !== null ? "Estimated total" : "Estimated cost"}</p>
              <motion.p key={String(quote.total ?? quote.subtotal) + quote.category} className="num mt-2 font-serif text-5xl" initial={reduce ? false : { opacity: 0.35, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                {formatINR(quote.total ?? quote.subtotal)}
              </motion.p>
              <p className="mt-2 text-sm text-sage">{quote.total !== null ? "Statutory charges are payable separately." : "Development charges additional. Statutory charges are payable separately."}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" className="btn btn-gold" onClick={download}>Download Cost Sheet PDF</button>
              <a className="btn btn-line" href={share} target="_blank" rel="noreferrer" onClick={() => track("whatsapp_click", { source: "estimate" })}>Share Estimate on WhatsApp</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link className="btn btn-line !min-h-10" href={"/contact?intent=payment-plan&" + query}>Request Payment Plan</Link>
              <Link className="btn btn-line !min-h-10" href={"/contact?" + query}>Book Consultation</Link>
              <Link className="btn btn-line !min-h-10" href={"/contact?intent=callback&" + query}>Request Callback</Link>
            </div>
          </>
        ) : (
          <p className="mt-6 text-sage">Enter a plot area to see the estimate.</p>
        )}
      </div>
    </div>
  );
}
