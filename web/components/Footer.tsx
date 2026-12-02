import Link from "next/link";
import { DISCLAIMER, NAV, type SiteContent } from "@/lib/types";

export function Footer({ site }: { site: SiteContent }) {
  const social = [
    ["Instagram", site.contact.instagram],
    ["Facebook", site.contact.facebook],
    ["LinkedIn", site.contact.linkedin],
    ["YouTube", site.contact.youtube],
  ].filter(([, href]) => href);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-green text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          {site.branding.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={site.branding.logoUrl} alt="Akru City" className="h-12 w-auto" />
          ) : (
            <p className="font-serif text-2xl tracking-[0.18em]">AKRU CITY</p>
          )}
          <p className="mt-4 text-sm text-sage">Premium residential plotted development in Akru, near Dholera SIR, Ahmedabad District, Gujarat.</p>
          <p className="mt-4 text-sm text-gold">A Bond With Happiness</p>
        </div>
        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] uppercase text-gold">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}><Link href={item.href} className="text-ivory">{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] uppercase text-gold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Phone<br />{site.contact.phone ? <a href={"tel:" + site.contact.phone}>{site.contact.phone}</a> : "Official number not yet published"}</li>
            <li>Email<br />{site.contact.email ? <a href={"mailto:" + site.contact.email}>{site.contact.email}</a> : "Official email not yet published"}</li>
            <li>Location<br />{site.contact.address || "Akru, near Dholera SIR, Gujarat"}</li>
          </ul>
          {social.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm">
              {social.map(([label, href]) => (
                <li key={label}><a href={href} rel="noreferrer">{label}</a></li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] uppercase text-gold">Documents</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href={site.contact.brochureUrl || "/contact?intent=brochure"}>Download Brochure</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms and Conditions</Link></li>
            <li><Link href="/legal">Legal information</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="mx-auto max-w-6xl space-y-4 px-6 py-8 text-xs leading-relaxed text-sage">
          <p>{DISCLAIMER}</p>
          <p>© {year} Akru City. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
