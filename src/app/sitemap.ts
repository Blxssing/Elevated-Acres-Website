import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";

// Built once into out/sitemap.xml (static export). Only the pages meant for search:
// not the design-system, typography or 404 pages, and no demo listings.
export const dynamic = "force-static";

const paths = [
  "/",
  "/projects",
  "/plots-for-sale",
  "/bahati-elevated-gardens",
  "/mwariki-c",
  "/buy-safely",
  "/buying-from-abroad",
  "/locations",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: path === "/" ? siteUrl : `${siteUrl}${path}` }));
}
