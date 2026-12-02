import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Legal Documents and Approvals", description: "Current status of Akru City documents and approvals. Documentation can be requested from the project team." };

export default async function LegalPage() {
  const site = (await getSite());
  return (
    <>
      <PageHero eyebrow="Transparency Builds Trust." title="Legal Documents and Approvals" lede="The current status of each document is shown below. Copies of the documentation can be requested from the project team." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        {site.documents.map((doc) => (
          <article key={doc.id} className="bg-white p-6">
            <h2 className="font-serif text-3xl text-green">{doc.title}</h2>
            <p className="mt-3 text-xs font-bold tracking-[0.16em] uppercase text-gold">{doc.status}</p>
            <p className="mt-3 text-sm">{doc.note}</p>
            {doc.status === "Published" && doc.fileUrl && <a className="mt-4 inline-block text-sm underline" href={doc.fileUrl}>Open document</a>}
          </article>
        ))}
        <div className="md:col-span-2">
          <Link href="/contact?intent=legal" className="btn btn-gold">Request documentation</Link>
        </div>
      </section>
    </>
  );
}
