import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { ConsentBanner } from "@/components/ConsentBanner";
import { getSite } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = (await getSite());
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
      <Header logoUrl={site.branding.logoUrl} />
      <main id="main" className="pb-20 md:pb-0">{children}</main>
      <Footer site={site} />
      <MobileBar contact={site.contact} />
      <ConsentBanner integrations={site.integrations} />
    </>
  );
}
