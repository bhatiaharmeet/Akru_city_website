import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export const metadata: Metadata = { title: "Journal", description: "Notes from Akru City about the project, written without unverified statistics." };

export default async function BlogPage() {
  const site = (await getSite());
  return (
    <>
      <PageHero eyebrow="Journal" title="Notes from the project" lede="Short articles the project can edit. They do not add figures that are not on the rest of the site." />
      <section className="mx-auto grid max-w-3xl gap-6 px-6 py-20">
        {site.blog.map((post) => (
          <article key={post.slug} className="bg-white p-6">
            <h2 className="font-serif text-4xl text-green"><Link href={"/blog/" + post.slug}>{post.title}</Link></h2>
            <p className="mt-3 text-sm">{post.excerpt}</p>
          </article>
        ))}
      </section>
    </>
  );
}
