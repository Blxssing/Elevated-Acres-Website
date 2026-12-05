---
name: project-status
description: "Report the current state of the Elevated Acres website project, covering git branch and divergence from main, recent commits, which redesign phase is active and what is done, build and check status, Vercel production and preview state, blockers and next steps. Use when asked \"where are we\", \"project status\", \"what's left\" or at the start of a session. Named project-status because /status is a built-in command."
---

# Project status

Report only what you verified in this session.

1. Git: `git branch --show-current`, `git status --short`, `git log --oneline -8`, ahead/behind `origin/main` (`git fetch origin +refs/heads/main:refs/remotes/origin/main` first).
2. Phase: read `docs/redesign/implementation-plan.md` and match its checklist against the branch's commits and files.
3. Checks: run `npm run lint` and `npm run build`; report pass or fail (do not run the full QA unless asked).
4. Vercel: with the Vercel connector, the latest production deployment for project `elevated-acres` (commit, branch, state) and the latest preview for the current branch.
5. Content: counts of `sample: true` records in `src/content/listings/` and of `Placeholder` uses in `src/`.
6. Open questions and blockers: from `docs/brief.md` and the plan; anything waiting on the owner (approvals, real photos, real listings, credentials).

## Output

Short sections: Branch, Phase progress (done, in progress, next), Checks, Vercel, Content, Blockers, Next steps. Plain language; the owner is not a developer.
