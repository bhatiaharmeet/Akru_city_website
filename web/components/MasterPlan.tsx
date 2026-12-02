"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { compute, devLabel, formatArea, formatINR } from "@/lib/pricing";
import { track } from "@/lib/track";
import type { Plot, PlotStatus, Pricing } from "@/lib/types";

const fill: Record<PlotStatus, string> = {
  available: "#1E7A46",
  booked: "#9C2F2F",
  hold: "#C4841D",
  unavailable: "#8E9690",
};
const statusLabel: Record<PlotStatus, string> = {
  available: "Available",
  booked: "Booked",
  hold: "On hold",
  unavailable: "Not available",
};

export function MasterPlan({ plots, pricing }: { plots: Plot[]; pricing: Pricing }) {
  const [selected, setSelected] = useState<Plot | null>(null);
  const [zoom, setZoom] = useState(1);
  const drag = useRef({ x: 0, y: 0, active: false, px: 0, py: 0 });
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const cols = Math.max(1, Math.ceil(Math.sqrt(plots.length || 1)));
  const quote = selected ? compute(pricing, selected.area, selected.category) : null;
  const cells = useMemo(() => plots.map((plot, i) => ({ plot, x: (i % cols) * 88 + 16, y: Math.floor(i / cols) * 72 + 16 })), [plots, cols]);

  function choose(plot: Plot) {
    setSelected(plot);
    track("plot_select", { plot: plot.id });
  }

  if (!plots.length) {
    return (
      <div className="border border-dashed border-green/30 bg-white p-8">
        <h2 className="font-serif text-4xl text-green">Inventory not yet published</h2>
        <p className="mt-4 max-w-2xl">Plot numbers, sizes and availability have not been uploaded. Availability is subject to confirmation. No plot is shown as available, booked or on hold, because inventory is not invented.</p>
        <Link href="/pricing" className="btn btn-gold mt-6">Calculate a plot price</Link>
      </div>
    );
  }

  const height = Math.ceil(plots.length / cols) * 72 + 32;
  const width = cols * 88 + 32;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div>
        <p className="text-sm">This is a schematic inventory map for the plots management has uploaded. It is not the approved legal layout. The legal drawing is published only on the documents page when the file is supplied. Availability remains subject to confirmation at booking.</p>
        <div className="mt-4 flex gap-2">
          <button type="button" className="btn btn-green-line !min-h-10" onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}>Zoom in</button>
          <button type="button" className="btn btn-green-line !min-h-10" onClick={() => setZoom((z) => Math.max(1, z - 0.25))}>Zoom out</button>
          <button type="button" className="btn btn-green-line !min-h-10" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>Reset</button>
        </div>
        <div
          className="mt-4 overflow-hidden border border-green/15 bg-ivory"
          onPointerDown={(e) => { drag.current = { x: pan.x, y: pan.y, active: true, px: e.clientX, py: e.clientY }; }}
          onPointerMove={(e) => {
            if (!drag.current.active) return;
            setPan({ x: drag.current.x + e.clientX - drag.current.px, y: drag.current.y + e.clientY - drag.current.py });
          }}
          onPointerUp={() => { drag.current.active = false; }}
          onPointerLeave={() => { drag.current.active = false; }}
        >
          <svg viewBox={"0 0 " + width + " " + height} role="img" aria-label="Schematic plot inventory" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "0 0", width: "100%", height: "auto" }}>
            {cells.map(({ plot, x, y }) => (
              <g key={plot.id} onClick={() => choose(plot)} className="cursor-pointer">
                <rect x={x} y={y} width="76" height="56" fill={fill[plot.status]} stroke={plot.category === "preferential" ? "#C9A96E" : "#103B32"} strokeWidth={plot.category === "preferential" ? 3 : 1} />
                <text x={x + 38} y={y + 26} textAnchor="middle" fill="#F8F5EE" fontSize="10">{plot.id}</text>
                <text x={x + 38} y={y + 42} textAnchor="middle" fill="#F8F5EE" fontSize="8">{formatArea(plot.area)}</text>
                {plot.corner && <circle cx={x + 68} cy={y + 8} r="3" fill="#C9A96E" />}
              </g>
            ))}
          </svg>
        </div>
        <ul className="mt-4 flex flex-wrap gap-4 text-xs font-semibold tracking-wide uppercase">
          <li><i className="mr-2 inline-block h-3 w-3 bg-[#1E7A46]" />Available</li>
          <li><i className="mr-2 inline-block h-3 w-3 bg-[#9C2F2F]" />Booked</li>
          <li><i className="mr-2 inline-block h-3 w-3 bg-[#C4841D]" />On hold</li>
          <li><i className="mr-2 inline-block h-3 w-3 bg-[#8E9690]" />Not available</li>
          <li><i className="mr-2 inline-block h-3 w-3 border-2 border-gold" />Preferential location</li>
        </ul>
      </div>
      <aside className="bg-white p-6" aria-live="polite">
        <h2 className="font-serif text-3xl text-green">Selected plot</h2>
        {!selected || !quote ? <p className="mt-3 text-sm">Choose a plot to see its number, area, category, charges and estimate.</p> : (
          <div className="mt-4 space-y-2 text-sm">
            <p><b>Plot number</b><br />{selected.id}</p>
            <p><b>Area</b><br />{formatArea(selected.area)} sq. yd.</p>
            <p><b>Category</b><br />{selected.category === "preferential" ? "Preferential location" : "Standard"}{selected.corner ? " · Corner plot" : ""}</p>
            <p><b>Availability</b><br />{statusLabel[selected.status]}. Subject to confirmation.</p>
            <p><b>Basic sale price</b><br />{formatINR(quote.bsp)}</p>
            <p><b>PLC</b><br />{quote.plcApplies ? formatINR(quote.plc) : "Nil"}</p>
            <p><b>Development charges</b><br />{devLabel(quote)}</p>
            <p className="num font-serif text-3xl text-green">{formatINR(quote.total ?? quote.subtotal)}</p>
            <Link className="btn btn-gold mt-4 w-full" href={"/pricing?area=" + selected.area + "&category=" + selected.category + "&plot=" + encodeURIComponent(selected.id)}>Open in calculator</Link>
            <Link className="btn btn-green-line mt-3 w-full" href={"/contact?intent=site-visit&plot=" + encodeURIComponent(selected.id) + "&estimate=" + encodeURIComponent(formatINR(quote.total ?? quote.subtotal))}>Enquire about this plot</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
