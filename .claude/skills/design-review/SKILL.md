---
name: design-review
description: "Review Elevated Acres pages or screenshots as a creative director would, against the premium editorial direction in docs/redesign/design-system.md. Evaluates hierarchy, typography, spacing, colour, composition, imagery and brand consistency, and returns specific, prioritised fixes. Use when asked to review a design, critique a page, check a screenshot, or before a phase is marked done."
---

# Design review

## Inputs

A URL or local path (build with `npm run build`, serve `out/` with `npx --yes serve@14 out -l 4173`), or screenshots supplied by the owner. If none is given, review every page changed on the current branch (`git diff --name-only main...HEAD`).

## Capture

Take screenshots with the pre-installed Playwright at 390×844 (mobile), 820×1180 (tablet) and 1440×900 (desktop), full page and first screen. Wait 2 seconds after load so entrance motion settles. Look at every screenshot yourself before judging.

## Judge against

1. `docs/redesign/design-system.md`: palette, type scale, spacing rhythm, radius, imagery rules, motion rules.
2. Hierarchy: within 3 seconds on a phone, can a visitor tell what this page is, what is for sale and what to do next?
3. Typography: scale steps used consistently, line length 45–75 characters for body, no orphaned single words in headings, no all-caps paragraphs.
4. Spacing: one vertical rhythm; sections breathe; nothing cramped at 360px.
5. Colour: brand greens, ivory, charcoal, muted gold used as specified; gold never carries body text on light backgrounds; maroon reserved.
6. Imagery: real photography preferred; AI imagery labelled; no stretched, pixelated or mismatched crops; consistent grade.
7. Generic AI-site tells: centred hero with gradient blob, three identical icon cards, vague slogans ("Unlock your dream"), stock smiling handshakes, fake stats. Flag every one.
8. Brand: consistent with the logo and with every other page already built.

## Output

Verdict (ship, fix then ship, or rework), then fixes ordered by impact. Each fix: page and section, what is wrong (cite the screenshot), the specific change (token, size, spacing value, copy). No vague advice such as "improve spacing". Do not edit code unless asked; this is a review.
