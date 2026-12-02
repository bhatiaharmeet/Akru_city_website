import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Amenities", description: "Planned features at Akru City, subject to the approved brochure and final specifications." };

const items = [
  ["Premium entrance gate", "/images/entrance.jpg", "Artistic impression. The approved brochure entrance has not been supplied."],
  ["Planned internal roads", "/images/roads.jpg", "Artistic impression, subject to confirmed road specifications."],
  ["Plot demarcation", "/images/hero.jpg", "Artistic impression of organised plots. Not the approved layout."],
  ["Landscaped surroundings", "/images/roads.jpg", "Artistic impression of landscaping."],
  ["Planned street lighting", "/images/roads.jpg", "Artistic impression of proposed street lighting."],
  ["Green and open spaces", "/images/hero.jpg", "Artistic impression. Open-space areas follow the approved layout when it is published."],
  ["Utility infrastructure", "", "Listed as planned. Confirmed utility specifications have not been uploaded."],
  ["Residential development planning", "/images/villa.jpg", "Sample home concept. A home is not included in the plot price."],
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero eyebrow="Subject to approved plans" title="Project Amenities" lede="These features are listed for the project and remain subject to the brochure and management-approved specifications. They are not shown as completed site work." />
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2">
        {items.map(([title, src, note]) => (
          <article key={title} className="bg-white">
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={note} className="aspect-[16/10] w-full object-cover" />
            ) : <div className="grid aspect-[16/10] place-items-center bg-sage p-6 text-sm">Specification to be confirmed</div>}
            <div className="p-6">
              <h2 className="font-serif text-3xl text-green">{title}</h2>
              <p className="mt-2 text-sm">{note}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
