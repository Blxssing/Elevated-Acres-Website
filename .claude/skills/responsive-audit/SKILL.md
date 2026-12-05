---
name: responsive-audit
description: "Responsive layout audit of Elevated Acres pages at phone, tablet and desktop sizes, covering layout breaks, sideways scrolling, navigation, touch targets, typography scaling and media behaviour. Use when asked to test on mobile or tablet, check responsiveness, or before marking a page done."
---

# Responsive audit

## Viewports

360×780 (small Android), 390×844 (iPhone), 820×1180 (tablet portrait), 1180×820 (tablet landscape), 1440×900 (laptop), 1920×1080 (desktop). Use Playwright; screenshot first screen and full page at each.

## Check at every size

1. No sideways scrolling: `document.documentElement.scrollWidth <= innerWidth`. If it fails, find the element whose right edge exceeds the viewport (grid children need `min-w-0`).
2. Navigation: menu opens, closes and is reachable by touch and keyboard; header does not cover anchored headings (`scroll-padding-top`).
3. Touch targets at least 48px and not overlapped by the floating WhatsApp button.
4. Typography: headings do not break into single-word lines; body line length readable; no text over 75 characters wide on desktop.
5. Media: hero video or image crops keep the subject in frame at each aspect ratio; mobile gets the mobile encode; galleries swipe on touch and scroll with keyboard.
6. Tables and filters usable on phones (stacked or scrollable inside their own container).
7. Landscape phone (844×390): nothing fixed covers more than a quarter of the screen.

## Output

A matrix of page × viewport with pass or the defect, screenshots referenced by file name, and the fix for each defect.
