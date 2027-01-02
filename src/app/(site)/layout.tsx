import ScrollHint from "@/components/ScrollHint";
import type { Metadata, Viewport } from "next";
import { Allura, Inter, Inter_Tight, Oswald, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import { businessId, homeDescription, ldJson, siteUrl } from "@/content/seo";
import { SiteMotion } from "./SiteMotion";
import "lenis/dist/lenis.css";
import "./site.css";
import "./tour.css";

// Root layout of the redesigned pages (Home, Projects, Bahati Elevated Gardens), approved by
// the owner on 8 Dec. It is separate from the older pages' layout in (legacy), so the two
// stylesheets never meet; moving between the two is a full page load. Type: Playfair Display
// (headings, 500/600) and Inter (body, 400/500/600), self-hosted by next/font.
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], display: "swap", preload: false, variable: "--font-playfair" });
// Owner's references (15 Dec): a Helvetica-style grotesk and a script on the homepage,
// Oswald on the product pages' slider.
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500"], display: "swap", variable: "--font-grotesk" });
const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap", preload: false, variable: "--font-oswald" });
const allura = Allura({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-script" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-inter" });

const description = homeDescription;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.shortName}` },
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
};

// Structured data for Google (local search): only facts the owner has confirmed
// (office hours: Monday to Saturday, 8am to 5pm, given 10 Dec).
const business = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": businessId,
  name: "Elevated Acres Housing Co-operative Society",
  alternateName: "Elevated Acres",
  slogan: "Your Reputable Land Partners",
  url: siteUrl,
  logo: `${siteUrl}/v2/media/logo.png`,
  image: [`${siteUrl}/v2/media/office-front.jpg`, `${siteUrl}/v2/media/photo-14.jpg`],
  telephone: "+254705563546",
  email: "elevatedacres123@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306",
    addressLocality: "Nakuru",
    addressRegion: "Nakuru County",
    addressCountry: "KE",
  },
  geo: { "@type": "GeoCoordinates", latitude: -0.284268, longitude: 36.071797 },
  hasMap: "https://maps.app.goo.gl/tp5fwcMZNdkmWXPe7",
  areaServed: { "@type": "AdministrativeArea", name: "Nakuru County" },
  identifier: { "@type": "PropertyValue", propertyID: "Co-operative society registration number", value: "CS/28660" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  contactPoint: { "@type": "ContactPoint", telephone: "+254705563546", contactType: "sales" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" suppressHydrationWarning className={`${playfair.variable} ${inter.variable} ${interTight.variable} ${oswald.variable} ${allura.variable}`}>
      <head>
        {/* reveals and the opening only hide content once JavaScript is known to run; the welcome intro shows once per visit */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('ea-intro'))document.documentElement.classList.add('intro-seen')}catch(e){}setTimeout(function(){if(!window.__eaInit)document.documentElement.classList.remove('js')},3000)" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(business) }} />
        {/* the next page is fetched ahead when someone hovers or pauses on a link, so moving between pages feels instant (Chromium browsers; others ignore it) */}
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: JSON.stringify({ prefetch: [{ where: { href_matches: "/*" }, eagerness: "moderate" }] }) }} />
      </head>
      <body>
        {children}
        <ScrollHint />
        <SiteMotion />
      </body>
    </html>
  );
}
