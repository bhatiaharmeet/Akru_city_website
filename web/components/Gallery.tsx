"use client";

import { useEffect, useState } from "react";
import type { GalleryCategory, MediaItem } from "@/lib/types";

const labels: Record<GalleryCategory, string> = {
  site: "Actual Site Photographs",
  renders: "Architectural Renders",
  plan: "Master Plan",
  progress: "Development Progress",
  dholera: "Dholera Infrastructure",
  homes: "Sample Home Concepts",
};

const empty: Record<GalleryCategory, string> = {
  site: "Genuine site photographs have not been supplied by project management. Generated images are not shown as site photographs.",
  renders: "No architectural renders have been published in this category.",
  plan: "The approved legal layout is shown here only when the drawing is supplied. Aerial images elsewhere on the site are artistic impressions, not the legal layout.",
  progress: "Development-progress photographs have not been supplied.",
  dholera: "Licensed photographs of Dholera infrastructure have not been added. Generated images are not used in this category.",
  homes: "No sample home concepts have been published.",
};

export function Gallery({ media, videos, tourUrl }: { media: MediaItem[]; videos: { title: string; url: string }[]; tourUrl: string }) {
  const [cat, setCat] = useState<GalleryCategory>("renders");
  const [open, setOpen] = useState<MediaItem | null>(null);
  const items = media.filter((item) => item.category === cat);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist">
        {(Object.keys(labels) as GalleryCategory[]).map((key) => (
          <button key={key} type="button" role="tab" aria-selected={cat === key} className={"min-h-12 border px-3 text-xs font-bold tracking-[0.12em] uppercase " + (cat === key ? "border-green bg-green text-ivory" : "border-green/20")} onClick={() => setCat(key)}>
            {labels[key]}
          </button>
        ))}
      </div>
      {items.length === 0 ? (
        <p className="mt-8 border border-dashed border-green/30 p-8 text-sm">{empty[cat]}</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <button key={item.id} type="button" className="bg-white text-left" onClick={() => setOpen(item)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} className="aspect-[16/10] w-full object-cover" />
              <span className="block p-4 text-sm"><b className="mb-1 block font-serif text-2xl text-green">{labels[item.category]}</b>{item.caption}</span>
            </button>
          ))}
        </div>
      )}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="bg-white p-6">
          <h3 className="font-serif text-3xl text-green">Video walkthrough</h3>
          {videos.length === 0 ? <p className="mt-3 text-sm">A walkthrough video has not been published.</p> : videos.map((video) => (
            <p key={video.url} className="mt-4"><a className="text-green underline" href={video.url}>{video.title}</a></p>
          ))}
        </section>
        <section className="bg-sage p-6">
          <h3 className="font-serif text-3xl text-green">360-degree tour</h3>
          {tourUrl ? <p className="mt-3"><a className="text-green underline" href={tourUrl}>Open the virtual tour</a></p> : <p className="mt-3 text-sm">A 360-degree virtual site tour will appear here when it is supplied.</p>}
        </section>
      </div>
      {open && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-green-d/95 p-4" role="dialog" aria-modal="true" aria-label={open.alt}>
          <button type="button" className="btn btn-line absolute top-4 right-4" onClick={() => setOpen(null)}>Close</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open.src} alt={open.alt} className="max-h-[80vh] max-w-full object-contain" />
          <p className="absolute bottom-6 max-w-3xl text-center text-sm text-ivory">{open.caption}</p>
        </div>
      )}
    </div>
  );
}
