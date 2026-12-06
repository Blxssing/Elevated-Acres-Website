# Animation opportunities: homepage (6 December 2026)

Method: `find-animation-opportunities` (restraint first, every candidate through the four-question gate). Stack: static Next.js export, the design kit's motion layer (`public/assets/motion`: hero entrance, button step and press, card lift, photo zoom) and two scroll moments. Ease token: `--ease-out-quiet: cubic-bezier(0.22, 1, 0.36, 1)` (globals.css:49). This is a marketing page seen occasionally, often once, by land buyers, many on phones.

## Opportunities

| # | Location | Today | Purpose | Frequency | Suggested motion |
|---|---|---|---|---|---|
| 1 | `page.tsx:233` `#how-it-works` | Four steps beside "Photo to come" panels; nothing shows what each step means | Explanation | Rare (once a visit) | A drawn land scene scrubbed 1:1 by the scroll over a held two-screen stage: boundary lines draw (`stroke-dashoffset`), plots fade in, a pin drops, a route draws to the plot, four corner beacons pop, the plot fills gold. Linear mapping of scroll to time (scrubbed motion takes no easing curve of its own; each keyframe eases inside its segment with `--ease-out-quiet`). Reduced motion: the finished scene, every step shown. |
| 2 | `ProjectCard.tsx` (development cards) | Flat card; only the photo zooms | Feedback | Tens a visit | The reference card: on hover the card lifts 4px with a deeper shadow, the round action button turns a quarter (`transform 200ms var(--ease-out-quiet)`), under `(hover: hover) and (pointer: fine)`; press `scale(.985)`. Reduced motion: colour only. |
| 3 | `page.tsx:161` developments row | The three cards appear together | Preventing a jarring change (group entrance) | Occasional | One entrance for the row when it first enters: `opacity 0 → 1`, `translateY(16px) → 0`, 500ms `--ease-out-quiet`, 60ms stagger, once, never blocking clicks. Reduced motion: none. |
| 4 | `content.tsx:85` FAQ `<details>` | Answer snaps open | State indication | Occasional | `::details-content` with `transition: height 250ms var(--ease-out-quiet), content-visibility 250ms allow-discrete` and `interpolate-size: allow-keywords`; browsers without it keep the snap. Reduced motion: none. |
| 5 | `SiteHeader.tsx:72` phone menu | Panel appears with no link to the button | Spatial consistency | Occasional | Panel enters from `translateY(-8px)`, `opacity 0`, 200ms `--ease-out-quiet`, via `@starting-style`. |

## Rejected

- **A second scroll scene in the hero.** Rejected on function: the hero's job is the headline, the WhatsApp action and the first photograph; a scrubbed scene there delays the main action.
- **Counting-up numbers.** Rejected on purpose: there are no confirmed figures to count, and invented ones are against the site's rules.
- **Parallax on the photographs.** Rejected on purpose: it explains nothing, costs scroll performance on low-end phones, and the photos are not supplied yet.
- **Nav underline and link arrows.** Already animated by the motion layer (tens of times a visit); more would slow them.
- **Location tiles flipping or tilting.** Rejected on function: decoration on the main way to browse.

## Verdict

The page needs little more motion; it already has a hero entrance, quiet hovers and two moments. The one change with real leverage is #1. A scroll-scrubbed land scene turns the buying steps into something a buyer can see, and it replaces four photo placeholders with a finished visual. #1 replaces the pinned-chapters moment, so the page still carries two scroll moments. #2 to #5 are small, cheap and consistent with the motion layer.
