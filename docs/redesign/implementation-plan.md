# Premium redesign: implementation plan

Branch: `redesign/premium-foundation`, created from `main` at 4baba1b (identical to the live production site). One branch per phase after this one (`redesign/phase-N-<name>`), each reviewed before the next starts. Nothing merges into `main` or reaches production without the owner's approval. Pushing a branch creates a protected Vercel preview.

Every phase ends with the same gate, using the project skills and agents:

1. `design-review` (creative-director) at 390, 820 and 1440px
2. UI/UX review (ui-ux-designer, `responsive-audit`)
3. `conversion-audit` (conversion-specialist), for pages with a buying path
4. `accessibility-audit` (accessibility-specialist)
5. `performance-audit` (performance-engineer): mobile 90+ on every page
6. `seo-audit` (seo-specialist)
7. `qa` (qa-engineer): build, lint, types, crawl, interactions
8. Screenshots and a short report for the owner; stop for approval

Agents run one at a time or in pairs (for example design-review and accessibility together), never a large parallel fan-out.

## Phase 0: setup and inspection. Done (`redesign/premium-foundation`)

Project instructions (`CLAUDE.md`), 11 project skills, 9 agents, QA scripts, design system proposal, media specification, this plan. No website source changed.

## Phase 1: design system and frontend architecture. Built, awaiting review (`redesign/phase-1-design-system`)

- Tokens from `design-system.md` in `src/app/globals.css`; fonts via `next/font`.
- Restyle and extend components: navigation, buttons, section header, development card, location tile, fact list, price table, media frame, video rail, gallery and lightbox, FAQ accordion, CTA band, footer, floating WhatsApp, SAMPLE and Placeholder.
- Media pipeline: `scripts/media/encode.sh` (ffmpeg and sharp) producing the variants in `media-spec.md`; `<ResponsiveImage>` and `<VideoLoop>` / `<VideoPlayer>` components with poster, in-view playback, reduced-motion and Save-Data fallbacks, single-video playback.
- Data model additions (types only, CMS-ready): development `kind` (owned, managed, authorised to market), media lists with source and "illustration" flag, amenities, FAQs, documents, availability with a verified date.
- `/design-system` reference page updated.
- Done when: all components on the reference page pass the gate; existing pages still build.

## Phase 2: homepage. Built, awaiting review (`redesign/phase-2-homepage`)

Built with the design-taste-frontend skill under the site's rules (plan and copy: `phase-2-homepage-plan.md`; screens: `docs/review/redesign-phase-2/`). Waiting on the owner's photographs: six "Photo to come" slots in `public/media/home`, replaced with `node scripts/media/encode-image.mjs <photo> <slot> --out public/media/home --source real --alt "..."`. The original Phase 2 notes follow.


Sections, in order, each with one job:

1. Navigation: wayfinding and WhatsApp
2. Cinematic hero: who they are, one primary action
3. Brand introduction: why trust them (short, factual)
4. Featured developments: what is for sale now
5. Discover by location: where
6. Why Elevated Acres: real differentiators only (title process, site visits, payment plans), no invented stats
7. Video showcase rail: see the land
8. How buying works: the steps and payment options
9. Infrastructure and features: what buyers get on site
10. Testimonials: genuine only; hidden entirely until the society supplies consented ones
11. FAQs
12. Final enquiry CTA
13. Footer

Done when: the gate passes and every section answers a buyer question.

## Phase 3: development listing and discovery

`/plots-for-sale` restyled, with filters for location, budget, plot size and development kind (owned, managed, authorised), sorting, map-free location chips, an empty state with a WhatsApp fallback, and shareable URLs. The locations index and location pages are rebuilt as editorial area guides.

## Phase 4: development detail pages

Hero (photo or video), name and location, from-price, plot sizes and price table, description, real photo gallery, video gallery, location map (link-out or a static map image; no API key), nearby amenities, infrastructure and features, payment options, documentation and title information, verified availability with an "as of" date, FAQs, WhatsApp enquiry and site-visit request. Sticky action bar on phones. All of it is easy to scan with clear labels.

## Phase 5: video-led storytelling and galleries

Brand introduction film, showcase rail, per-development video galleries and lightbox. Media from the society's real footage first; Higgsfield illustrations only where labelled. Performance re-verified with real files.

## Phase 6: remaining public pages

About, How to Buy, Due Diligence (how to verify title, official search), Diaspora buyers, FAQ, Blog (index and article template, no invented posts), Contact (WhatsApp, office, map link, hours), Privacy Policy (draft for the society's legal review), 404. Sitemap, robots, structured data.

## Phase 7: full QA and launch readiness

Every page through the full gate at all viewports; `pre-deploy` skill; real content in place; `LAUNCH=1` build passes; preview approved by the owner; merge to `main` only with approval.

## What the owner needs to supply (blocks later phases, not Phase 1)

- Real developments: names, locations, plot sizes, prices, payment plans, title status, availability, documents, FAQs, kind (owned, managed or authorised)
- Real photos and drone footage of each development, office and team (with consent)
- Consented testimonials, if any
- Town and hours for Lydia Arcade, social profile URLs, SVG logo
- A decision on the media budget (see Higgsfield below)

## Higgsfield budget (verified 5 December 2026)

Account: free plan, 10 credits. Quotes: an 8-second 1080p 21:9 silent hero loop on Seedance 2.5 costs 128 credits; a 480p draft of an 8-second mobile loop costs 24 credits; one 2k still on GPT Image 2.6 costs about 2 credits. The current balance covers about 5 stills and no video. Hero and showcase video need a paid plan, or real drone footage.
