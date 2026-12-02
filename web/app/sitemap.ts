import type { MetadataRoute } from "next";

const paths = ["", "/about", "/why-dholera", "/highlights", "/amenities", "/location", "/master-plan", "/availability", "/pricing", "/payment-plan", "/gallery", "/legal", "/faq", "/contact", "/privacy", "/terms", "/blog", "/blog/a-bond-with-happiness"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return paths.map((path) => ({ url: base + path, changeFrequency: "weekly", priority: path === "" ? 1 : 0.7 }));
}
