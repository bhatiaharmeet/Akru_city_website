import type { Metadata } from "next";
import { InfraExplorer } from "@/components/InfraExplorer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Why Dholera", description: "Why Dholera: the institutions and infrastructure around Akru City, linked to official sources, without unverified statistics." };

export default function WhyPage() {
  return (
    <>
      <PageHero eyebrow="Why Dholera?" title="The Future of Urban India Is Taking Shape Here." lede="Akru City is in Akru, near Dholera SIR. The notes below point to official sources and do not add completion dates or investment figures." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <InfraExplorer />
      </section>
    </>
  );
}
