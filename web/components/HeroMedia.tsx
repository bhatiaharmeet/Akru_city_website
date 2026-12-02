"use client";

import { useEffect, useRef } from "react";

export function HeroMedia() {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onScroll = () => {
      if (ref.current) ref.current.style.transform = "translate3d(0," + window.scrollY * 0.15 + "px,0) scale(1.08)";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src="/images/hero.jpg" alt="Artistic impression: aerial view of a landscaped plotted development and stone entrance at golden hour. Not a photograph of the Akru City site." className="h-full w-full object-cover" />
  );
}
