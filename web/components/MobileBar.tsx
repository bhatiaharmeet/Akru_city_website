"use client";

import Link from "next/link";
import { track } from "@/lib/track";
import type { SiteContent } from "@/lib/types";

export function MobileBar({ contact }: { contact: SiteContent["contact"] }) {
  const call = contact.phone ? "tel:" + contact.phone : "/contact?intent=callback";
  const wa = contact.whatsapp ? "https://wa.me/" + contact.whatsapp : "/contact?intent=whatsapp";
  const brochure = contact.brochureUrl || "/contact?intent=brochure";
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-ivory/15 bg-green text-[0.62rem] font-bold tracking-[0.08em] uppercase text-ivory md:hidden" aria-label="Quick actions">
      <a href={call} className="grid min-h-14 place-items-center" onClick={() => track("call_click")}>Call</a>
      <a href={wa} className="grid min-h-14 place-items-center" onClick={() => track("whatsapp_click")}>WhatsApp</a>
      <a href={brochure} className="grid min-h-14 place-items-center" onClick={() => track("brochure_download")}>Brochure</a>
      <Link href="/contact?intent=site-visit" className="grid min-h-14 place-items-center bg-gold text-char" onClick={() => track("site_visit_request")}>Consultation</Link>
    </nav>
  );
}
