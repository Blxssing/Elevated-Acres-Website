---
name: higgsfield
description: "Plan and produce Higgsfield AI media for the Elevated Acres website, covering cinematic hero and brand videos, development showcase and aerial-style sequences, photography briefs, thumbnails and social crops. Writes copy-ready prompts, maps every asset to a site placement with format and aspect ratio, keeps the production checklist, and generates through the Higgsfield connector only when it is connected, credits are confirmed and the owner approves each job. Use when asked for Higgsfield prompts, hero video, showcase video, AI imagery, a media plan or asset checklist."
---

# Higgsfield media workflow

Media specification (sizes, formats, encodes, placements): `docs/redesign/media-spec.md`. Prompt library: `references/prompts.md`. Asset checklist: `docs/redesign/media-checklist.md`.

## Integration status (check every session, never assume)

Higgsfield is available as a claude.ai connector: tools named `mcp__Higgsfield__*` (for example `balance`, `models_explore`, `estimate_video_cost`, `generate_video`, `generate_image`, `jobs_wait`). It appears only in sessions where the owner's claude.ai account has the connector enabled; a local Claude Code without it has no Higgsfield tools.

1. If `mcp__Higgsfield__balance` is callable: call it and report credits and plan. Verified 5 December 2026: connected, free plan, 10 credits. Quotes then: 8 s 1080p silent hero on Seedance 2.5 = 128 credits; 8 s 480p draft = 24; one 2k still on GPT Image 2.6 = about 2.
2. If it is not callable: say so, work in prompt-only mode, and never claim anything was generated.
3. There is no Higgsfield API key in this project and none must be added to the repo or chat.

## Rules

1. AI media is illustrative. It never depicts, or is captioned as, a real Elevated Acres development, plot, road, gate, beacon or title document. Captions and `alt` say "Illustration" (see media-spec labelling).
2. Real developments get real photography and drone footage. AI is for brand mood (Kenyan landscape, light, lifestyle), abstract transitions and placeholders clearly marked as such.
3. No people presented as real members or staff; no testimonials; no text, logos or prices baked into generated frames (add them in HTML).
4. Every generation costs credits. Before any job: pick the model with `models_explore`, estimate with `estimate_video_cost` or `estimate_image_cost`, show the owner the prompt, model, settings and cost, and wait for an explicit yes. Batch only what was approved.
5. Avoid look-alike branding from other developers' sites or any copyrighted footage as references.

## Workflow

1. Plan: read the media spec; pick the slots to fill (hero desktop, hero mobile, brand intro, showcase, stills).
2. Prompt: start from `references/prompts.md`; adapt subject, camera move, light and duration to the slot. One idea per shot; 5–8 second shots loop better than long ones.
3. Settings by slot (video): hero desktop 21:9 or 16:9, 1080p, 6–8 s, silent (`generate_audio: false`); hero mobile 9:16, 1080p, 6–8 s, silent; showcase 16:9, 1080p, 8–12 s. Stills: 3:2 for galleries, 16:9 for wide banners, 4:5 and 9:16 for social.
4. Generate (only after approval), wait with `jobs_wait`, review every result frame-by-frame for artefacts (warped geometry, melting fences, garbled signage, extra limbs). Reject rather than ship a flawed shot.
5. Deliver: download originals to `assets/media/originals/` (not served), then encode for the web as in the media spec into `public/media/`. Record each asset in the checklist with prompt, model, job id, date and its "Illustration" label.

## Prompt-only mode output

For each requested slot: placement, aspect ratio, duration, model suggestion, the full prompt, a negative or avoid list, and what the editor must do after export (trim, loop point, poster frame time, encode targets).
