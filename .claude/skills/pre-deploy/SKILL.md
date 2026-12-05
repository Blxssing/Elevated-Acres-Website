---
name: pre-deploy
description: "Production-readiness gate for the Elevated Acres website before anything reaches the Vercel production site. Verifies build, lint, types, QA crawl, Lighthouse, SEO basics, environment configuration and that no unapproved sample data, placeholders or unlabelled AI media remain, then prepares a Vercel preview deployment for the owner's approval. Use when asked \"is it ready to deploy\", \"pre-deploy\", \"prepare a preview\" or before merging into main."
---

# Pre-deploy

Never deploy to production or merge into `main` from this skill. It ends with a preview and a report for the owner.

## Gate (all must pass, or be explicitly waived by the owner)

1. Working tree clean; branch is not `main`; branch is up to date with `origin/main`.
2. `npm run lint`, `npm run build`, `npx tsc --noEmit`: no errors.
3. `node scripts/qa/crawl.mjs http://localhost:4173`: exit 0.
4. Lighthouse on home, listing, one location and one development page, mobile and desktop: performance 90+, accessibility 95+, SEO 95+.
5. Content integrity:
   - `[data-sample]` count is 0 on every page, or the owner has approved showing SAMPLE listings publicly (record who and when in the report).
   - `[data-placeholder]` count is 0, or each remaining one is listed and approved.
   - A `LAUNCH=1 npm run build` must pass for a real launch (it fails while sample listings exist).
   - Every AI-generated image or video is labelled as illustrative.
   - No invented prices, title status, availability, testimonials or statistics (spot-check against the society's supplied records).
6. SEO: canonical and Open Graph URLs use the production domain; sitemap and robots correct.
7. Secrets: `git diff main...HEAD` contains no keys, tokens or `.env` files.
8. Vercel: project `elevated-acres` builds from `main` for production; no production setting changes are part of this release unless approved.

## Preview

Push the branch (`git push -u origin <branch>`); Vercel builds a preview automatically for pushed branches. Find it with the Vercel connector (`list_deployments` for project `elevated-acres`) or the dashboard. Previews are protected by Vercel login.

## Output

Gate results table, preview URL, list of anything waived, and the exact merge step awaiting the owner's approval.
