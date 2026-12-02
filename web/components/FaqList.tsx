"use client";

import { useState } from "react";

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {faqs.map((item, i) => (
        <div key={item.q} className="bg-white">
          <button type="button" className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-2xl text-green" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {item.q}
            <span aria-hidden="true">{open === i ? "–" : "+"}</span>
          </button>
          {open === i && <p className="px-5 pb-5 text-sm">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
