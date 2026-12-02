import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { PageHero } from "@/components/PageHero";
import { compute, formatINR } from "@/lib/pricing";
import { getSite } from "@/lib/store";
import type { PlotCategory } from "@/lib/types";

export const metadata: Metadata = { title: "Pricing and Cost Calculator", description: "Calculate an Akru City plot from ₹9,999 per sq. yd. PLC is ₹1,000 per sq. yd. on preferential plots. Development charges are additional." };

export default async function PricingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const site = (await getSite());
  const area = typeof q.area === "string" ? q.area : "200";
  const category: PlotCategory = q.category === "preferential" ? "preferential" : "standard";
  const plot = typeof q.plot === "string" ? q.plot : "";
  const standard = compute(site.pricing, 200, "standard");
  const pref = compute(site.pricing, 200, "preferential");
  const plc = formatINR(site.pricing.plcPerSqYd);
  return (
    <>
      <PageHero eyebrow="Transparent pricing" title="Premium Land Ownership. Accessible Investment." lede="Basic sale price, PLC and development charges are shown separately. You can calculate without sharing personal details." />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-4 bg-white p-6 md:grid-cols-4">
          <p><span className="label">Basic sale price</span><br /><b className="num">{formatINR(site.pricing.bspPerSqYd)}</b> per sq. yd.</p>
          <p><span className="label">PLC</span><br /><b className="num">{plc}</b> per sq. yd., wherever applicable</p>
          <p><span className="label">Development charges</span><br /><b>{site.pricing.developmentCharges.method === "unset" ? "Additional" : formatINR(site.pricing.developmentCharges.amount || 0)}</b></p>
          <p><span className="label">Stamp duty and registration</span><br /><b>As applicable</b></p>
        </div>
        {site.offer && <p className="mt-6 text-sm">{site.offer}</p>}
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] bg-white text-sm">
            <caption className="mb-3 text-left font-serif text-3xl text-green">Example for a 200 sq. yd. plot</caption>
            <thead><tr className="bg-green text-left text-ivory"><th className="p-3">Particulars</th><th className="p-3">Standard plot</th><th className="p-3">Preferential plot</th></tr></thead>
            <tbody>
              <tr><td className="p-3">Basic sale price</td><td className="p-3 num">{formatINR(standard.bsp)}</td><td className="p-3 num">{formatINR(pref.bsp)}</td></tr>
              <tr><td className="p-3">PLC</td><td className="p-3">Nil</td><td className="p-3 num">{formatINR(pref.plc)}</td></tr>
              <tr><td className="p-3">Development charges</td><td className="p-3">{standard.devConfigured ? formatINR(standard.dev || 0) : "Additional"}</td><td className="p-3">{pref.devConfigured ? formatINR(pref.dev || 0) : "Additional"}</td></tr>
              <tr><td className="p-3">Estimated cost</td><td className="p-3 num">{formatINR(standard.total ?? standard.subtotal)}</td><td className="p-3 num">{formatINR(pref.total ?? pref.subtotal)}</td></tr>
            </tbody>
          </table>
          <p className="mt-3 text-sm">Statutory charges and, where still unconfigured, development charges are additional in this example.</p>
        </div>
        <div className="mt-12" id="calculator">
          <Calculator pricing={site.pricing} initialArea={area} initialCategory={category} initialPlot={plot} whatsapp={site.contact.whatsapp} />
        </div>
      </section>
    </>
  );
}
