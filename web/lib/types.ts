export type PlotStatus = "available" | "booked" | "hold" | "unavailable";
export type PlotCategory = "standard" | "preferential";
export type DevMethod = "unset" | "perSqYd" | "fixed";
export type GalleryCategory = "site" | "renders" | "plan" | "progress" | "dholera" | "homes";

export type Plot = {
  id: string;
  area: number;
  category: PlotCategory;
  corner: boolean;
  status: PlotStatus;
};

export type Pricing = {
  bspPerSqYd: number;
  plcPerSqYd: number;
  developmentCharges: { method: DevMethod; amount: number | null };
  quickSizes: number[];
  maxArea: number;
};

export type MediaItem = {
  id: string;
  src: string;
  category: GalleryCategory;
  alt: string;
  caption: string;
};

export type SiteContent = {
  branding: { logoUrl: string };
  pricing: Pricing;
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    brochureUrl: string;
    instagram: string;
    facebook: string;
    linkedin: string;
    youtube: string;
  };
  map: { lat: number | null; lng: number | null };
  integrations: {
    ga4: string;
    gtm: string;
    googleAds: string;
    metaPixel: string;
    crmWebhook: string;
  };
  documents: { id: string; title: string; status: string; note: string; fileUrl: string }[];
  paymentPlan: { published: boolean; rows: { milestone: string; detail: string }[] };
  plots: Plot[];
  offer: string;
  media: MediaItem[];
  videos: { title: string; url: string }[];
  tourUrl: string;
  blog: { slug: string; title: string; excerpt: string; body: string }[];
  seoDescription: string;
};

export type Enquiry = {
  id: string;
  createdAt: string;
  status: "new" | "contacted" | "closed";
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  city: string;
  plotSize: string;
  budget: string;
  contactMethod: string;
  interest: string;
  message: string;
  plotId: string;
  estimate: string;
  page: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  crmDelivered: boolean;
};

export type Quote = {
  area: number;
  category: PlotCategory;
  rate: number;
  bsp: number;
  plc: number;
  plcApplies: boolean;
  devConfigured: boolean;
  dev: number | null;
  subtotal: number;
  total: number | null;
};

export const DISCLAIMER =
  "All artistic impressions, architectural renders and proposed development features are indicative and subject to approved plans and final specifications. Prices are subject to change and plot availability. Development charges, applicable PLC, stamp duty, registration and other applicable charges are additional unless expressly stated otherwise. The website does not constitute a binding sale agreement or guarantee investment returns.";

export const INTENTS = [
  { value: "brochure", label: "Download Brochure" },
  { value: "price-list", label: "Request Price List" },
  { value: "site-visit", label: "Book a Site Visit" },
  { value: "virtual", label: "Schedule Virtual Consultation" },
  { value: "callback", label: "Request Callback" },
  { value: "legal", label: "Request Legal Documents" },
  { value: "payment-plan", label: "Request Payment Plan" },
  { value: "whatsapp", label: "WhatsApp Enquiry" },
  { value: "nri", label: "NRI Enquiry" },
] as const;

export const NAV = [
  { href: "/about", label: "About Akru City" },
  { href: "/why-dholera", label: "Why Dholera?" },
  { href: "/highlights", label: "Project Highlights" },
  { href: "/amenities", label: "Amenities" },
  { href: "/location", label: "Location & Connectivity" },
  { href: "/master-plan", label: "Master Plan" },
  { href: "/availability", label: "Plot Availability" },
  { href: "/pricing", label: "Pricing" },
  { href: "/payment-plan", label: "Payment Plan" },
  { href: "/gallery", label: "Gallery" },
  { href: "/legal", label: "Legal Documents" },
  { href: "/faq", label: "FAQs" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;
