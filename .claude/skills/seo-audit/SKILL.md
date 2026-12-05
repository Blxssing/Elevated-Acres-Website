---
name: seo-audit
description: "Technical and content SEO audit for the Elevated Acres static Next.js site, covering metadata, canonical URLs, Open Graph, structured data, sitemap, robots, internal links, headings and location-page SEO for Kenyan land searches. Use when asked about SEO, search visibility, Google, metadata, schema, sitemaps or location pages."
---

# SEO audit

## Check, per page (built HTML in `out/` or the live site)

1. `<title>` unique, under 60 characters, leads with the development or location; meta description unique, 120–160 characters.
2. Canonical points at the production domain (never localhost; on Vercel it comes from `VERCEL_PROJECT_PRODUCTION_URL` via `src/app/layout.tsx`).
3. Open Graph and Twitter tags: title, description, absolute image URL, 1200×630 image that exists.
4. One `<h1>`; headings in order; descriptive link text (no "click here").
5. Structured data: `Organization` (or `RealEstateAgent`) site-wide; `BreadcrumbList` on inner pages; `Place` or `Residence` style data for developments only with real facts. Validate the JSON-LD parses. Never put sample or unconfirmed data in structured data.
6. `robots.txt` and `sitemap.xml` (Next `app/sitemap.ts` with static export needs `export const dynamic = "force-static"`; read `node_modules/next/dist/docs/` first). Every indexable page listed; noindex pages excluded.
7. Internal links: every development reachable within 3 clicks from home; location pages link to their developments and back.
8. Location pages: unique copy about the area (access, distance to towns, amenities), not templated filler. Flag thin pages.
9. Images: descriptive `alt`, sensible file names, width and height set.
10. Sample data: if pages still carry SAMPLE listings, note the indexing risk explicitly.

Run Lighthouse SEO with `bash scripts/qa/lighthouse.sh <base> <paths>`.

## Output

Issues by severity (blocks indexing, hurts ranking, polish), each with the page, evidence and the exact fix. Then a keyword and content plan for location pages, based only on real places the society sells in.
