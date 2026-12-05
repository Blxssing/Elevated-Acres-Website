---
name: qa
description: "Functional QA for the Elevated Acres website. Builds the site, runs lint and type checks, crawls every page for broken links, anchors, images and sideways scrolling, tests filters, galleries, menus and every WhatsApp and site-visit link, checks the browser console, and reports defects with fixes. Use when asked to test, run QA, check for bugs, or before a phase is reviewed."
---

# QA

## Run

1. `npm run lint`
2. `npm run build`, then `npx tsc --noEmit` (route types exist only after a build).
3. Serve: `npx --yes serve@14 out -l 4173` (run in the background).
4. Crawl: `node scripts/qa/crawl.mjs http://localhost:4173`. It reports broken links, anchors and media, sideways scrolling at 390px, unexpected external links and console errors, and exits non-zero on any problem.
5. Interactions with Playwright, on a phone viewport then desktop:
   - Menu opens and closes; every nav link lands on the right page.
   - Listing filters: each filter alone and combined; URL updates; a shared filtered URL restores the filters; invalid URL values show everything; empty state offers a next step.
   - Every WhatsApp link: number is 254705563546 and the `text=` message names the right development or location (decode and read it).
   - Site-visit request builds the expected message.
   - Galleries and video: play, pause, keyboard, reduced motion (`page.emulateMedia({ reducedMotion: "reduce" })`).
6. Sample and placeholder count per page: `document.querySelectorAll('[data-sample], [data-placeholder]').length`.

## Output

Pass or fail per check, then each defect: steps to reproduce, expected, actual, evidence, fix. Fix defects only when asked or when the task you are on owns that code; re-run the failing checks after fixing.
