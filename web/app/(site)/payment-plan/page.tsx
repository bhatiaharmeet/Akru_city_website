import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Payment Plan", description: "Request the Akru City payment schedule from the project team." };

export default async function PaymentPage() {
  const site = (await getSite());
  const published = site.paymentPlan.published && site.paymentPlan.rows.length > 0;
  return (
    <>
      <PageHero eyebrow="Payment plan" title="Payment Plan" lede="Request the current payment schedule from the Akru City team." />
      <section className="mx-auto max-w-3xl px-6 py-20">
        {published ? (
          <table className="w-full bg-white text-left">
            <thead className="bg-green text-ivory"><tr><th className="p-3">Milestone</th><th className="p-3">Detail</th></tr></thead>
            <tbody>
              {site.paymentPlan.rows.map((row) => <tr key={row.milestone} className="border-t border-green/10"><td className="p-3">{row.milestone}</td><td className="p-3">{row.detail}</td></tr>)}
            </tbody>
          </table>
        ) : (
          <p className="bg-white p-8">Request the payment plan and the project team will share the current schedule.</p>
        )}
        <Link href="/contact?intent=payment-plan" className="btn btn-gold mt-8">Request Payment Plan</Link>
      </section>
    </>
  );
}
