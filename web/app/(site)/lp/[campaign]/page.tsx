import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";
import { formatINR } from "@/lib/pricing";
import { getSite } from "@/lib/store";

const campaigns: Record<string, { title: string; lede: string; intent: string }> = {
  google: { title: "Residential plots near Dholera", lede: "Akru City. A published basic sale price, a calculator, and a way to request a visit.", intent: "site-visit" },
  facebook: { title: "A Bond With Happiness", lede: "Premium residential plots in Akru, near Dholera SIR.", intent: "brochure" },
  instagram: { title: "Own a Piece of Tomorrow. Today.", lede: "A plotted development for a future home or a long-term land asset.", intent: "site-visit" },
  nri: { title: "An enquiry for NRIs", lede: "Share your details. Eligibility to purchase is confirmed by the project under applicable law.", intent: "nri" },
};

export async function generateMetadata({ params }: { params: Promise<{ campaign: string }> }): Promise<Metadata> {
  const { campaign } = await params;
  const item = campaigns[campaign];
  return { title: item?.title || "Akru City", description: item?.lede || "", robots: { index: false, follow: true } };
}

export default async function LandingPage({ params }: { params: Promise<{ campaign: string }> }) {
  const { campaign } = await params;
  const item = campaigns[campaign];
  if (!item) notFound();
  const site = (await (await getSite()));
  return (
    <section className="bg-green px-6 pt-32 pb-20 text-ivory">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Akru City</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">{item.title}</h1>
          <p className="mt-6 text-lg text-sage">{item.lede}</p>
          <p className="num mt-8 text-4xl">{formatINR(site.pricing.bspPerSqYd)} <span className="text-base">per sq. yd.</span></p>
          <p className="text-sm text-sage">Development charges additional. PLC applicable on designated plots.</p>
          <Link href="/pricing" className="btn btn-line mt-8">Calculate Plot Price</Link>
        </div>
        <div className="bg-ivory p-6 text-char">
          <EnquiryForm intent={item.intent} />
        </div>
      </div>
    </section>
  );
}
