# Elevated Acres premium design system: proposal

Status: **implemented in redesign Phase 1** (`redesign/phase-1-design-system`), as proposed except for one change: Fraunces ships without its optical-size axis, to keep mobile load fast. `DESIGN.md` is the working reference.

## Direction

Premium editorial, quiet confidence. Think of a well-made property book: large photographs, calm ivory pages, deep forest green bands, charcoal type, and gold used as a thin line, never a gradient fill. Every section earns its place by answering a buyer's question.

What changes from today: the bright green and gold-gradient surfaces become deep forest and ivory; the condensed headline face becomes an editorial serif; illustrations give way to real photography and video; spacing roughly doubles.

What stays: the logo and its colours (brand green, maroon, gold), WhatsApp-first conversion, the SAMPLE and Placeholder conventions, the survey-plan motif (now as fine line work, not a hero picture).

## Colour

Contrast ratios are computed (WCAG 2.x). AA needs 4.5:1 for body text, 3:1 for large text and UI.

| Token | Hex | Role | Key contrast |
|---|---|---|---|
| `forest-950` | #0B1F0E | Footer, video scrims, deepest bands | ivory-50 on it: 16.3 |
| `forest-900` | #12301A | Primary dark bands, nav on scroll | ivory-50 on it: 13.5 |
| `forest-800` | #1A4425 | Hover on dark, cards on dark | ivory-50 on it: 10.4 |
| `brand-green` | #1C6605 | Logo green: primary buttons, links on ivory | white on it: 7.1; on ivory-50: 6.7 |
| `ivory-50` | #FBF8F2 | Page background | |
| `ivory-100` | #F5F0E6 | Alternate sections, cards | |
| `ivory-200` | #EAE2D3 | Lines, dividers, input borders on ivory (with a darker focus state) | |
| `ivory-300` | #D9D2C3 | Secondary text on dark | on forest-900: 9.5 |
| `charcoal-900` | #1C1F1D | Body text, headings on ivory | on ivory-50: 15.7 |
| `charcoal-700` | #3A403C | Strong secondary text | |
| `charcoal-500` | #5E655F | Muted text, captions | on ivory-50: 5.7; on ivory-100: 5.3 |
| `gold-400` | #C9A56A | Eyebrows, numerals and thin rules on dark | on forest-900: 6.2 |
| `gold-500` | #B8904F | Hairlines and icons on ivory only. **Not for text on ivory** (2.8) | |
| `gold-700` | #8C6A33 | Gold text on ivory (eyebrows, small labels) | on ivory-50: 4.7 |
| `brand-maroon` | #990100 | Rare accent: SAMPLE labels, placeholders, focus ring on ivory | on ivory-50: 8.4 |

Rules: one dark band per screen at most; gold never fills a large area; no gradients except the photo scrim (forest-950, 0 → 70%).

## Typography

Proposal (both free, open-source Google Fonts, self-hosted by `next/font`):

- **Display: Fraunces** (variable, optical size axis), weights 400–600, for headings and large numerals. Editorial and warm without being a cliché luxury serif.
- **Text and UI: Instrument Sans**, 400 and 600, for body, navigation, buttons, forms.
- Alternatives if the owner prefers: Newsreader + Inter Tight (more neutral), or Cormorant Garamond + Manrope (more luxurious, weaker on small phones).
- Barlow Condensed retires from headings; the logo already carries the condensed lettering.

Scale (fluid, mobile → desktop):

| Style | Size | Line height | Face |
|---|---|---|---|
| Display | 44 → 96px | 1.0 | Fraunces 400, optical size high |
| H1 | 38 → 64px | 1.05 | Fraunces 400 |
| H2 | 30 → 48px | 1.1 | Fraunces 400 |
| H3 | 22 → 28px | 1.2 | Fraunces 500 |
| Eyebrow | 13 → 14px, +0.12em tracking, sentence case | 1.3 | Instrument Sans 600, gold-700 or gold-400 |
| Lead | 18 → 22px | 1.5 | Instrument Sans 400 |
| Body | 17px | 1.65 | Instrument Sans 400 |
| Small | 15px | 1.5 | Instrument Sans 400 |

Sentence case everywhere. Body text no wider than 68 characters.

## Space, grid and shape

- 4px base. Section padding: 72px mobile, 120–160px desktop. Gaps inside a section: 24 / 32 / 48 / 64.
- 12-column grid, 1280px max content width, 1440px max for full-bleed media; 20px side margins on phones, 32px tablet, 48px desktop.
- Radius: replaced on 31 Dec 2026 by the rounded scale in `DESIGN.md` (pill buttons, 14px inputs, 20px cards, 28px panels). The first proposal was 2px and 4px. The dark bands above were dropped at the same time: light surfaces only.
- Lines over shadows: 1px ivory-200 dividers; shadows only on floating elements (menu, floating WhatsApp button).

## Imagery and video

- Real photography and drone footage of real developments first. AI imagery only for mood, always labelled "Illustration" (see `media-spec.md`).
- Grade: natural, slightly warm, lifted shadows; no HDR or heavy saturation.
- Crops: 3:2 for cards and galleries, 21:9 or 16:9 for full-bleed bands, 4:5 for mobile features.
- Text on media only over a forest-950 scrim that guarantees 4.5:1 on the brightest frame.

## Components (to build in redesign Phase 1)

Navigation (transparent over hero, forest-900 on scroll, accessible disclosure menu on phones); buttons (primary brand-green, secondary outline on ivory, light outline on dark, text link with gold underline); eyebrow and section header; development card (image, location, name, from-price, sizes, title status, SAMPLE badge when sample); location tile; fact list (key-value grid); price table; feature list; media frame (image or video with poster, controls and "Illustration" label slot); video rail (horizontally scrollable, keyboard operable, one video plays at a time); gallery with lightbox (keyboard, swipe, Escape to close); FAQ accordion (native details and summary); CTA band; footer; floating WhatsApp button; Placeholder and SAMPLE components restyled.

## Card style (owner request, 6 December 2026)

The owner asked for the card style of their reference pictures on the development cards and location tiles. These two components depart from the rules above on purpose, and only they do:

- **Development card:** white card with 20px corners, the photograph inset with 14px corners, a three-fact row, the "From" price and a round arrow button (the arrow is decoration; the whole card is the link). Hover lifts 4px with a shadow layer that fades in. Focus ring: brand-maroon.
- **Location tile:** 20px corners, a frosted ivory panel (94%) at the foot with the name, county, count and a round arrow.
- **How buying works:** a drawn land scene (SVG, sky gradient) scrubbed by the scroll; see `docs/redesign/animation-opportunities.md`.

Buttons, forms and every other component keep the 4px radius and the rules above.

## Motion

Quiet and purposeful: 200–400ms, ease-out, fades and short rises (8–16px) on section entry, image reveals by clip-path. No parallax that moves text, no scroll-jacking, no autoplaying video with sound. Everything respects `prefers-reduced-motion` (video shows its poster, entrances appear instantly). Lenis smooth scroll is available in the toolkit but **not** proposed: native scrolling is faster and more accessible.

## Not doing

Gradient blobs, glassmorphism, three-identical-icon-card rows, fake counters ("1000+ happy clients"), stock handshake photos, testimonials without permission, countdown timers.
