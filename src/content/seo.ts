import type { Metadata } from "next";
import { site } from "@/content/site";

// The site's own address, for canonical links, share images, the sitemap and structured
// data. NEXT_PUBLIC_SITE_URL wins if set; on Vercel, VERCEL_PROJECT_PRODUCTION_URL (the
// custom domain, or the vercel.app one) is set automatically at build time. Anywhere else
// it falls back to the live address, so a local build never ships localhost links.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://elevated-acres.vercel.app");

export const businessId = `${siteUrl}/#business`;

// The homepage's description, also the default for any page that sets none.
export const homeDescription =
  "Ready-title 50 × 100 ft plots for sale in Nakuru at Bahati Elevated Gardens and Mwariki C. Free site visits. Ask on WhatsApp: 0705 563 546.";

// The picture WhatsApp, Facebook and X show with a shared link: the society's own photos, 1200 x 630.
const shareImages = {
  members: { url: "/v2/media/share-members.jpg", alt: "Members seated under a tent on the land at a title handover" },
  bahati: { url: "/v2/media/share-bahati.jpg", alt: "Drone view over Bahati Elevated Gardens and the highway" },
  mwariki: { url: "/v2/media/share-mwariki.jpg", alt: "Aerial view of the Mwariki C plots in Nakuru, marked out in yellow" },
} as const;

/** Title, description, canonical and the matching Open Graph and X (Twitter) tags for one page. */
export function pageMetadata({ path, title, description, share = "members" }: { path: string; title: string; description: string; share?: keyof typeof shareImages }): Metadata {
  const image = { ...shareImages[share], width: 1200, height: 630 };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_KE", siteName: site.name, url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

type Crumb = { name: string; path: string };
type ProjectPlace = { name: string; description: string; locality: string; images: string[] };

const abs = (path: string) => (path === "/" ? siteUrl : `${siteUrl}${path}`);

/**
 * Structured data for an inner page: the page, its breadcrumb trail (the same steps as the
 * visible breadcrumbs) and, on a project page, the project as a place. Only facts shown on
 * the page itself go in here.
 */
export function pageJsonLd({ path, title, description, crumbs, place }: { path: string; title: string; description: string; crumbs: Crumb[]; place?: ProjectPlace }) {
  const url = abs(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en-KE",
      publisher: { "@id": businessId },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(place ? { about: { "@id": `${url}#place` } } : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
    },
  ];
  if (place) {
    graph.push({
      "@type": "Place",
      "@id": `${url}#place`,
      name: place.name,
      description: place.description,
      url,
      image: place.images.map(abs),
      address: { "@type": "PostalAddress", addressLocality: place.locality, addressRegion: "Nakuru County", addressCountry: "KE" },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can't close the tag. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
