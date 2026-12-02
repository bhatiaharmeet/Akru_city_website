import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Contact Akru City", description: "Book a consultation, request a callback, the brochure, legal documents or a payment plan for Akru City." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const site = (await getSite());
  const intent = typeof q.intent === "string" ? q.intent : "site-visit";
  const plotId = typeof q.plot === "string" ? q.plot : "";
  const estimate = typeof q.estimate === "string" ? q.estimate : "";
  return (
    <>
      <PageHero eyebrow="Contact" title="Speak with Akru City." lede="Share your details and the project team will respond. A confirmation appears only after the enquiry is saved." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl text-green">Official contact</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li>Phone<br />{site.contact.phone || "Not yet published"}</li>
            <li>Email<br />{site.contact.email || "Not yet published"}</li>
            <li>Address<br />{site.contact.address || "Akru, near Dholera SIR, Gujarat"}</li>
          </ul>
          <p className="mt-6 text-sm">Only contact details approved for Akru City are shown. No other company is named here.</p>
        </div>
        <div className="bg-white p-6">
          <EnquiryForm intent={intent} plotId={plotId} estimate={estimate} />
        </div>
      </section>
    </>
  );
}
