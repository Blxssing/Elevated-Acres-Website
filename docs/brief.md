# Elevated Acres website brief

**Sources:** instructions given in the Claude Code chat on 5 December 2026, the society's logo (`assets/logo-original.jpg`), and the society's handwritten notes (`assets/client-notes.jpg`). This is a working brief, not a document the society wrote. Check it and fill the open questions.

## The client

- **Name:** Elevated Acres Housing Co-op Society, Kenya (notes: "Elevated Acres Housing")
- **Tagline:** Your Reputable Land Partners
- **WhatsApp:** 0705 563 546 (+254 705 563 546)
- **Office:** Lydia Arcade, 3rd floor, Room 306. The town is not stated in the notes.
- **Social media**, account names as written in the notes. Profile links are not confirmed.
  - TikTok: Elevated Acres Society
  - Facebook: Elevated Acres
  - Instagram: elevatedacres_ltd

## Brand

- **Green:** #1C6605
- **Maroon:** #990100
- **Gold gradient:** #CB801A to #FEF9B7
- **Logo:** `assets/logo-original.jpg`, 1337 × 816 px raster on white. A vector (SVG) version from the designer would sharpen it at every size.

## Benchmark

optiven.co.ke, for **features only**. Never copy its text, images, code or brand. Its mobile Lighthouse performance score was 36.

## Quality targets (Lighthouse, mobile)

| Category | Target |
|---|---|
| Performance | 90 or higher |
| SEO | 95 or higher |
| Accessibility | 95 or higher |

## Content rules

- Never invent listings, prices, title status, testimonials or address details.
- Until the society supplies them, show each as a clearly marked placeholder.
- The society will supply: project list, prices, title status and photos.

## Build rules

- Stack: Next.js, static export, mobile first.
- Work on branches. No deploying until the society approves.
- Design toolkit: `Blxssing/Elevated-Acres-Setup-Tracker`.

## Phases

| Phase | Scope | Status |
|---|---|---|
| 0 | Toolkit readiness: skills, plugins and MCP servers tested and backed up | Done, 5 December 2026 |
| 1 | Design system and homepage only, mobile first, with marked placeholders. Mobile and desktop screenshots and Lighthouse results for review. | Built on branch `phase-1/design-system-homepage`, awaiting review |
| 2 | Listings: plots for sale with filters, locations and project pages. Fictional SAMPLE data. Instalment calculator postponed. | Built on branch `phase-2/listings`, awaiting review |
| 3 | About, How to Buy, Due Diligence, Diaspora, FAQ, Blog, Contact, Privacy Policy and SEO. WhatsApp links, no forms, until a backend is chosen. | After Phase 2 review |

## Open questions

1. Which town is Lydia Arcade in, and what are the office opening hours?
2. What are the exact profile links for TikTok, Facebook and Instagram?
3. Which pages come after the homepage, and in what order?
4. Should enquiries go to WhatsApp only, or also to a form or email?
5. Which benchmark features matter most? For example: project listings, site-visit booking, payment plans, a land-buying guide.
6. Is there a domain and hosting plan yet?
7. Who approves designs and copy for the society?
8. Is there a vector (SVG) version of the logo?
