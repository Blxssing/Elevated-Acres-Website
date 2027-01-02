# Elevated Acres website: where things stand

Shared memory for every Claude session that works on this site. Read it first, and update it when you change something that matters. Last updated 1 Jan 2027.

## Live now

- Site: https://elevated-acres.vercel.app, deployed from `main`. A Vercel preview builds for every branch.
- Eight pages, all returning 200 and all in the sitemap: Home, Projects, Plots on sale (`/plots-for-sale`), Bahati Elevated Gardens, Mwariki C, Buy safely, Buying from abroad, Locations.
- How pages are built: `scripts/site/preview-build.mjs` generates `src/app/(site)/pages.generated.ts`, using the HTML and CSS look from the preview (`site.css`, `site-motion.js`, `dv-motion.js`, `site-sound.js`). Edit the build script, never the generated file.
- Visit booking screen (31 Dec, branch `website/visit-booking`, not live until the owner says yes): every "book a visit" link opens one short form (land, in person or video, day, time, people, name). `site-visit.js` writes one WhatsApp message to 0705 563 546; the visitor presses send. Nothing is stored. The form markup is `visitDialog` in the build script. Without JavaScript the links go straight to WhatsApp. It is a request, so never call it "booked" or "confirmed". It doesn't know public holidays; the sales team confirms the day.
- Buyer audit fixes (31 Dec, same branch, not live until the owner says yes): `/locations` said "coming soon", so it now redirects to `/projects` (`vercel.json`) and is out of the sitemap; shared links show the society's own photos (`share-*.jpg`, chosen in `src/content/seo.ts`); the "ask us for" lists include stamp duty, transfer and legal fees; the documents request no longer names only Bahati.
- Checked 16 Dec: no sideways scroll at 390 or 1440, no script errors.

- 1 Jan 2027 audit (branch `claude/audit-0101`, not pushed or live): plot cards show each plot's own location (from `fix/plot-tags-jan`); the Bahati card and copy no longer say every plot is on the highway; `llms.txt` says free transport is Bahati only; "on sale" wording; "50+ plots sold" no longer adds that buyers hold their plots. Open: mobile Lighthouse performance on Home (67) and Bahati (74) is under the 90 target (measured from a cloud machine).

- 1 Jan 2027 scroll hint (branch `claude/hint-0101`, not live until the owner says yes): a "Scroll down" button on long pages (`src/components/ScrollHint.tsx`), with one small peek after 5 seconds.

- 2 Jan 2027 scroll introduction (branch `claude/tour-0102`, not live until the owner says yes): straight after the home hero, six chapters open one by one as the visitor scrolls (plots on sale, Bahati, Mwariki C, visit the land, buy safely, buying from abroad), each with a "Tap to see" button. It replaces the plot reel and the "Our projects" mosaic. Chapters and words: `scripts/site/tour.mjs`; look and motion: `src/app/(site)/tour.css` (CSS scroll timelines, no JavaScript; a still version for reduced motion, short screens and older browsers).

## Cloudflare test copy (branch `website/cloudflare-test`, 1 Jan 2027)

- Reason: Vercel's free plan is for non-commercial use only. Kev asked for a free test on a `workers.dev` address with no domain. Production stays on Vercel until the owner says otherwise.
- Files: `wrangler.jsonc`, `public/_headers`, `public/_redirects`. Sample listings are hidden on Cloudflare builds (`WORKERS_CI`).
- Still to check: films playing on an iPhone.

## Facts from the owner (the only facts the site may use)

- **Society:** Elevated Acres Housing Co-operative Society, Reg. CS/28660. "Transforming lives since 2023". It is 2023, not 2013 (the owner corrected this).
- **Motto:** "Purchase a piece of Kenya", shown with the Kenyan flag.
- **Tagline:** "Your title. Your land. Your Kenya."
- **Wording:** "Plots on sale", not "Plots for sale".
- **One phone number for the whole site:** 0705 563 546, for WhatsApp, calls and SMS.
- **Email:** elevatedacres123@gmail.com. Every email link opens a ready-made draft.
- **Office:** Lydia Arcade, Kenyatta Avenue, 3rd Floor, Room 306, Nakuru. Open Monday to Saturday, 8am to 5pm; closed Sunday.
- **Bahati Elevated Gardens:**
  - 50 × 100 ft plots with ready titles.
  - On the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project.
  - Prices: see below.
- **Mwariki C:**
  - 50 × 100 ft plots with ready titles, on 11 acres.
  - 2 km off the tarmac, past Mzee Wanyama.
  - Prices: see below.
  - On the aerial photo, the red plots are reserved.
- **Prices from 1 Jan 2027** (approved 16 Dec). The Christmas offer is over and has been removed from the pages, script and llms.txt:
  - Bahati: Ksh 1,580,000 on the highway, Ksh 1,260,000 further from it.
  - Mwariki C: Ksh 790,000 close to the park, Ksh 685,000 further from it.
- **Payment:** cash, or instalments agreed with the sales team. No paybill or bank details on the site; WhatsApp is the sales channel.
- **Plots sold:** 50+ (confirmed 1 Jan 2027).
- **Stamp duty, transfer and legal fees:** the sales team tells each buyer; don't put amounts on the site.
- **Visits:** free site visits Monday to Saturday, with free transport from the office for Bahati only; transport to Mwariki C is not free (owner, 1 Jan 2027). Buyers abroad get a WhatsApp video call.

## How the design got here (main, oldest first)

