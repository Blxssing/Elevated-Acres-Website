# Elevated Acres design system

The live reference is the `/design-system` page (not indexed by search engines). Tokens live in `src/app/globals.css`, components in `src/components`. The reasoning behind the choices is in `docs/redesign/design-system.md`; media rules in `docs/redesign/media-spec.md`.

## Idea

Premium editorial, quiet confidence: a well-made property book. Ivory pages, light surfaces throughout, rounded corners, charcoal type, gold used as a thin line and never a fill. Real photography and footage carry the emotion; the survey-plan motif survives as fine contour line work.

## Audience and job

Kenyan land buyers at home and abroad, mostly on phones and often on slow mobile data. Every page builds trust and starts a WhatsApp conversation or a site visit.

## Colour

| Token | Hex | Use |
|---|---|---|
| `forest-950` | #0B1F0E | Video scrims and text on gold. Ivory on it 16.3:1 |
| `forest-900` | #12301A | Strong green text and icons. No longer used for bands. Ivory on it 13.5:1 |
| `forest-800` | #1A4425 | Hover on green buttons |
| `brand-green` | #1C6605 | Logo green: primary buttons on ivory. White on it 7.1:1 |
| `ivory-50` | #FBF8F2 | Page background |
| `ivory-100` | #F5F0E6 | Alternate sections, table heads |
| `ivory-200` | #EAE2D3 | Lines, dividers, image loading colour |
| `ivory-300` | #D9D2C3 | Secondary text on dark. 9.5:1 on forest-900 |
| `charcoal-900` | #1C1F1D | Text and headings. 15.7:1 on ivory-50 |
| `charcoal-700` | #3A403C | Strong secondary text |
| `charcoal-500` | #5E655F | Captions, labels. 5.7:1 on ivory-50 |
| `gold-400` | #C9A56A | On dark only: eyebrows, numerals, the gold button. 6.2:1 on forest-900 |
| `gold-500` | #B8904F | Hairlines and icons on ivory. Never text (2.8:1) |
| `gold-700` | #8C6A33 | Gold text on ivory. 4.7:1 |
| `brand-maroon` | #990100 | Rare: SAMPLE labels, placeholders, focus ring on ivory |

The first system's names (`ink`, `muted`, `mist`, `line`, `green-deep`, `green-night`, `gold-light`, `gold-dark`) still work and point at the new colours; use the new names in new code. No gradients except the photo scrim (forest-950, 0 to 85%).

## Type

- **Fraunces** 400 and 500 for headings and large numerals.
- **Instrument Sans** 400 and 600 for text, navigation, buttons and forms.
- Both self-hosted at build time by `next/font`. Fraunces ships without its optical-size axis, which would double the preloaded file.

| Class | Size | Line height |
|---|---|---|
| `type-display` | 44–96px | 1.0 |
| `type-h1` | 38–64px | 1.05 |
| `type-h2` | 30–48px | 1.1 |
| `type-h3` | 22–28px, Fraunces 500 | 1.2 |
| `type-eyebrow` | 13–14px, Instrument Sans 600, +0.12em | 1.3 |
| `type-lead` | 18–22px | 1.5 |
| body | 17px | 1.65 |
| `type-small` | 15px | 1.5 |

Sentence case everywhere. Body text at most 68 characters a line.

## Space, grid, shape

- `container-page`: 1280px maximum, 20 / 32 / 48px side padding (phone, tablet, desktop).
- `section-pad`: 64px top and bottom on phones, about 100px on a laptop, 112px at most.
- Corners, bigger surface means rounder: pill for buttons and chips (`--radius-control`), 12px for small things inside a card (`--radius-nest`), 14px for inputs and notes (`--radius-input`), 20px for cards and photos (`--radius-card`), 28px for panels, maps and films (`--radius-panel`). The main pages use the same scale in `site.css` (`--r-pill`, `--r-input`, `--r-card`, `--r-panel`).
- Light theme only: no dark bands, cards or footer. A dark gradient is allowed only under text on a photo or film.
- Lines over shadows. Shadows only on floating things: the phone menu, the WhatsApp button, the play button.

## Components

| Component | File | Notes |
|---|---|---|
| `ButtonLink`, `ArrowLink` | Button.tsx | primary, gold, secondary, light (over photos only). 48px tall, pill |
| `Section`, `SectionHeader`, `Eyebrow` | Section.tsx | Four light tones: ivory, ivory-alt, forest (now ivory-100), forest-deep (now ivory-200) |
| `SiteHeader` | SiteHeader.tsx, HeaderFrame.tsx | `solid`, or `overlay` (transparent over a photo hero, ivory once scrolled). Phone menu is a native `<details>`; Escape closes it |
| `SiteFooter`, `WhatsAppFab` | | Footer on white; floating button below 1024px |
| `PageShell`, `PageHero`, `Breadcrumbs` | | Every inner page |
| `ProjectCard` | ProjectCard.tsx | Development card. One link per card; badges top right |
| `LocationTile` | LocationTile.tsx | 4:5 picture, name over a scrim |
| `FactList`, `PriceTable`, `FeatureList`, `FaqList`, `CtaBand`, `ContourLines` | content.tsx | Values come only from the listing data |
| `ResponsiveImage` | media/ResponsiveImage.tsx | `<picture>` over AVIF and WebP from the media script |
| `MediaFrame`, `IllustrationBadge` | media/MediaFrame.tsx | Fixed ratio; adds the Illustration label automatically |
| `VideoLoop` | media/VideoLoop.tsx | Silent loop: poster first, loads in view, never under reduced motion, Save-Data or 2G, pause button always |
| `VideoPlayer`, `VideoRail` | media/ | Click to play; one video at a time |
| `Gallery` | Gallery.tsx | Links to full-size files without JS; modal lightbox with keys and swipe |
| `Placeholder`, `PlaceholderNote`, `SampleBadge`, `SampleBanner` | | Carry `data-placeholder` and `data-sample` |
| `Reveal` | Reveal.tsx | Elements with `data-reveal` fade and rise 12px once; nothing hidden without JS |

## Media

- Encode with `bash scripts/media/encode.sh image|video <input> <name> ...`. It writes AVIF/WebP (images) or MP4/WebM plus a poster (video) to `public/media/`, and a JSON manifest that matches `ImageAsset` or `VideoAsset` in `src/content/listings/types.ts`.
- Every asset has a `source`: `real`, `illustration` or `sample`. Illustrations show the Illustration label everywhere they appear.

## Motion

200–500ms, ease-out (`--ease-out-quiet`): fades, short rises, slow image zoom on hover. No parallax on text, no scroll-jacking, no smooth-scroll library, no sound without a click. `prefers-reduced-motion` turns entrances off and keeps video on its poster.

## Rules

1. Never invent listings, prices, title status, availability, testimonials or address details. Use `Placeholder` until the society supplies them.
2. Before launch, this must return 0 on every page: `document.querySelectorAll('[data-placeholder], [data-sample]').length`. `[data-illustration]` is allowed only on brand mood media, never on a development's own gallery.
3. Never copy text, images, code, layouts or branding from other property sites.
4. Lighthouse mobile targets: performance 90+, accessibility 95+, SEO 95+.
