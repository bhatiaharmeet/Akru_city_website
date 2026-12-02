"use client";

import { FormEvent, useEffect, useState } from "react";
import { track } from "@/lib/track";
import { INTENTS } from "@/lib/types";

type Props = {
  intent?: string;
  compact?: boolean;
  plotId?: string;
  estimate?: string;
};

const methods = ["Phone", "WhatsApp", "Email", "Video call"];
const budgets = ["Prefer not to say", "Under ₹25 lakh", "₹25–50 lakh", "₹50 lakh–1 crore", "Above ₹1 crore"];

export function EnquiryForm({ intent = "site-visit", compact = false, plotId = "", estimate = "" }: Props) {
  const [status, setStatus] = useState("");
  const [ok, setOk] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [started] = useState(() => Date.now());
  const [interest, setInterest] = useState(intent);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    if (keys.some((k) => q.get(k))) {
      sessionStorage.setItem("akru_utm", JSON.stringify(Object.fromEntries(keys.map((k) => [k, q.get(k) || ""]))));
    }
    const fromUrl = q.get("intent");
    if (fromUrl && INTENTS.some((item) => item.value === fromUrl)) setInterest(fromUrl);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOk(false);
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (name.length < 2) next.name = "Enter your full name.";
    if (!/^[0-9]{8,15}$/.test(phone.replace(/\s/g, ""))) next.phone = "Enter a mobile number, digits only.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email or leave it blank.";
    if (!data.get("consent")) next.consent = "Consent is required before we can contact you.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      return;
    }
    let utm: Record<string, string> = {};
    try { utm = JSON.parse(sessionStorage.getItem("akru_utm") || "{}"); } catch { utm = {}; }
    const payload = {
      company_website: String(data.get("company_website") || ""),
      started,
      name,
      countryCode: String(data.get("countryCode") || "+91"),
      phone: phone.replace(/\s/g, ""),
      email,
      city: String(data.get("city") || ""),
      plotSize: String(data.get("plotSize") || ""),
      budget: String(data.get("budget") || ""),
      contactMethod: String(data.get("contactMethod") || ""),
      interest,
      message: String(data.get("message") || ""),
      plotId,
      estimate,
      consent: true,
      page: location.pathname,
      referrer: document.referrer,
      ...utm,
    };
    setStatus("Sending…");
    const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setStatus(body.error || "We could not send your enquiry. Please try again.");
      return;
    }
    setOk(true);
    setStatus("Thank you. Your enquiry has been received and our team will be in touch.");
    track("enquiry_complete", { interest });
    if (interest === "site-visit") track("site_visit_request");
    if (interest === "brochure") track("brochure_download");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "grid gap-3" : "grid gap-4"}>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website <input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className={compact ? "grid gap-3" : "grid gap-4 sm:grid-cols-2"}>
        <div className="field sm:col-span-1">
          <label htmlFor="f-name">Full name</label>
          <input id="f-name" name="name" autoComplete="name" required />
          {errors.name && <p className="err">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="f-code">Country code</label>
          <input id="f-code" name="countryCode" defaultValue="+91" inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Mobile number</label>
          <input id="f-phone" name="phone" autoComplete="tel" inputMode="numeric" required />
          {errors.phone && <p className="err">{errors.phone}</p>}
        </div>
        {!compact && (
          <>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" />
              {errors.email && <p className="err">{errors.email}</p>}
            </div>
            <div className="field">
              <label htmlFor="f-city">City</label>
              <input id="f-city" name="city" autoComplete="address-level2" />
            </div>
            <div className="field">
              <label htmlFor="f-size">Preferred plot size</label>
              <input id="f-size" name="plotSize" placeholder="sq. yd." />
            </div>
            <div className="field">
              <label htmlFor="f-budget">Indicative budget</label>
              <select id="f-budget" name="budget" defaultValue="Prefer not to say">
                {budgets.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="field sm:col-span-2">
              <label htmlFor="f-method">Preferred contact method</label>
              <select id="f-method" name="contactMethod" defaultValue="Phone">
                {methods.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
          </>
        )}
        <div className="field sm:col-span-2">
          <label htmlFor="f-interest">I would like to</label>
          <select id="f-interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
            {INTENTS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </div>
        {!compact && (
          <div className="field sm:col-span-2">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" name="message" />
          </div>
        )}
      </div>
      {estimate && <p className="text-sm text-green">Estimate included: {estimate}</p>}
      <label className="flex items-start gap-3 text-sm">
        <input name="consent" type="checkbox" className="mt-1" />
        <span>I agree to be contacted by Akru City about this enquiry by phone, WhatsApp, SMS or email.</span>
      </label>
      {errors.consent && <p className="err">{errors.consent}</p>}
      <button className="btn btn-gold" type="submit">Send enquiry</button>
      <p className={ok ? "text-sm font-semibold text-green" : "err"} role="status">{status}</p>
    </form>
  );
}
