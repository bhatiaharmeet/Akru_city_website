"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/types";

const primary = ["/about", "/why-dholera", "/master-plan", "/pricing", "/gallery"];

export function Header({ logoUrl }: { logoUrl: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-green text-ivory">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex flex-col leading-none" aria-label="Akru City, home" onClick={() => setOpen(false)}>
          {logoUrl ? (
            // Official file, displayed without redrawing.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="Akru City" className="h-12 w-auto" />
          ) : (
            <>
              <span className="font-serif text-2xl tracking-[0.22em]">AKRU CITY</span>
              <span className="mt-1 text-[0.58rem] font-bold tracking-[0.28em] text-gold">A BOND WITH HAPPINESS</span>
            </>
          )}
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV.filter((item) => primary.includes(item.href)).map((item) => (
            <Link key={item.href} href={item.href} className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-ivory">
              {item.label.replace(" Akru City", "")}
            </Link>
          ))}
          <button type="button" className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
          <Link href="/contact?intent=site-visit" className="btn btn-gold !min-h-10 !px-4 text-[0.68rem]">Book Consultation</Link>
        </nav>
        <button type="button" className="grid h-12 w-12 place-items-center border border-ivory/40 lg:hidden" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true"><span className="h-px bg-ivory" /><span className="h-px bg-ivory" /><span className="h-px bg-ivory" /></span>
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 top-20 z-50 overflow-y-auto bg-green px-6 py-8">
          <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-serif text-3xl text-ivory" onClick={() => setOpen(false)}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact?intent=site-visit" className="btn btn-gold mt-8" onClick={() => setOpen(false)}>Book Consultation</Link>
        </div>
      )}
    </header>
  );
}