1. **5 Dec, Phase 0 to 2.** Design system, components, media pipeline, homepage with one screen per section. Merged the listings PR.
2. **6 Dec.** Scroll-scrubbed land scene, reference card styles, the Lumora-style homepage with the owner's plot photo and site video.
3. **8 Dec, redesign v2.** Playfair Display and Inter, the approved Home, Projects and Bahati pages, unconfirmed facts left out, fallbacks for slow phones.
4. **9–10 Dec.** Plainer copy, the Buy safely and Buying from abroad pages, the WhatsApp playbook, office photos, Google Business Profile kit and local search data, a polish pass, the dropdown menu. The office went to Nairobi and back again: it is in Nakuru.
5. **15 Dec.**
   - Mwariki C card, page, drone film and gallery.
   - Plot search, trust band, Christmas offer, Contact.
   - New prices (later replaced).
   - The DEV.UN-style homepage: loader, curtain, split headings, framed cards, project reel, mosaics, and a card slider on the project pages.
   - The owner's photos, AI-upscaled; rounded corners on pictures.
   - SEO: sitemap, llms.txt, titles, structured data.
6. **16 Dec.**
   - Mwariki C film cut so it no longer shows the Bahati number.
   - "Since 2023".
   - Welcome intro (once per visit, tap to skip).
   - Tap sounds, on by default, with a mute button.
   - Key-handover photo as a full-screen hero. This replaced the rounded inset hero.
   - Motto and flag; one phone number.
   - Speed pass: WebP photos in four widths, home page about 1.3 MB on phones.
   - Final prices; "Plots on sale"; sales copy.
   - Phone layout: WhatsApp and Call bar at the bottom, swipe row of plots.
   - Tablet layout.
   - January prices from 1 Jan 2027; a sitemap with last-changed dates; a lighter header logo.
7. **19 Dec.** iOS-style menu dropdown (frosted sheet, grouped lists, chevrons, coloured icon tiles). It shows on every device. Screens 1300px and wider also show the page bar; narrower screens use the menu alone.
   - Same day: visible "Sound" and "Menu" labels under the round header buttons; the menu grows out of its button.
   - Same day, from the owner's saved lists: plot cards glide when filtered and the count rolls; enquiry form with a floating name label, a gentle name check and a drawn tick on send; ticks on selected pills; a gliding highlight on the laptop page bar; a slightly magnetic "Book a visit"; a light tracing project cards; the header compacts on laptops; the sound button squashes and its icons blur into each other; the Send button pulses; the page dims behind the menu; the menu opens from 95% in about 220ms with no bounce; fixed-width price digits; light top edge on buttons; the phone reel fades at its edge. Script: `src/app/(site)/site-polish.js`. Live on 19 Dec (commit `5a3980d`). Header shrink on laptops was briefly removed and is back. Reel effect is live (19 Dec). Branch `feat/polish-17` (not live until approved): the owner's later lists (polish tips, dark layers, text wrap, unslop, the 20-effects video, taste test, tap targets) built where they fit: tilt with glare on cards, digit pop-in on prices, blur text swap, confetti and shake on the enquiry send, tag shimmer, grain on dark bands, hero drift on laptops, eased scrims, svh units, warm shadows, 44px targets, hover at 2% over 200ms, no menu row stagger. Branch `feat/niche-20` (not live until approved), from the polish build: list 19 (Aidan Murphy's niche details): page prefetch through speculation rules, stone placeholder colour behind photos, squircle corners where supported. The rest of that list does not fit this site (see `docs/design-ideas.md`). Earlier text: the Plots on sale reel follows the owner's reference video (19 Dec): steps land in about half a second on an ease-out, the centre card wears a ring in its project colour and its badge pops, and phones get the same centre-card growth and veil on the swipe row, with a one-time swipe nudge.

## Open branches worth knowing

- **`website/rounded-light` (31 Dec, built on `fix/remove-christmas-offer`):** the owner's "rounded corners, nice spacing, light themes" pass. Not live; waits for the owner's yes.
  - One corner scale: pill buttons, 14px inputs, 20px cards and photo tiles, 28px panels, films and dialogs. The tokens are at the top of `site.css` and in `globals.css`.
  - One section rhythm: 64px on phones, about 100px on laptops.
  - The dark closing band, footer, "Be the first to know" card, photo viewer and tablet plot file are now white or cream. Dark gradients stay only under text on photos and films. Keep new sections light.
  - Also fixed: on phones the home page printed each project's location, size and price over its first photo.
- **`feat/devun-style`:** old branch; its iOS menu was rebuilt on the current header and went live on 19 Dec (`feat/ios-menu`). Don't merge `feat/devun-style`.
- **`claude/seo-share-tags-analytics` (`a74b6bf`):** share tags and analytics from another session. Not merged; check it against `main` before using it.
- **About 40 other branches.** Most are already in `main`. `fix/office-nairobi` was reverted on purpose.

## Waiting on the owner

- Title handover details.
- The web address: the owner will buy one; the site stays on `vercel.app` until then.
- Search Console verification code.
- Google Business Profile link.
- Team photos.
- Real testimonials, with consent.
- The original drone files without the burned-in words.

## Ideas the owner saved

`docs/design-ideas.md`: nineteen lists of UX tips and micro-interactions, each marked have, could add or doesn't fit, with a shortlist. Everything that fits was built on 19 Dec; the rest waits on the owner's facts or photos.

## Rules that keep being asked for

See `CLAUDE.md`. In short:
- Never invent facts.
- Label AI media.
- WhatsApp only, no fake forms.
- Branch first; nothing goes to `main` without the owner's yes.
- No secrets in chat or in git.
- Agents one at a time or in small groups.
- The owner is often near their usage limit, so keep the work lean.
