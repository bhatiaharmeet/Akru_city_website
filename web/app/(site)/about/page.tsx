import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "About Akru City", description: "Akru City is a residential plotted development in Akru, near Dholera SIR, Gujarat." };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="A Bond With Happiness" title="Your Land. Your Legacy. Your Future." lede="A thoughtfully planned residential plotted development in Akru, near Dholera SIR, Gujarat." />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div className="space-y-4">
          <p>Akru City is a thoughtfully planned residential plotted development located in Akru, near Dholera SIR, Gujarat.</p>
          <p>Designed for visionary investors and aspiring homeowners, the project offers an opportunity to own land in a region undergoing significant industrial and infrastructure development.</p>
          <p>Whether you are planning your future home or looking to acquire a long-term land asset, Akru City brings together strategic location, accessible pricing and a vision for tomorrow.</p>
          <p className="text-sm">Survey number 1205/P is subject to document verification. The project is described as near Dholera SIR. This page does not place it inside the SIR.</p>
        </div>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/family.jpg" alt="Lifestyle image of an Indian family together outdoors" className="w-full object-cover" />
          <figcaption className="mt-3 text-sm">Lifestyle image. Not a photograph of Akru City residents or the site.</figcaption>
        </figure>
      </section>
    </>
  );
}
