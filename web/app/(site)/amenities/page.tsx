import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Amenities", description: "Project amenities at Akru City near Dholera SIR." };

const items = [
  ["Premium entrance gate", "/images/entrance.jpg"],
  ["Planned internal roads", "/images/roads.jpg"],
  ["Plot demarcation", "/images/hero.jpg"],
  ["Landscaped surroundings", "/images/roads.jpg"],
  ["Planned street lighting", "/images/roads.jpg"],
  ["Green and open spaces", "/images/hero.jpg"],
  ["Utility infrastructure", ""],
  ["Residential development planning", "/images/villa.jpg"],
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero eyebrow="Amenities" title="Project Amenities" lede="Entrance, roads, lighting, open spaces and utilities planned across Akru City." />
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2">
        {items.map(([title, src]) => (
          <article key={title} className="bg-white">
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={title} className="aspect-[16/10] w-full object-cover" />
            ) : <div className="aspect-[16/10] w-full bg-sage" />}
            <div className="p-6">
              <h2 className="font-serif text-3xl text-green">{title}</h2>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
