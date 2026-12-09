import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Project Gallery", description: "Akru City project gallery, renders and walkthroughs." };

export default async function GalleryPage() {
  const site = (await getSite());
  return (
    <>
      <PageHero eyebrow="Gallery" title="Project Gallery and Virtual Walkthrough" lede="Explore renders, plans and lifestyle visuals from Akru City." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Gallery media={site.media} videos={site.videos} tourUrl={site.tourUrl} />
      </section>
    </>
  );
}
