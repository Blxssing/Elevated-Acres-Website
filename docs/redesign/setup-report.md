# Phase 0 setup and inspection report (5 December 2026)

## Repository and deployment

- Repo `Blxssing/Elevated-Acres-Website` (private). Pull Request #1 merged `phase-2/listings` into `main` (merge commit 4baba1b); `main` now holds the live site, identical to `phase-2/listings`.
- Vercel project `elevated-acres` (team "ace's projects", project id prj_CsPqakcZAGlHv8wmfx9O8omJALTk) is connected to the repo and deploys **production from `main`**. Live: https://elevated-acres.vercel.app (latest production deployment dpl_Gzk3DAXKfFmcN9TbXW38GMHY7LkJ, from 4baba1b, ready). Vercel Authentication protects previews; production is public.
- New branch `redesign/premium-foundation` from `main`. This phase adds only `CLAUDE.md`, `.claude/`, `docs/redesign/` and `scripts/qa/`; no website source file changed.

## Claude Code

- Version 2.1.337.
- Plugins enabled: impeccable 4.13.1, vercel 0.56.0 (official), frontend-design, plus synced plugins (product-management, operations, cloudflare, huggingface-skills, agentui-tools, ai-integration-architect, claude-for-manufacturing, agent-estimate, asana).
- User skills (`~/.claude/skills`): 60 design, motion, Three.js, GSAP, Remotion, React and UI skills from the Setup Tracker toolkit, including `frontend-design`, `ui-ux-pro-max`, `web-design-guidelines`, `design-taste-frontend`, `fix-layout-shift`, `react-best-practices`, `better-icons`, `lenis`.
- MCP servers: shadcn, playwright, chrome-devtools, context7, better-icons (user scope); Vercel plugin MCP (needs sign-in via `/mcp`); plugin MCPs for Slack, Linear, Figma and others fail here because the network does not allow their hosts (not needed for this project).
- claude.ai connectors in this session: Vercel (working: used to deploy), Higgsfield (working: see below), Lovable, Supabase, Gmail, Google Drive, Canva (not used).
- Context7 hit its monthly free quota during this session; a free API key from context7.com restores it.

## Commands and skills

Existing, reused: `/frontend-design` (user skill and plugin; not duplicated), `/impeccable`, `/web-design-guidelines`, `/ui-ux-pro-max`, `/fix-layout-shift`, Vercel `/vercel:deploy` and `/vercel:status`.

Created in `.claude/skills/` (invoke as `/name` when Claude Code runs inside the repo):

| Command | Purpose |
|---|---|
| `/skill-map` | Inventory of skills, plugins, agents and MCP, with gaps. Replaces the requested `/skills`, which is a built-in Claude Code command |
| `/higgsfield` | Media planning, prompts, asset checklist; generates through the Higgsfield connector only with approval |
| `/design-review` | Creative-director review from real screenshots |
| `/conversion-audit` | Sales-funnel audit |
| `/seo-audit` | Technical and location SEO |
| `/accessibility-audit` | WCAG 2.2 AA, including the manual keyboard pass |
| `/performance-audit` | Core Web Vitals and media budget |
| `/responsive-audit` | Six viewports, layout and touch |
| `/qa` | Build, lint, types, crawl and interaction tests |
| `/pre-deploy` | Production-readiness gate, ends with a preview, never a production deploy |
| `/project-status` | Branch, phase progress, checks, Vercel, blockers. Named so because `/status` is built in |

Shared scripts: `scripts/qa/crawl.mjs` and `scripts/qa/lighthouse.sh`, both tested against the live site (14 pages, no problems; `/plots-for-sale` mobile 99, desktop 100).

## Specialist agents (`.claude/agents/`)

creative-director, senior-frontend-engineer, ui-ux-designer, conversion-specialist, seo-specialist, accessibility-specialist, performance-engineer, qa-engineer, media-director. Reviewers cannot write files; only the engineer and the media director can.

Validation: every skill and agent file has well-formed frontmatter, a name matching its file or folder, and no clash with installed skills. Not yet verified: that Claude Code loads them. This session was started outside the repo folder, so it does not read the repo's `.claude/`; the next session started in the repo will.

## Higgsfield

Integration exists as a claude.ai connector (`mcp__Higgsfield__*`), tested read-only: account on the free plan, 10 credits. No API key is stored anywhere in the project. Cost quotes: an 8-second 1080p hero loop is 128 credits, a 480p draft 24, a 2k still about 2. No media has been generated.

## Not done, by design

- Reference sites (Optiven, Zillow, Rightmove, Realtor.com, BuyRentKenya) were not browsed in this session: the network allows none of them, and optiven.co.ke was previously excluded by the owner. The plan uses general real-estate patterns described in our own words; a live pattern study needs those hosts allowed.
- No design or source changes, no deployment.
