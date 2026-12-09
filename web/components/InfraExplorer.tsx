"use client";

import { useState } from "react";

const items = [
  { title: "Dholera Special Investment Region", status: "Official programme", href: "https://dholera.gujarat.gov.in", body: "Dholera SIR is a planned industrial and urban region in Gujarat. The Government of Gujarat publishes project updates on its Dholera portal." },
  { title: "Delhi–Mumbai Industrial Corridor", status: "National corridor", href: "https://www.nicdc.in", body: "The Delhi–Mumbai Industrial Corridor is a national industrial corridor programme led by the National Industrial Corridor Development Corporation." },
  { title: "Ahmedabad–Dholera Expressway", status: "Highway link", href: "https://nhai.gov.in", body: "The Ahmedabad–Dholera Expressway connects Ahmedabad with the Dholera region. Highway information is published by the National Highways Authority of India." },
  { title: "Dholera International Airport", status: "Airport project", href: "https://www.aai.aero", body: "Dholera International Airport is the planned airport for the region. Official airport information is published by the Airports Authority of India." },
  { title: "Semiconductor manufacturing", status: "Industry focus", href: "https://www.pib.gov.in", body: "Semiconductor manufacturing has been part of public government announcements connected with Dholera." },
  { title: "Industrial development", status: "Planned zones", href: "https://dholera.gujarat.gov.in", body: "Industrial areas form part of the published planning for Dholera SIR." },
  { title: "ABCD Building", status: "Administrative landmark", href: "https://dholera.gujarat.gov.in", body: "The ABCD Building is an administrative landmark associated with Dholera in public references." },
  { title: "Smart infrastructure", status: "City planning", href: "https://dholera.gujarat.gov.in", body: "Dholera has been planned as a smart industrial city in official programme material." },
  { title: "Proposed metro connectivity", status: "Proposed", href: "https://www.pib.gov.in", body: "Metro connectivity has been discussed as a proposed link for the wider Dholera region." },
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
