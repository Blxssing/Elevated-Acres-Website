# Media specification

Applies to all photography and video on the site, whether shot by the society's photographer or generated with Higgsfield. Prompts: `.claude/skills/higgsfield/references/prompts.md`. Tracking: `media-checklist.md`.

## Source and labelling

| Source | Allowed for | Label on site |
|---|---|---|
| Real photos and drone footage of a development | That development's pages, cards, galleries, showcase | None needed; credit optional |
| Real photos of the office, team (with consent), events | About, Contact | None |
| AI-generated (Higgsfield) | Brand mood: hero, brand intro, section backgrounds, placeholders until real media exists | "Illustration" badge on the media plus `alt`/caption beginning "Illustration:". Never on a development's own gallery as if real |

## Slots

| Slot | Placement | Aspect | Delivered sizes | Video length | Notes |
|---|---|---|---|---|---|
| Hero video, desktop | Home hero | 21:9 (or 16:9 cropped by CSS) | 1920×822 (or 1920×1080) | 6–8 s loop, silent | Poster required |
| Hero video, mobile | Home hero under 768px | 9:16 | 720×1280 | 6–8 s loop, silent | Separate encode; subject in centre third |
| Hero poster | Both | Same as video | AVIF + WebP + JPEG fallback, 1920 and 828 wide | | Is the LCP element; under 120 KB at 828w |
| Brand introduction | Home, after the hero | 16:9 | 1920×1080 and 1280×720 | 10–30 s | Click to play, captions if speech |
| Video showcase rail | Home and development pages | 16:9 thumbnails, 16:9 or 9:16 videos | Thumbs 640×360; video 1280×720 | 15–60 s | One plays at a time |
| Development hero | Development page top | 16:9 desktop, 4:5 mobile | 1920 and 828 wide | Optional 6–8 s loop | Real footage only |
| Development gallery | Development page | 3:2 | 1600 and 800 wide | | Real photos only; lightbox |
| Card image | Listing, home, location | 3:2 | 800 and 400 wide | | |
| Location tile | Home, locations index | 4:5 | 800 and 400 wide | | |
| Open Graph | Every page | 1.91:1 | 1200×630 JPEG | | Per development where possible |
| Social crops | Owner's channels | 1:1, 4:5, 9:16, 16:9 | 1080×1080, 1080×1350, 1080×1920, 1920×1080 | | Not served by the site |

## Encoding

- Images: AVIF (quality about 50) and WebP (about 75) with JPEG fallback for OG only. Always width and height attributes, `sizes` and `srcset`.
- Video: H.264 MP4 (`-crf 23 -preset slow -movflags +faststart -pix_fmt yuv420p`, no audio track for loops) plus WebM VP9 or AV1. Targets: desktop hero 1920w at 3–5 MB, mobile hero 720w at 1.5–2.5 MB, showcase 1280w at about 1 MB per 10 s.
- Keep originals in `assets/media/originals/` (not served; consider Git LFS or external storage once files are large). Served files in `public/media/`.
- Static export serves files from the CDN as-is; Next's image optimizer is off (`images.unoptimized`). Responsive variants are produced ahead of time by a script (to be added in Phase 1: `scripts/media/encode.sh` using ffmpeg and sharp).

## Loading behaviour

1. Poster or image first; no video bytes until the page has painted (`preload="none"`).
2. Hero loop starts only when in view, not under `prefers-reduced-motion: reduce`, not when `navigator.connection.saveData` is true, and not on very slow connections (`effectiveType` 2g or slow-2g). Otherwise the poster stays.
3. Below-the-fold images `loading="lazy"`, `decoding="async"`; only the LCP image gets `fetchpriority="high"`.
4. Only one video plays at a time; leaving the viewport pauses it.
5. Every video has visible, keyboard-operable play and pause controls (WCAG 2.2.2 for anything that moves longer than 5 seconds). Videos with speech have captions (WebVTT).
