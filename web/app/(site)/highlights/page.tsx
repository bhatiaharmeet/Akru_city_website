import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { formatINR } from "@/lib/pricing";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Project Highlights", description: "Premium residential plots near Dholera SIR, with published pricing and site-visit assistance." };

const items = [
  ["Premium Residential Plots", "A residential plotted development for a future home or a long-term land asset."],
  ["Strategic Location Near Dholera SIR", "Akru, near Dholera SIR, Ahmedabad District, Gujarat. The project is not described as inside the SIR."],
  ["Thoughtfully Planned Development", "Roads, demarcation, lighting and open spaces are described as planned and remain subject to approved specifications."],
  ["Published basic sale price", "The basic sale price is stated per square yard. Development charges and applicable PLC are additional."],
  ["Site Visit Assistance", "A site visit can be requested. It is confirmed when the project team responds."],
  ["Documentation Assistance", "Legal documents can be requested. Only verified statuses are published."],
];

export default async function HighlightsPage() {
  const site = (await getSite());
  return (
    <>
      <PageHero eyebrow="At a glance" title="Project Highlights" lede="Six facts that can be stated from the published project information." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        {items.map(([title, copy]) => (
          <article key={title} className="bg-white p-6">
            <h2 className="font-serif text-3xl text-green">{title === "Published basic sale price" ? formatINR(site.pricing.bspPerSqYd) + " per sq. yd." : title}</h2>
            <p className="mt-3 text-sm">{copy}</p>
          </article>
        ))}
      </section>
    </>
  );
}
