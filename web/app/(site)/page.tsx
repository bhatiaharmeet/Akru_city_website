import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroMedia } from "@/components/HeroMedia";
import { Reveal } from "@/components/Reveal";
import { formatINR } from "@/lib/pricing";
import { getSite } from "@/lib/store";
import { DISCLAIMER } from "@/lib/types";

const highlights = [
  ["Premium Residential Plots", "M3 20V9l9-5 9 5v11M8 20v-6h8v6"],
  ["Strategic Location Near Dholera SIR", "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"],
  ["Thoughtfully Planned Development", "M4 7h16M4 12h16M4 17h10"],
  ["₹9,999 Per Sq. Yd.", "M12 3v18M17 7.5c0-1.8-2-3-5-3s-5 1.4-5 3 2 2.8 5 3 5 1.2 5 3-2.2 3-5 3-5-1.2-5-3"],
  ["Site Visit Assistance", "M5 5h14v14H5zM5 9h14M8 3v4M16 3v4"],
  ["Documentation Assistance", "M7 3h7l4 4v14H7zM14 3v4h4"],
];

const reasons = [
  ["Strategic Location", "Akru, near Dholera SIR, Ahmedabad District, Gujarat."],
  ["Accessible Investment", "A published basic sale price of ₹9,999 per square yard."],
  ["Infrastructure-Led Growth Potential", "The surrounding region is planned around industry and infrastructure. Returns are not guaranteed."],
  ["Planned Residential Environment", "A residential plotted development, with features subject to approved plans."],
  ["Transparent Pricing", "Basic sale price, PLC and development charges are stated separately. The calculator does not ask for your name."],
  ["Professional Customer Support", "Site visits, callbacks, documents and payment plans can be requested from the project team."],
];

export default async function HomePage() {
  const site = (await getSite());
  const price = formatINR(site.pricing.bspPerSqYd);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: "Akru City",
    description: site.seoDescription,
    slogan: "A Bond With Happiness",
    address: { "@type": "PostalAddress", addressLocality: "Akru", addressRegion: "Gujarat", addressCountry: "IN" },
    offers: { "@type": "Offer", priceCurrency: "INR", price: String(site.pricing.bspPerSqYd), description: "Basic sale price per square yard. Development charges additional." },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative min-h-screen overflow-hidden bg-green-d text-ivory">
        <div className="absolute inset-0">
          <HeroMedia />
          <div className="absolute inset-0 bg-gradient-to-r from-green-d via-green-d/80 to-green/20" />
        </div>
        <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 pt-28 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-serif text-sm tracking-[0.35em] text-gold">AKRU CITY</p>
            <p className="mt-3 text-xs font-bold tracking-[0.28em] uppercase text-gold">A Bond With Happiness</p>
            <h1 className="mt-6 font-serif text-5xl leading-[0.95] font-medium md:text-7xl">Own a Piece of <em className="text-gold">Tomorrow. Today.</em></h1>
            <p className="mt-6 max-w-xl text-lg text-sage">Discover premium residential plots near Dholera, where the possibilities of tomorrow meet the opportunities of today.</p>
            <p className="mt-8 border-l-2 border-gold pl-4"><strong className="num block text-3xl">{price} Per Sq. Yd.</strong><span className="text-sm text-sage">Development charges additional. PLC applicable on designated plots.</span></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-gold" href="#project">Explore Project</a>
              <Link className="btn btn-line" href={site.contact.brochureUrl || "/contact?intent=brochure"}>Download Brochure</Link>
              <Link className="btn btn-line" href="/pricing">Calculate Plot Price</Link>
              <Link className="btn btn-line" href="/contact?intent=site-visit">Book Consultation</Link>
            </div>
          </div>
          <div id="enquire" className="bg-ivory p-6 text-char">
            <h2 className="font-serif text-3xl text-green">Enquire</h2>
            <p className="mt-2 mb-4 text-sm">Tell us how to reach you. The price calculator never requires these details.</p>
            <EnquiryForm compact intent="site-visit" />
          </div>
        </div>
      </section>

      <section className="bg-white" aria-label="Project highlights">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {highlights.map(([label, path]) => (
            <li key={label} className="border-green/10 px-4 py-8 text-center md:border-r">
              <svg viewBox="0 0 24 24" className="mx-auto h-8 w-8 stroke-gold" fill="none" strokeWidth="1.4" aria-hidden="true"><path d={path} /></svg>
              <p className="mt-3 text-xs font-bold tracking-[0.12em] uppercase">{label === "₹9,999 Per Sq. Yd." ? price + " Per Sq. Yd." : label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="project" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <p className="eyebrow text-green">Akru City</p>
          <h2 className="mt-4 font-serif text-5xl leading-none text-green md:text-6xl">Your Land. Your Legacy. Your Future.</h2>
          <p className="mt-6">Akru City is a thoughtfully planned residential plotted development located in Akru, near Dholera SIR, Gujarat.</p>
          <p className="mt-4">Designed for visionary investors and aspiring homeowners, the project offers an opportunity to own land in a region undergoing significant industrial and infrastructure development.</p>
          <p className="mt-4">Whether you are planning your future home or looking to acquire a long-term land asset, Akru City brings together strategic location, accessible pricing and a vision for tomorrow.</p>
          <Link href="/about" className="btn btn-green mt-8">About Akru City</Link>
        </Reveal>
        <Reveal>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/entrance.jpg" alt="Artistic impression of a contemporary stone entrance. Not the approved brochure gate, which has not been supplied." className="w-full object-cover" />
            <figcaption className="mt-3 text-sm text-green/80">Artistic impression. The approved entrance design has not been supplied.</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="bg-sage px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-green">Why Dholera?</p>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl text-green">The Future of Urban India Is Taking Shape Here.</h2>
          <p className="mt-4 max-w-2xl">A reading of the public institutions around Dholera. No unverified statistic or completion date is published here.</p>
          <Link href="/why-dholera" className="btn btn-green mt-8">Read the Dholera story</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-serif text-5xl text-green">A Strategic Location. A Thoughtful Investment.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reasons.map(([title, copy]) => (
            <Reveal key={title} className="bg-white p-6">
              <h3 className="font-serif text-3xl text-green">{title}</h3>
              <p className="mt-3 text-sm">{copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-green px-6 py-20 text-ivory md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">Clear pricing</p>
            <h2 className="mt-4 font-serif text-5xl">Premium Land Ownership. Accessible Investment.</h2>
            <p className="mt-4 text-4xl num">{price} <span className="text-lg">per sq. yd.</span></p>
            <p className="mt-3 text-sage">Development charges additional. PLC applicable on designated plots.</p>
            <Link href="/pricing" className="btn btn-gold mt-8">Calculate Your Plot Price</Link>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/family.jpg" alt="Lifestyle image of an Indian family in a garden. Not a photograph of Akru City residents." className="w-full object-cover" />
            <figcaption className="mt-3 text-sm text-sage">Lifestyle image. Not a photograph of the project or its residents.</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="font-serif text-5xl text-green">Your Land. Your Legacy.</h2>
        <p className="mt-4">See the project with the team, or price a plot before you share any personal details.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className="btn btn-gold" href="/contact?intent=site-visit">Book Consultation</Link>
          <Link className="btn btn-green-line" href="/pricing">Calculate Your Plot Price</Link>
        </div>
        <p className="mt-10 text-xs leading-relaxed text-green/70">{DISCLAIMER}</p>
      </section>
    </>
  );
}
