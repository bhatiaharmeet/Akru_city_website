import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Location and Connectivity", description: "Akru City is in Akru, near Dholera SIR, Gujarat. Distances are published only when verified." };

const places = ["Akru Village", "Dholera SIR boundary", "Dholera International Airport", "Ahmedabad–Dholera Expressway", "ABCD Building", "Industrial development zones", "Semiconductor ecosystem", "Ahmedabad"];

export default async function LocationPage() {
  const site = (await getSite());
  const ready = site.map.lat !== null && site.map.lng !== null;
  const dest = ready ? site.map.lat + "," + site.map.lng : "";
  return (
    <>
      <PageHero eyebrow="Location" title="Connected to Tomorrow." lede="Akru City is in Akru, near Dholera SIR, Ahmedabad District, Gujarat. It is not described as inside Dholera SIR." />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl text-green">The relationship of the site</h2>
          <ul className="mt-6 space-y-3">
            {places.map((place) => <li key={place} className="border-b border-green/10 py-3">{place}</li>)}
          </ul>
          <p className="mt-6 text-sm">Distances and travel times are omitted until they are verified. No kilometre or minute figure is published on this page.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {ready ? <a className="btn btn-gold" href={"https://www.google.com/maps/dir/?api=1&destination=" + dest}>Get Directions</a> : <span className="btn btn-green-line opacity-70">Get Directions — coordinates not yet verified</span>}
            <Link className="btn btn-green" href="/contact?intent=site-visit">Book a Guided Site Visit</Link>
          </div>
        </div>
        <div className="min-h-80 bg-sage">
          {ready ? (
            <iframe title="Map of the verified Akru City coordinates" className="h-full min-h-80 w-full border-0" src={"https://maps.google.com/maps?q=" + dest + "&z=12&output=embed"} />
          ) : (
            <div className="grid h-full min-h-80 place-items-center p-8 text-center text-sm">The map appears when verified project coordinates are added in the dashboard. A guessed pin is not shown.</div>
          )}
        </div>
      </section>
    </>
  );
}
