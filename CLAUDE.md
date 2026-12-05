# Elevated Acres website: instructions for Claude Code

@AGENTS.md

## The product

Elevated Acres Housing Co-op Society is a Kenyan real estate developer. The site shows only developments it owns, manages, or is officially authorised to market. It is not an open marketplace.

Jobs of the site, in order: showcase developments, build trust, start WhatsApp conversations (0705 563 546), book site visits, convert visitors into buyers.

## Hard rules

1. Never invent property details, prices, plot sizes, title status, availability, testimonials, awards, partner logos, statistics or investment returns. Unconfirmed facts use the `Placeholder` component; fictional listings carry `sample: true` and a SAMPLE label.
2. AI-generated media (Higgsfield or any other) is illustrative. It must be labelled as such and never presented as footage or photos of a real development.
3. Never copy text, images, code, layouts or branding from optiven.co.ke, zillow.com, rightmove.co.uk, realtor.com, buyrentkenya.com or any other site. Study patterns only.
4. No forms that pretend to submit. Until a backend is chosen, enquiries and site-visit requests open WhatsApp with a pre-filled message.
5. No database, CMS, admin dashboard or backend in the redesign. Listings stay in typed files behind the async functions in `src/content/listings/index.ts`.
6. Never commit secrets or ask for keys in chat.

## Git and deployment

- Production is the Vercel project `elevated-acres` (team "ace's projects"), deployed from `main`. Live: https://elevated-acres.vercel.app
- Work on branches. Never push to or merge into `main` without the owner's approval. Pushing any branch creates a Vercel preview deployment (protected by Vercel login).
- Do not change Vercel production settings without approval.

## Stack

Next.js 16 (App Router, `output: "export"`, static), React 19, TypeScript, Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`). Read `node_modules/next/dist/docs/` before using a Next.js API (see AGENTS.md).

## Quality bar

Lighthouse mobile: performance 90+, accessibility 95+, SEO 95+ on every page. No sideways scrolling at 360px. Every page reviewed at mobile and desktop sizes before it is called done.

- Checks: `npm run lint`, `npx tsc --noEmit` (after a build), `npm run build`
- Link and behaviour crawl: `node scripts/qa/crawl.mjs <base-url>`
- Lighthouse: `bash scripts/qa/lighthouse.sh <base-url> [paths...]`

## Redesign

Plan, design system proposal and media specification: `docs/redesign/`. Project skills: `.claude/skills/`. Specialist agents: `.claude/agents/`. Use agents one at a time or in small groups, never a large parallel fan-out.

## Using the design skills

Follow `docs/redesign/claude-code-playbook.md` for every redesign task. When instructions disagree, this order wins:

1. The hard rules above and `docs/brief.md`
2. `docs/redesign/design-system.md` (once the owner approves it)
3. `frontend-design`, the only skill that sets visual direction
4. Every other skill: technique and review only. None may change the palette, fonts or motion rules.

- `design-taste-frontend`: use as a critique checklist only. Its image and photo assets are deliberately not installed. Never use stand-in photographs, invented copy or shader effects, even if the skill asks for them.
- `ui-ux-pro-max`: UX and accessibility guidance. Do not generate a new palette or font pairing.
- Motion: CSS first. Use GSAP (with `@gsap/react` and the `gsap-*` skills) only for a sequence CSS cannot do, loaded only on the page that needs it, and off under `prefers-reduced-motion`. Lenis is installed but not approved by the design system: do not import it without the owner's approval.
- React Bits and shadcn: no `shadcn init` and no bulk adds. At most one component per phase, restyled to the tokens, with its license checked and the reason stated in the commit.
