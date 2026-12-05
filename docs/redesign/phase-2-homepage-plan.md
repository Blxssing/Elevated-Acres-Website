# Redesign Phase 2: homepage plan

Kind: **product** (site-kind other, page type product). What is sold: plots of land for sale in Kenya. Main action: **Book a site visit** (opens WhatsApp with a pre-filled message).

Deal (design-taste-frontend, `.taste-skill/`): hero `product`; moments `pinned-chapters` and `word-highlight`; nav `nav-cards` (waived: the Phase 1 header stays); footer `footer-columns`; close `close-word`; rhythm `dark-band`; buttons `solid`; mark `stack` (replaced by the society's logo). Palette and fonts are not dealt: the approved Phase 1 system (forest, ivory, gold; Fraunces and Instrument Sans) fits a land seller because it reads as land and paper, not as tech.

## Fact sheet (only these facts appear)

| Fact | Source |
|---|---|
| Elevated Acres Housing Co-op Society, "Your Reputable Land Partners" | logo, client notes |
| WhatsApp 0705 563 546 | client notes |
| Office: Lydia Arcade, 3rd floor, Room 306 | client notes |
| Facebook "Elevated Acres", Instagram "elevatedacres_ltd", TikTok "Elevated Acres Society" (names only, links to confirm) | client notes |
| The site shows only developments the society owns, manages or is authorised to market | CLAUDE.md, owner brief |
| Developments, prices, sizes, locations on the page today | **SAMPLE data**, labelled |
| Town, opening hours, payment plans, buying steps | **To confirm** placeholders |

## Voice card

Plain, calm, specific. Short sentences. Talks about the land and the visit, never about returns. No superlatives, no urgency, no "investment opportunity". Sentence case.

## Screens (1440x900)

| # | id | One idea | Picture | Screens | Moment |
|---|---|---|---|---|---|
| 1 | top (hero) | Plots for sale in Kenya; see them first | Photo slot `hero`: wide view of the land (full bleed to the fold) | 1 | hero entrance |
| 2 | developments | Current developments (SAMPLE) | Three development cards (sample pictures) | 1 | none |
| 3 | locations | Where the land is (SAMPLE) | Three location tiles (sample pictures) | 1 | none |
| 4 | how-it-works | How buying works, four steps | Photo slots `step-message`, `step-visit`, `step-beacons`, `step-paperwork` | 2 | pinned-chapters: the steps are a sequence, one picture each |
| 5 | promise (dark band) | Only land we own, manage or are authorised to market; walk it first | Photo slot `promise` | 1 | word-highlight: one statement read word by word |
| 6 | visit | Questions before a visit; office and WhatsApp | none (facts and FAQ) | 1 (2 at tablet) | none |
| 7 | footer.closing | Book a site visit (close-word) + footer columns | none | 1 | none |

## Copy

- **h1** (40 chars max): "Plots for sale in Kenya. See them first."
- **Lead:** "We sell plots in developments we own, manage or are authorised to market. Book a site visit and walk the land with us before you decide."
- **Hard fact on screen one:** WhatsApp 0705 563 546 · Lydia Arcade, 3rd floor, Room 306.
- **Buttons:** "Book a site visit" (WhatsApp), "See plots for sale".
- **Developments h2:** "Current developments", with the SAMPLE notice.
- **Locations h2:** "Where our land is", with the SAMPLE notice.
- **How it works h2:** "How buying a plot works". Steps (draft, To confirm):
  1. Message us on WhatsApp: tell us the area you want and your budget.
  2. Visit the land: we take you to the plot on a day that suits you.
  3. See the beacons: check the plot's corners and size on the ground.
  4. Agree and sign: settle the price and payment in writing, then follow the title process with the society.
- **Statement:** "Every plot on this site is in a development we own, manage or are authorised to market, and you can **walk the land** before you agree to anything."
- **Visit h2:** "Questions before a visit". FAQ: booking a visit, where the office is, whether listings are real (they are samples for now), which land we sell, payment plans (To confirm).
- **Close:** "Book a site visit", with one line and the WhatsApp button.

## Photographs

The owner will upload the photographs. Until then each slot shows a labelled "Photo to come" image (`public/media/home/`, made by `scripts/media/placeholder-slots.mjs`) inside a `data-placeholder` frame. To use a real photograph, encode it to the same name with `--source real`:

```
node scripts/media/encode-image.mjs <photo.jpg> <slot> --out public/media/home --source real --alt "<what it shows>" --widths 2400,1600,800
```

| Slot | Shape | Wanted |
|---|---|---|
| hero | 12:5 | Wide view across one of the society's developments, daylight, no people close up |
| step-message | 4:3 | The office or the team answering enquiries |
| step-visit | 4:3 | A site visit: visitors walking a plot with the team |
| step-beacons | 4:3 | A beacon at a plot corner |
| step-paperwork | 4:3 | Signing at the office (documents blurred or unreadable) |
| promise | 4:5 | The land itself, tall frame: a road, trees or a view from a plot |
