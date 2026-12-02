import type { Metadata } from "next";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { buildFaqs } from "@/lib/faq";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "FAQs", description: "Answers about Akru City location, price, PLC, development charges, visits and availability, using only published project information." };

export default async function FaqPage() {
  const faqs = buildFaqs((await getSite()));
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="Questions" title="Frequently Asked Questions" lede="Answers use the information published for Akru City. Where a fact is not confirmed, the answer says so." />
      <section className="mx-auto max-w-3xl px-6 py-20">
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
