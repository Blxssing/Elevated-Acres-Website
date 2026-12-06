import type { Metadata, Viewport } from "next";
import { showDemo } from "@/content/listings";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

// Fraunces (display) and Instrument Sans (text and UI), self-hosted by next/font at build
// time. Only the two Fraunces weights in use (400, 500), without the optical-size axis:
// that axis more than doubled the preloaded file and pushed mobile LCP past budget.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-fraunces",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-instrument",
});

// The site's own address, for canonical links and share images. NEXT_PUBLIC_SITE_URL wins
// if set; on Vercel, VERCEL_PROJECT_PRODUCTION_URL (the custom domain, or the vercel.app
// one) is set automatically at build time; locally it falls back to localhost.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const description =
  "Elevated Acres Housing Co-op Society, your reputable land partners in Kenya. Ask about current projects and site visits on WhatsApp: 0705 563 546.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.shortName}`,
  },
  description,
  applicationName: site.shortName,
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} logo` }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Preview and local builds carry demo listings: keep them out of search engines.
  ...(showDemo ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#12301a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-KE" suppressHydrationWarning className={`${fraunces.variable} ${instrument.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
