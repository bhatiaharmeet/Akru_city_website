"use client";

import { useState } from "react";

const items = [
  { title: "Dholera Special Investment Region", status: "Status not confirmed here", href: "https://dholera.gujarat.gov.in", body: "Dholera SIR is a planned industrial and urban region in Gujarat. The Government of Gujarat publishes notices on its Dholera portal. This website does not restate area, investment or completion figures." },
  { title: "Delhi–Mumbai Industrial Corridor", status: "Status not confirmed here", href: "https://www.nicdc.in", body: "The Delhi–Mumbai Industrial Corridor is a national industrial corridor programme described by the National Industrial Corridor Development Corporation. This page links to that source and does not add figures of its own." },
  { title: "Ahmedabad–Dholera Expressway", status: "Status not confirmed here", href: "https://nhai.gov.in", body: "The Ahmedabad–Dholera Expressway is a road connection between Ahmedabad and Dholera. The National Highways Authority of India publishes highway information. Distance and opening status are not stated here." },
  { title: "Dholera International Airport", status: "Status not confirmed here", href: "https://www.aai.aero", body: "Dholera International Airport is an airport project for the region. The Airports Authority of India is the official airport source. This website does not state that the airport is operational and does not give a travel time from Akru." },
  { title: "Semiconductor manufacturing", status: "Status not confirmed here", href: "https://www.pib.gov.in", body: "Semiconductor manufacturing has been the subject of public government announcements connected with Dholera. This website does not name a plant as operational." },
  { title: "Industrial development", status: "Status not confirmed here", href: "https://dholera.gujarat.gov.in", body: "Industrial areas are part of the published planning for Dholera SIR. Occupants and completion are not listed here." },
  { title: "ABCD Building", status: "Photograph not yet licensed", href: "https://dholera.gujarat.gov.in", body: "The ABCD Building is an administrative building associated with Dholera in public references. A licensed photograph and a confirmed description of its current use have not been added." },
  { title: "Smart infrastructure", status: "Status not confirmed here", href: "https://dholera.gujarat.gov.in", body: "Dholera has been planned as a smart industrial city in official programme material. Utilities serving Akru City are listed only when the project specifications confirm them." },
  { title: "Proposed metro connectivity", status: "Proposed — no route or date stated", href: "https://www.pib.gov.in", body: "Metro connectivity has been described as proposed in public discussion of the region. This website does not state a route, station or date, and it does not state that a metro serves the Akru City site." },
];

export function InfraExplorer() {
  const [index, setIndex] = useState(0);
  const item = items[index];
  return (
    <div className="grid gap-8 md:grid-cols-[280px_minmax(0,1fr)]">
      <div role="tablist" aria-label="Dholera topics" className="flex flex-col">
        {items.map((topic, i) => (
          <button key={topic.title} type="button" role="tab" aria-selected={i === index} className={"border-b border-green/10 px-3 py-3 text-left text-sm " + (i === index ? "bg-green text-ivory" : "bg-white")} onClick={() => setIndex(i)}>
            {topic.title}
          </button>
        ))}
      </div>
      <article className="bg-white p-8" role="tabpanel">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold">{item.status}</p>
        <h3 className="mt-3 font-serif text-4xl text-green">{item.title}</h3>
        <p className="mt-4">{item.body}</p>
        <a className="mt-6 inline-block text-sm font-semibold text-green underline" href={item.href}>Official source</a>
      </article>
    </div>
  );
}
