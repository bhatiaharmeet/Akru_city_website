import type { Metadata } from "next";
import { MasterPlan } from "@/components/MasterPlan";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Interactive Master Plan", description: "Select an Akru City plot when inventory is published. Availability is subject to confirmation." };

export default async function MasterPlanPage() {
  const site = (await getSite());
  return (
    <>
      <PageHero eyebrow="Master plan" title="Interactive Master Plan" lede="Zoom, pan and select a plot once inventory is uploaded. The approved legal layout is a separate document." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <MasterPlan plots={site.plots} pricing={site.pricing} />
      </section>
    </>
  );
}
