# Phase 2 review: listings

Branch `phase-2/listings`, built from `phase-1/design-system-homepage`. Not merged into `main`, not deployed.

## Pages

| Page | Path |
|---|---|
| Plots for sale, with location, plot size and budget filters | `/plots-for-sale` (filters are kept in the URL, e.g. `?location=sample-ridge&size=quarter-acre`) |
| Locations | `/locations` |
| Location | `/locations/[slug]` |
| Project | `/projects/[slug]` |
| Instalment calculator | `/instalment-calculator` (`?plot=<project>:<size>` preselects a plot) |

All listings are **fictional SAMPLE data** (`src/content/listings/sample-data.ts`). Every sample record shows a SAMPLE label, and every page that uses them has a sample banner.

## Checks, 5 December 2026

- `npm run lint`: no problems
- `npx tsc --noEmit`: no errors
- `npm run build`: 17 static pages
- Link check (Playwright crawl of the built site): 15 pages, every internal link, anchor and image answers; all 16 external links are WhatsApp (`wa.me/254705563546`) or `tel:` links to the society's number. No console errors. No sideways scrolling at 390px.
- Behaviour: filters (including links from location pages and invalid URL values), calculator maths (KES 600,000 − 60,000 over 12 months = KES 45,000), and the site-visit WhatsApp message were tested in the browser.

## Lighthouse 12 (one run each, local static server)

| Page | Mobile perf | Desktop perf | Accessibility | Best practices | SEO | Mobile LCP | Mobile TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Home | 97 | 100 | 100 | 100 | 100 | 2.4 s | 70 ms | 0 |
| Plots for sale | 97 | 100 | 100 | 100 | 100 | 2.4 s | 80 ms | 0 |
| Project | 99 | 100 | 100 | 100 | 100 | 2.1 s | 60 ms | 0 |
| Location | 98 | 100 | 100 | 100 | 100 | 2.5 s | 50 ms | 0 |
| Locations | 97 | 100 | 100 | 100 | 100 | 1.8 s | 160 ms | 0 |
| Calculator | 97 | 100 | 100 | 100 | 100 | 2.4 s | 110 ms | 0 |

Accessibility, best practices and SEO were 100 on both mobile and desktop for every page.

## Screenshots

`*-mobile.png` (390 px wide) and `*-desktop.png` (1440 px), with `-full` for the whole page.
