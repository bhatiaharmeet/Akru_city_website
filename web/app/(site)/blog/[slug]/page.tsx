import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getSite } from "@/lib/store";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = (await (await getSite())).blog.find((item) => item.slug === slug);
  return { title: post?.title || "Journal", description: post?.excerpt || "" };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await (await getSite())).blog.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <>
      <PageHero eyebrow="Journal" title={post.title} lede={post.excerpt} />
      <article className="mx-auto max-w-3xl space-y-4 px-6 py-20">
        {post.body.split(/\n{2,}/).map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
      </article>
    </>
  );
}
