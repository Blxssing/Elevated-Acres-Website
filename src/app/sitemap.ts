import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";

// Built once into out/sitemap.xml (static export). Only the pages meant for search:
// not the design-system, typography or 404 pages, and no demo listings.
export const dynamic = "force-static";

// The date the pages last changed: bump it when the site's content changes.
const lastModified = new Date("2026-12-16");

const pages: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/plots-for-sale", priority: 0.9, changeFrequency: "weekly" },
  { path: "/bahati-elevated-gardens", priority: 0.9, changeFrequency: "weekly" },
  { path: "/mwariki-c", priority: 0.9, changeFrequency: "weekly" },
  { path: "/projects", priority: 0.8, changeFrequency: "weekly" },
  { path: "/buy-safely", priority: 0.6, changeFrequency: "monthly" },
  { path: "/buying-from-abroad", priority: 0.6, changeFrequency: "monthly" },
  { path: "/locations", priority: 0.4, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
