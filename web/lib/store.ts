import fs from "fs";
import path from "path";
import { defaultSite } from "./defaults";
import type { DevMethod, Enquiry, GalleryCategory, PlotCategory, PlotStatus, SiteContent } from "./types";

const dataDir = path.join(process.cwd(), "data");
const siteFile = path.join(dataDir, "site.json");
const enquiryFile = path.join(dataDir, "enquiries.json");

type D1Statement = {
  bind(...values: unknown[]): D1Statement;
  all<T = unknown>(): Promise<{ results: T[] }>;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
};
type D1 = { prepare(sql: string): D1Statement };

// On Cloudflare Workers the data lives in the D1 binding named DB. Everywhere else
// (local development, a plain Node server) it falls back to JSON files in /data.
async function database(): Promise<D1 | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    return (env as unknown as { DB?: D1 }).DB ?? null;
  } catch {
    return null;
  }
}

function num(value: unknown, fallback: number, min = 0) {
  return typeof value === "number" && Number.isFinite(value) && value >= min ? value : fallback;
}

function str(value: unknown, max = 500) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function method(value: unknown): DevMethod {
  return value === "perSqYd" || value === "fixed" || value === "unset" ? value : "unset";
}

export function normalizeSite(input: unknown): SiteContent {
  const d = defaultSite;
  const s = input && typeof input === "object" ? (input as Partial<SiteContent>) : {};
  const p = s.pricing ?? d.pricing;
  const sizes = Array.isArray(p.quickSizes)
    ? p.quickSizes.filter((n): n is number => typeof n === "number" && n > 0).slice(0, 24)
    : d.pricing.quickSizes;
  const dc = p.developmentCharges ?? d.pricing.developmentCharges;
  const devMethod = method(dc.method);
  const categories: GalleryCategory[] = ["site", "renders", "plan", "progress", "dholera", "homes"];
  const plotStatus: PlotStatus[] = ["available", "booked", "hold", "unavailable"];
  const plotCat: PlotCategory[] = ["standard", "preferential"];

  return {
    branding: { logoUrl: str(s.branding?.logoUrl, 400) },
    pricing: {
      bspPerSqYd: num(p.bspPerSqYd, d.pricing.bspPerSqYd, 1),
      plcPerSqYd: num(p.plcPerSqYd, d.pricing.plcPerSqYd, 0),
      developmentCharges: {
        method: devMethod,
        amount: devMethod === "unset" ? null : num(dc.amount, 0, 0),
      },
      quickSizes: sizes.length ? sizes : d.pricing.quickSizes,
      maxArea: num(p.maxArea, d.pricing.maxArea, 1),
    },
    contact: {
      phone: str(s.contact?.phone, 40) || d.contact.phone,
      whatsapp: str(s.contact?.whatsapp, 40).replace(/[^\d]/g, ""),
      email: str(s.contact?.email, 120),
      address: str(s.contact?.address, 300),
      brochureUrl: str(s.contact?.brochureUrl, 400),
      instagram: str(s.contact?.instagram, 300),
      facebook: str(s.contact?.facebook, 300),
      linkedin: str(s.contact?.linkedin, 300),
      youtube: str(s.contact?.youtube, 300),
    },
    map: {
      lat: typeof s.map?.lat === "number" && Math.abs(s.map.lat) <= 90 ? s.map.lat : null,
      lng: typeof s.map?.lng === "number" && Math.abs(s.map.lng) <= 180 ? s.map.lng : null,
    },
    integrations: {
      ga4: str(s.integrations?.ga4, 40),
      gtm: str(s.integrations?.gtm, 40),
      googleAds: str(s.integrations?.googleAds, 40),
      metaPixel: str(s.integrations?.metaPixel, 40),
      crmWebhook: str(s.integrations?.crmWebhook, 400),
    },
    documents: (Array.isArray(s.documents) && s.documents.length ? s.documents : d.documents).slice(0, 20).map((doc, i) => ({
      id: str(doc.id, 40) || "doc-" + i,
      title: str(doc.title, 120) || "Document",
      status: str(doc.status, 80) || "Not published",
      note: str(doc.note, 500),
      fileUrl: str(doc.fileUrl, 400),
    })),
    paymentPlan: {
      published: Boolean(s.paymentPlan?.published),
      rows: Array.isArray(s.paymentPlan?.rows)
        ? s.paymentPlan.rows.slice(0, 24).map((row) => ({ milestone: str(row.milestone, 120), detail: str(row.detail, 240) })).filter((row) => row.milestone)
        : [],
    },
    plots: Array.isArray(s.plots)
      ? s.plots.slice(0, 2000).flatMap((plot) => {
          const id = str(plot.id, 40);
          const area = typeof plot.area === "number" ? plot.area : Number(plot.area);
          if (!id || !Number.isFinite(area) || area <= 0) return [];
          return [{
            id,
            area,
            category: plotCat.includes(plot.category) ? plot.category : "standard",
            corner: Boolean(plot.corner),
            status: plotStatus.includes(plot.status) ? plot.status : "available",
          }];
        })
      : [],
    offer: str(s.offer, 280),
    media: Array.isArray(s.media)
      ? s.media.slice(0, 80).flatMap((item, i) => {
          const src = str(item.src, 400);
          if (!src.startsWith("/") && !src.startsWith("https://")) return [];
          return [{
            id: str(item.id, 40) || "media-" + i,
            src,
            category: categories.includes(item.category) ? item.category : "renders",
            alt: str(item.alt, 240) || "Akru City image",
            caption: str(item.caption, 400),
          }];
        })
      : d.media,
    videos: Array.isArray(s.videos)
      ? s.videos.slice(0, 12).flatMap((video) => {
          const url = str(video.url, 400);
          if (!url.startsWith("https://")) return [];
          return [{ title: str(video.title, 120) || "Walkthrough", url }];
        })
      : [],
    tourUrl: str(s.tourUrl, 400).startsWith("https://") ? str(s.tourUrl, 400) : "",
    blog: Array.isArray(s.blog)
      ? s.blog.slice(0, 40).flatMap((post) => {
          const slug = str(post.slug, 80).toLowerCase().replace(/[^a-z0-9-]/g, "");
          const title = str(post.title, 160);
          if (!slug || !title) return [];
          return [{ slug, title, excerpt: str(post.excerpt, 300), body: str(post.body, 8000) }];
        })
      : d.blog,
    seoDescription: str(s.seoDescription, 320) || d.seoDescription,
  };
}

