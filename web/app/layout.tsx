import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Akru City | Premium Residential Plots near Dholera",
    template: "%s · Akru City",
  },
  description:
    "Akru City offers premium residential plots near Dholera, Gujarat, from ₹9,999 per sq. yd. Development charges additional. A Bond With Happiness.",
  keywords: [
    "Akru City Dholera",
    "Akru City plots",
    "Plots in Akru Gujarat",
    "Residential plots near Dholera",
    "Dholera plots price",
    "Land near Dholera Smart City",
    "Premium plotted development in Gujarat",
    "Residential plots near Dholera Airport",
    "Akru City investment",
  ],
  openGraph: {
    siteName: "Akru City",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
