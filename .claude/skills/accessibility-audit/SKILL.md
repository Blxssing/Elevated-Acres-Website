---
name: accessibility-audit
description: "WCAG 2.2 AA accessibility audit of Elevated Acres pages, covering keyboard navigation, focus, colour contrast, semantic HTML, forms and labels, media (captions, controls, autoplay), touch targets and reduced motion. Use when asked about accessibility, a11y, WCAG, screen readers, contrast or keyboard use."
---

# Accessibility audit

## Automated

1. Lighthouse accessibility: `bash scripts/qa/lighthouse.sh <base> <paths>` (target 95+, aim for 100).
2. axe-core in Playwright if deeper rules are needed: `npx --yes @axe-core/cli` is not installed by default; prefer injecting axe via `page.addScriptTag({ url })` only if the host is allowed, otherwise skip and say so.

## Manual (do all of these, automated tools miss them)

1. Keyboard: Tab through every page from the top. Skip link first; visible focus on every control; logical order; menus, galleries and filters usable without a mouse; nothing traps focus; Escape closes overlays.
2. Contrast: compute ratios for every text and background token pair actually used (AA: 4.5:1 body, 3:1 large text and UI). Text over photos and video needs a scrim that guarantees the ratio on the brightest frame.
3. Semantics: landmarks, one h1, heading order, lists as lists, tables with headers, buttons vs links used correctly.
4. Forms and inputs: visible labels, errors announced, no placeholder-only labels.
5. Media: videos have accessible play and pause controls; no autoplay with sound; autoplaying background video is muted, pausable and stops under `prefers-reduced-motion`; captions for any video with speech; meaningful images have alt, decorative ones `alt=""`.
6. Motion: everything animated has a reduced-motion path (`@media (prefers-reduced-motion: reduce)`).
7. Touch targets at least 44×44px (site standard 48px), not overlapping the floating WhatsApp button.
8. Zoom to 200% and 400% at 1280px width: no lost content or sideways scrolling.

## Output

Failures by WCAG criterion with page, element, evidence and fix. Then near-misses and good practice notes.
