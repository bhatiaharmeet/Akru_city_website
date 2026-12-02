import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Payment Plan", description: "The Akru City payment schedule is published only when supplied by the project. Request it from the team." };

export default async function PaymentPage() {
  const site = (await getSite());
  const published = site.paymentPlan.published && site.paymentPlan.rows.length > 0;
  return (
    <>
      <PageHero eyebrow="Payment plan" title="A schedule, when it is confirmed." lede="No instalment plan is invented, and none is copied from another development." />
      <section className="mx-auto max-w-3xl px-6 py-20">
        {published ? (
          <table className="w-full bg-white text-left">
            <thead className="bg-green text-ivory"><tr><th className="p-3">Milestone</th><th className="p-3">Detail</th></tr></thead>
            <tbody>
              {site.paymentPlan.rows.map((row) => <tr key={row.milestone} className="border-t border-green/10"><td className="p-3">{row.milestone}</td><td className="p-3">{row.detail}</td></tr>)}
            </tbody>
          </table>
        ) : (
          <p className="bg-white p-8">The payment schedule has not been supplied.</p>
        )}
        <Link href="/contact?intent=payment-plan" className="btn btn-gold mt-8">Request Payment Plan</Link>
      </section>
    </>
  );
}
