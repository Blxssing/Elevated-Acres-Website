---
name: performance-audit
description: "Performance audit for the Elevated Acres static Next.js site, covering Core Web Vitals (LCP, INP, CLS), image and video weight and loading strategy, fonts, unnecessary JavaScript and render-blocking resources, against a mobile budget. Use when asked about speed, Lighthouse performance, Core Web Vitals, slow pages, large images or video loading."
---

# Performance audit

## Budget (mobile, Moto G Power emulation in Lighthouse)

Performance 90+ on every page. LCP under 2.5 s, CLS under 0.05, TBT under 200 ms. First load JS per page under 150 KB gzipped beyond the Next.js runtime. Hero media: poster image under 120 KB; mobile hero video under 2.5 MB; no video bytes before the poster has painted.

## Measure

1. `npm run build` and read the route sizes.
2. `bash scripts/qa/lighthouse.sh <base> <paths>`; read LCP element, render-blocking resources, unused JS, image savings.
3. List every file in `public/` over 200 KB (`find public -size +200k`).
4. For each page, list network requests and bytes with Playwright on a throttled profile.

## Check

- Images: AVIF or WebP, correct `sizes`/`srcset`, width and height set, `loading="lazy"` below the fold, `fetchpriority="high"` only on the LCP image.
- Video: `preload="none"` or `metadata`, a poster, H.264 MP4 plus WebM/AV1 where useful, separate mobile and desktop encodes, only one video playing at a time, playback starts only when in view (IntersectionObserver), never under reduced motion or Save-Data.
- Fonts: at most two families, subset, `display: swap`, preloaded only if used above the fold.
- JavaScript: client components only where interaction needs them; no animation library loaded for a single effect; third-party scripts deferred or removed.
- CLS: reserved space for media, fonts with matched fallbacks, no late-inserted banners.

## Output

Per page: scores, the three biggest costs with bytes or milliseconds, and the fix for each. Then site-wide fixes. Re-measure after fixes and show before and after.