export async function getSite(): Promise<SiteContent> {
  const db = await database();
  if (db) {
    try {
      const row = await db.prepare("SELECT json FROM site WHERE id = 1").first<{ json: string }>();
      return row ? normalizeSite(JSON.parse(row.json)) : defaultSite;
    } catch {
      return defaultSite;
    }
  }
  try {
    return normalizeSite(JSON.parse(fs.readFileSync(siteFile, "utf8")));
  } catch {
    return defaultSite;
  }
}

export async function saveSite(input: unknown): Promise<SiteContent> {
  const site = normalizeSite(input);
  const db = await database();
  if (db) {
    await db
      .prepare("INSERT INTO site (id, json) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET json = excluded.json")
      .bind(JSON.stringify(site))
      .run();
    return site;
  }
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(siteFile, JSON.stringify(site, null, 2));
  return site;
}

function readEnquiryFile(): Enquiry[] {
  try {
    const parsed = JSON.parse(fs.readFileSync(enquiryFile, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeEnquiryFile(rows: Enquiry[]) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(enquiryFile, JSON.stringify(rows, null, 2));
}

export async function getEnquiries(): Promise<Enquiry[]> {
  const db = await database();
  if (db) {
    try {
      const { results } = await db.prepare("SELECT json FROM enquiries ORDER BY created_at DESC LIMIT 5000").all<{ json: string }>();
      return results.flatMap((row) => {
        try {
          return [JSON.parse(row.json) as Enquiry];
        } catch {
          return [];
        }
      });
    } catch {
      return [];
    }
  }
  return readEnquiryFile();
}

export async function addEnquiry(enquiry: Enquiry): Promise<void> {
  const db = await database();
  if (db) {
    await db
      .prepare("INSERT INTO enquiries (id, created_at, json) VALUES (?, ?, ?)")
      .bind(enquiry.id, enquiry.createdAt, JSON.stringify(enquiry))
      .run();
    return;
  }
  writeEnquiryFile([enquiry, ...readEnquiryFile()].slice(0, 5000));
}

export async function setEnquiryStatus(id: string, status: Enquiry["status"]): Promise<boolean> {
  const db = await database();
  if (db) {
    const row = await db.prepare("SELECT json FROM enquiries WHERE id = ?").bind(id).first<{ json: string }>();
    if (!row) return false;
    const enquiry = { ...(JSON.parse(row.json) as Enquiry), status };
    await db.prepare("UPDATE enquiries SET json = ? WHERE id = ?").bind(JSON.stringify(enquiry), id).run();
    return true;
  }
  const rows = readEnquiryFile();
  const row = rows.find((item) => item.id === id);
  if (!row) return false;
  row.status = status;
  writeEnquiryFile(rows);
  return true;
}
