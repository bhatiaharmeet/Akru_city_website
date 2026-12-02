"use client";

import { useState } from "react";
import type { Enquiry, PlotCategory, PlotStatus, SiteContent } from "@/lib/types";

function linesToPlots(text: string) {
  return text.split("\n").flatMap((line) => {
    const [id, area, category, corner, status] = line.split(",").map((part) => part.trim());
    const n = Number(area);
    if (!id || !Number.isFinite(n)) return [];
    return [{
      id,
      area: n,
      category: (category === "preferential" ? "preferential" : "standard") as PlotCategory,
      corner: corner === "yes",
      status: (["available", "booked", "hold", "unavailable"].includes(status) ? status : "available") as PlotStatus,
    }];
  });
}

export function AdminDashboard({ initial, enquiries }: { initial: SiteContent; enquiries: Enquiry[] }) {
  const [site, setSite] = useState(initial);
  const [leads, setLeads] = useState(enquiries);
  const [message, setMessage] = useState("");
  const [plotText, setPlotText] = useState(initial.plots.map((p) => [p.id, p.area, p.category, p.corner ? "yes" : "no", p.status].join(", ")).join("\n"));
  const [planText, setPlanText] = useState(initial.paymentPlan.rows.map((r) => r.milestone + " | " + r.detail).join("\n"));

  function setPricing<K extends keyof SiteContent["pricing"]>(key: K, value: SiteContent["pricing"][K]) {
    setSite({ ...site, pricing: { ...site.pricing, [key]: value } });
  }

  async function save() {
    const next: SiteContent = {
      ...site,
      plots: linesToPlots(plotText),
      paymentPlan: {
        published: site.paymentPlan.published,
        rows: planText.split("\n").flatMap((line) => {
          const [milestone, detail] = line.split("|").map((part) => part.trim());
          return milestone ? [{ milestone, detail: detail || "" }] : [];
        }),
      },
    };
    const res = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { setMessage(body.error || "Save failed."); return; }
    setSite(body.site);
    setMessage("Saved. Pricing, the master plan, the calculator and new cost sheets now use these values.");
  }

  async function setStatus(id: string, status: Enquiry["status"]) {
    const res = await fetch("/api/admin/enquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    if (res.ok) setLeads(leads.map((lead) => lead.id === id ? { ...lead, status } : lead));
  }

  return (
    <main className="min-h-screen bg-ivory px-6 py-10 text-char">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-serif text-5xl text-green">Akru City management</h1>
          <button type="button" className="btn btn-green-line" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); window.location.href = "/admin/login"; }}>Sign out</button>
        </div>
        <p className="mt-3 max-w-2xl text-sm">Changes here are the only pricing source for the public site, the master plan, the calculator and newly generated PDFs. The official logo file is displayed as supplied. It is not redrawn.</p>

        <section className="mt-10 grid gap-4 bg-white p-6 md:grid-cols-2">
          <h2 className="md:col-span-2 font-serif text-3xl text-green">Pricing</h2>
          <div className="field"><label>Basic sale price per sq. yd.</label><input value={site.pricing.bspPerSqYd} onChange={(e) => setPricing("bspPerSqYd", Number(e.target.value))} /></div>
          <div className="field"><label>PLC per sq. yd.</label><input value={site.pricing.plcPerSqYd} onChange={(e) => setPricing("plcPerSqYd", Number(e.target.value))} /></div>
          <div className="field"><label>Development charges</label>
            <select value={site.pricing.developmentCharges.method} onChange={(e) => setPricing("developmentCharges", { method: e.target.value as "unset" | "perSqYd" | "fixed", amount: site.pricing.developmentCharges.amount })}>
              <option value="unset">Additional — not configured</option>
              <option value="perSqYd">Rate per sq. yd.</option>
              <option value="fixed">Fixed amount</option>
            </select>
          </div>
          <div className="field"><label>Development amount</label><input value={site.pricing.developmentCharges.amount ?? ""} onChange={(e) => setPricing("developmentCharges", { method: site.pricing.developmentCharges.method, amount: e.target.value === "" ? null : Number(e.target.value) })} /></div>
          <div className="field md:col-span-2"><label>Plot sizes, comma separated</label><input value={site.pricing.quickSizes.join(", ")} onChange={(e) => setPricing("quickSizes", e.target.value.split(",").map((n) => Number(n.trim())).filter((n) => n > 0))} /></div>
        </section>

        <section className="mt-6 grid gap-4 bg-white p-6 md:grid-cols-2">
          <h2 className="md:col-span-2 font-serif text-3xl text-green">Contact, logo and map</h2>
          {(["phone", "whatsapp", "email", "address", "brochureUrl", "instagram", "facebook", "linkedin", "youtube"] as const).map((key) => (
            <div className="field" key={key}><label>{key}</label><input value={site.contact[key]} onChange={(e) => setSite({ ...site, contact: { ...site.contact, [key]: e.target.value } })} /></div>
          ))}
          <div className="field"><label>Official logo URL</label><input value={site.branding.logoUrl} onChange={(e) => setSite({ ...site, branding: { logoUrl: e.target.value } })} /></div>
          <div className="field"><label>Latitude</label><input value={site.map.lat ?? ""} onChange={(e) => setSite({ ...site, map: { ...site.map, lat: e.target.value === "" ? null : Number(e.target.value) } })} /></div>
          <div className="field"><label>Longitude</label><input value={site.map.lng ?? ""} onChange={(e) => setSite({ ...site, map: { ...site.map, lng: e.target.value === "" ? null : Number(e.target.value) } })} /></div>
        </section>

        <section className="mt-6 bg-white p-6">
          <h2 className="font-serif text-3xl text-green">Plots</h2>
          <p className="mt-2 text-sm">One plot per line: number, area, standard or preferential, yes or no for corner, available / booked / hold / unavailable. Leave blank to publish no inventory.</p>
          <textarea className="mt-4 min-h-40 w-full border p-3 font-mono text-sm" value={plotText} onChange={(e) => setPlotText(e.target.value)} />
        </section>

        <section className="mt-6 bg-white p-6">
          <h2 className="font-serif text-3xl text-green">Payment plan</h2>
          <label className="mt-3 flex items-center gap-3 text-sm"><input type="checkbox" checked={site.paymentPlan.published} onChange={(e) => setSite({ ...site, paymentPlan: { ...site.paymentPlan, published: e.target.checked } })} /> Publish this schedule</label>
          <textarea className="mt-4 min-h-32 w-full border p-3 font-mono text-sm" value={planText} onChange={(e) => setPlanText(e.target.value)} placeholder={"Booking | 20%\nAgreement | Details"} />
        </section>

        <section className="mt-6 grid gap-4 bg-white p-6">
          <h2 className="font-serif text-3xl text-green">Documents</h2>
          {site.documents.map((doc, index) => (
            <div key={doc.id} className="grid gap-3 border-t border-green/10 pt-4 md:grid-cols-3">
              <p className="font-semibold">{doc.title}</p>
              <input value={doc.status} onChange={(e) => setSite({ ...site, documents: site.documents.map((item, i) => i === index ? { ...item, status: e.target.value } : item) })} />
              <input value={doc.note} onChange={(e) => setSite({ ...site, documents: site.documents.map((item, i) => i === index ? { ...item, note: e.target.value } : item) })} />
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-4 bg-white p-6 md:grid-cols-2">
          <h2 className="md:col-span-2 font-serif text-3xl text-green">Integrations and SEO</h2>
          {(["ga4", "gtm", "googleAds", "metaPixel", "crmWebhook"] as const).map((key) => (
            <div className="field" key={key}><label>{key}</label><input value={site.integrations[key]} onChange={(e) => setSite({ ...site, integrations: { ...site.integrations, [key]: e.target.value } })} /></div>
          ))}
          <div className="field md:col-span-2"><label>Search description</label><textarea value={site.seoDescription} onChange={(e) => setSite({ ...site, seoDescription: e.target.value })} /></div>
          <div className="field md:col-span-2"><label>Promotional offer</label><input value={site.offer} onChange={(e) => setSite({ ...site, offer: e.target.value })} /></div>
          <div className="field"><label>Walkthrough video title</label><input value={site.videos[0]?.title || ""} onChange={(e) => setSite({ ...site, videos: e.target.value || site.videos[0]?.url ? [{ title: e.target.value, url: site.videos[0]?.url || "" }] : [] })} /></div>
          <div className="field"><label>Walkthrough video URL</label><input value={site.videos[0]?.url || ""} onChange={(e) => setSite({ ...site, videos: e.target.value.startsWith("https://") ? [{ title: site.videos[0]?.title || "Walkthrough", url: e.target.value }] : [] })} /></div>
          <div className="field md:col-span-2"><label>360 tour URL</label><input value={site.tourUrl} onChange={(e) => setSite({ ...site, tourUrl: e.target.value })} /></div>
        </section>

        <section className="mt-6 bg-white p-6">
          <h2 className="font-serif text-3xl text-green">Journal</h2>
          {site.blog.map((post, index) => (
            <div key={post.slug} className="mt-4 grid gap-3">
              <input value={post.title} onChange={(e) => setSite({ ...site, blog: site.blog.map((item, i) => i === index ? { ...item, title: e.target.value } : item) })} />
              <textarea className="min-h-32 border p-3" value={post.body} onChange={(e) => setSite({ ...site, blog: site.blog.map((item, i) => i === index ? { ...item, body: e.target.value } : item) })} />
            </div>
          ))}
        </section>

        <button type="button" className="btn btn-gold mt-6" onClick={save}>Save website content</button>
        {message && <p className="mt-4 text-sm font-semibold" role="status">{message}</p>}

        <section className="mt-12 bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-3xl text-green">Enquiries</h2>
            <a className="btn btn-green-line" href="/api/admin/enquiries">Export CSV</a>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead><tr><th className="p-2">Date</th><th className="p-2">Name</th><th className="p-2">Phone</th><th className="p-2">Interest</th><th className="p-2">Source</th><th className="p-2">Status</th></tr></thead>
              <tbody>
                {leads.length === 0 && <tr><td className="p-2" colSpan={6}>No enquiries yet.</td></tr>}
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-green/10">
                    <td className="p-2">{lead.createdAt.slice(0, 16).replace("T", " ")}</td>
                    <td className="p-2">{lead.name}<br />{lead.email}<br />{lead.city}</td>
                    <td className="p-2">{lead.countryCode} {lead.phone}</td>
                    <td className="p-2">{lead.interest}{lead.plotId ? " · " + lead.plotId : ""}{lead.estimate ? " · " + lead.estimate : ""}</td>
                    <td className="p-2">{lead.utm_source || lead.referrer || lead.page}</td>
                    <td className="p-2">
                      <select value={lead.status} onChange={(e) => setStatus(lead.id, e.target.value as Enquiry["status"])}>
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
