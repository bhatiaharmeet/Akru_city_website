"use client";

import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/types";

function loadScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function ConsentBanner({ integrations }: { integrations: SiteContent["integrations"] }) {
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    try { setChoice(localStorage.getItem("akru-consent")); } catch { setChoice("denied"); }
  }, []);
  useEffect(() => {
    if (choice !== "granted") return;
    const w = window as Window & { dataLayer?: object[]; gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = w.gtag || function gtag() { w.dataLayer?.push(arguments as unknown as object); };
    if (integrations.gtm) loadScript("https://www.googletagmanager.com/gtm.js?id=" + integrations.gtm, "akru-gtm");
    if (integrations.ga4 || integrations.googleAds) {
      const id = integrations.ga4 || integrations.googleAds;
      loadScript("https://www.googletagmanager.com/gtag/js?id=" + id, "akru-gtag");
      w.gtag("js", new Date());
      if (integrations.ga4) w.gtag("config", integrations.ga4);
      if (integrations.googleAds) w.gtag("config", integrations.googleAds);
    }
    if (integrations.metaPixel) {
      loadScript("https://connect.facebook.net/en_US/fbevents.js", "akru-meta");
      const start = window.setInterval(() => {
        if (typeof w.fbq === "function") {
          w.fbq("init", integrations.metaPixel);
          w.fbq("track", "PageView");
          window.clearInterval(start);
        }
      }, 300);
    }
  }, [choice, integrations]);

  if (choice) return null;
  return (
    <div className="fixed inset-x-0 bottom-16 z-50 mx-auto max-w-3xl border border-green/15 bg-white p-5 shadow-sm md:bottom-6">
      <p className="text-sm">Akru City uses optional analytics only after you allow it. Enquiry forms work either way. Reject leaves measurement tags off.</p>
      <div className="mt-4 flex gap-3">
        <button type="button" className="btn btn-gold" onClick={() => { localStorage.setItem("akru-consent", "granted"); setChoice("granted"); }}>Allow</button>
        <button type="button" className="btn btn-green-line" onClick={() => { localStorage.setItem("akru-consent", "denied"); setChoice("denied"); }}>Reject</button>
      </div>
    </div>
  );
}
