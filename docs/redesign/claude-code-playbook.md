# Claude Code playbook: the redesign

Use with `implementation-plan.md` (phases and gate), `design-system.md` (look) and `media-spec.md` (photos and video).

## What "world-class" means here

A phase is done only when all of these hold, with evidence:

- Lighthouse mobile: performance 90+, accessibility 95+, SEO 95+ on every page
- No sideways scrolling at 360px; screenshots reviewed at 390, 820 and 1440px
- Every section answers a buyer's question and has one clear next action
- Keyboard use works throughout; reduced motion is respected
- No invented facts; no unlabelled AI imagery; nothing copied from another site

## Skills by step

| Step | Use |
|---|---|
| Set direction | `frontend-design`, checked against `design-system.md` |
| UX decisions | `ui-ux-pro-max` |
| Build | `react-best-practices`, shadcn and context7 MCP for current APIs, `better-icons` for icons |
| Motion | `animate`, `emil-design-eng`; `gsap-core`, `gsap-react`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-performance` only where CSS is not enough |
| Motion review | `review-animations`, `fix-layout-shift` |
| Critique | `design-taste-frontend` (checklist only), `/design-review`, `/impeccable critique` |
| Gate | `/impeccable audit`, `web-design-guidelines`, `/responsive-audit`, `/conversion-audit`, `/accessibility-audit`, `/performance-audit`, `/seo-audit`, `/qa` |
| Before any merge | `/pre-deploy` |

Use a few skills at each step, not all at once. Run agents one at a time or in pairs.

## Prompt 1: start the redesign

Sending this prompt approves the design system. Change the first sentence if you want changes first.

```text
I approve docs/redesign/design-system.md. Read CLAUDE.md, docs/brief.md, docs/redesign/implementation-plan.md and docs/redesign/claude-code-playbook.md.
First run /skill-map and tell me which skills, plugins and MCP servers in the playbook are not loading. Stop if frontend-design or the QA scripts are unavailable.
Then do Phase 1 only, on a new branch redesign/phase-1-foundation from this branch: tokens, fonts and components, shown on /design-system.
Follow the playbook's skill order. Run the full gate, fix what fails, then show me screenshots at 390 and 1440px, the Lighthouse scores and anything you could not verify. Do not merge, do not touch main.
```

## Prompt 2: homepage, after you approve Phase 1

```text
Phase 1 is approved. Do Phase 2 (homepage) from the implementation plan on a new branch redesign/phase-2-home from redesign/phase-1-foundation.
Before building, give me the section order with the buyer question and next action for each. Hide any section that has no real content.
Run the full gate, then show screenshots, Lighthouse scores and a list of the real content still missing. Do not merge, do not touch main.
```

## Setup notes

- Skills are in `.claude/skills/`; sources and licenses are in `.claude/THIRD_PARTY_NOTICES.md` (it lists the whole toolkit; only some are copied here). The Taste Skill's `assets/` folder is left out, so its scripts that need those files will not work. One edit to a copied skill: the `lenis` description is quoted so its frontmatter parses as YAML.
- If this computer already has the same skills in `~/.claude/skills`, `/skill-map` will report the duplicates.
- Impeccable is a plugin, enabled in `.claude/settings.json`. If it does not load, run `/plugin marketplace add pbakaus/impeccable`, then `/plugin install impeccable@impeccable`.
- `.mcp.json` is written for Mac, Linux and cloud sessions. On native Windows, do not commit changes to it; add the servers at user level with the `cmd /c` commands in the Setup Tracker README.
- `scripts/qa/` expects Playwright and Chrome. On Windows, run `lighthouse.sh` from Git Bash with `CHROME_PATH` set.
