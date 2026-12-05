# Elevated Acres design system

The live reference is the `/design-system` page (not indexed by search engines). Tokens live in `src/app/globals.css`, components in `src/components`.

## Idea

A land surveyor's plan. Contour lines stand for "elevated", parcel lines and gold beacons for "acres". The hero picture is drawn in code (`SurveyPlan.tsx`), so it is light, sharp at any size, and never pretends to show a real project.

## Audience and job

Kenyan land buyers, mostly on phones and often on slow mobile data. The page's job is to build trust and start a WhatsApp conversation.

## Colour

| Token | Hex | Use |
|---|---|---|
| `brand-green` | #1C6605 | Hero and section bands, primary buttons, headings on white. 7.1:1 with white. |
| `brand-maroon` | #990100 | Step numbers, placeholders, focus rings. 8.9:1 with white. |
| `gold-dark` | #CB801A | Gradient ends. Decoration only: 3.2:1 on white, too low for text. |
| `gold-light` | #FEF9B7 | Gradient highlight; labels on dark green (6.6:1 on brand green). |
| `green-deep` | #123F04 | Contact band, hover on green buttons. |
| `green-night` | #0E2A05 | Footer; text on the gold button (4.9:1 at the gold's darkest point). |
| `ink` | #1A2316 | Body text. |
| `muted` | #4A5442 | Secondary text. 8.0:1 on white. |
| `mist` | #F1F5EC | Alternate section background. |
| `line` | #D5E0CC | Borders. |

Gold sheen (`.bg-gold`): #CB801A to #FEF9B7 and back, as in the logo. It is used only for the single main action on dark green.

## Type

- **Barlow Condensed 600** for headings. It echoes the condensed lettering in the logo.
- **Barlow 400 and 600** for body text.
- Both are self-hosted at build time by `next/font`.

| Style | Size | Line height |
|---|---|---|
| Display (hero only) | 44–84px | 0.95 |
| Heading 2 | 32–52px | 1 |
| Heading 3 | 24px | 1.1 |
| Lead | 18–21px | 1.5 |
| Body | 17px | 1.6 |

Sentence case everywhere. No all-caps labels, no single highlighted word in a headline.

## Components

- `ButtonLink`: green, maroon, gold, outline-light, outline-green. At least 48px tall.
- `Placeholder` and `PlaceholderNote`: dashed maroon, or gold on dark backgrounds. They mark anything the society has not confirmed. Each carries `data-placeholder`.
- `SiteHeader`: logo, menu and WhatsApp button. The phone menu is a native `<details>` element, so the page ships no menu JavaScript.
- `SurveyPlan` and `ParcelShape`: the illustrations.
- `PageShell` and `PageHero`: every inner page (skip link, header, green title band with breadcrumbs, footer).
- `SampleBadge` and `SampleBanner`: maroon SAMPLE label on fictional listings. Each carries `data-sample`.
- `ProjectCard`: one link per card; picture, location, from-price, sizes, title status.
- `PlotFinder`: GET form with location, size and budget filters; filters live, keeps the URL in step.
- `InstalmentCalculator`: (instalment price − deposit) ÷ months, no interest added.
- `SiteVisitRequest`: builds a WhatsApp message; nothing is submitted.
- `Gallery` and `ProjectMap`: the map is an illustration unless a project has real coordinates.
- `SiteFooter` and `WhatsAppFab` (the floating WhatsApp button on phones).

## Rules

1. Never invent listings, prices, title status, testimonials or address details. Use `Placeholder` until the society supplies them.
2. Before launch, this must return 0 on every page: `document.querySelectorAll('[data-placeholder], [data-sample]').length`
3. Never copy optiven.co.ke text, images, code or branding.
4. One orchestrated motion only: the highlighted plot's boundary is surveyed in on load. It is turned off under `prefers-reduced-motion`.
5. Lighthouse mobile targets: performance 90+, SEO 95+, accessibility 95+.
