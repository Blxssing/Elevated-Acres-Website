import type { MetadataRoute } from "next";

// Only the live pages. The older sample pages (demo plots, locations, typography) stay out.
export const dynamic = "force-static";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://elevated-acres.vercel.app");

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["/", 1],
    ["/bahati-elevated-gardens", 0.9],
    ["/projects", 0.7],
    ["/buy-safely", 0.7],
    ["/buying-from-abroad", 0.6],
  ];
  return paths.map(([p, priority]) => ({ url: `${base}${p === "/" ? "" : p}`, priority }));
}
