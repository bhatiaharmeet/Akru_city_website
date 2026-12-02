import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { DISCLAIMER } from "@/lib/types";

export const metadata: Metadata = { title: "Terms and Conditions", description: "Terms for using the Akru City website, including the pricing disclaimer." };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms" title="Terms and Conditions" lede="Using this website means you have read the pricing and imagery notice below." />
      <article className="mx-auto max-w-3xl space-y-4 px-6 py-20 text-sm">
        <p>{DISCLAIMER}</p>
        <p>Calculations are estimates from the rates published on the site at the time you use them. A calculation is not a booking, an allotment or a sale agreement.</p>
        <p>Plot availability shown after inventory is uploaded remains subject to confirmation. An empty inventory means availability has not been published.</p>
        <p>Artistic impressions are not the approved brochure, the approved layout, or photographs of the site.</p>
        <p>Akru City is the brand of this website. Names of public authorities are used only to point to their own sources.</p>
      </article>
    </>
  );
}
