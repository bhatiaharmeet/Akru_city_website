import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { formatArea } from "@/lib/pricing";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Plot Availability", description: "Akru City plot availability is published only from management inventory and remains subject to confirmation." };

const label = { available: "Available", booked: "Booked", hold: "On hold", unavailable: "Not available" };

export default async function AvailabilityPage() {
  const site = (await getSite());
  return (
    <>
      <PageHero eyebrow="Inventory" title="Plot Availability" lede="Availability is subject to confirmation. Nothing is marked sold or available until management uploads the inventory." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        {site.plots.length === 0 ? (
          <p className="border border-dashed border-green/30 bg-white p-8">Plot availability has not been published.</p>
        ) : (
          <table className="w-full bg-white text-left text-sm">
            <thead className="bg-green text-ivory"><tr><th className="p-3">Plot</th><th className="p-3">Area</th><th className="p-3">Category</th><th className="p-3">Corner</th><th className="p-3">Status</th></tr></thead>
            <tbody>
              {site.plots.map((plot) => (
                <tr key={plot.id} className="border-t border-green/10">
                  <td className="p-3">{plot.id}</td>
                  <td className="p-3">{formatArea(plot.area)} sq. yd.</td>
                  <td className="p-3">{plot.category === "preferential" ? "Preferential" : "Standard"}</td>
                  <td className="p-3">{plot.corner ? "Yes" : "No"}</td>
                  <td className="p-3">{label[plot.status]}. Subject to confirmation.</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Link href="/master-plan" className="btn btn-gold mt-8">Open the master plan</Link>
      </section>
    </>
  );
}
