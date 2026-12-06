# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Kenyan land buyers, most on phones and many on slow mobile data, plus Kenyans abroad buying at a distance. They are comparing plots by area, size and price, and want to see the land and talk to a person before committing money.

## Product Purpose
The website of Elevated Acres Housing Co-op Society, a Kenyan real estate developer. In order, it must: showcase developments, build trust, start WhatsApp conversations (0705 563 546), book site visits, and turn visitors into buyers. Success is a WhatsApp conversation or a booked site visit.

## Positioning
The society sells only plots in developments it owns, manages or is officially authorised to market, and invites every buyer to walk the land before agreeing to anything. It is not an open marketplace.

## Operating Context
Buyers browse on phones, message on WhatsApp, visit the site in person with the team, check the beacons and survey plan on the ground, then agree terms in writing and follow the title process. Office: Lydia Arcade, 3rd floor, Room 306 (town, map pin and hours to be confirmed).

## Capabilities and Constraints
- Static Next.js site (static export) on Vercel; production deploys from `main` only with the owner's approval.
- No backend, database, CMS or forms that pretend to submit; every enquiry opens WhatsApp with a pre-filled message.
- Listings live in typed files. Until the society supplies real ones, demo listings (Juja, Kitengela and Kantafu areas) appear on preview deployments only, each labelled "DEMO — NOT A REAL LISTING", and never in production pages, search indexing, structured data or the sitemap.
- Unconfirmed facts (title status, payment terms, availability, amenities, booking) show "To be confirmed".
- Services the society describes (owner's wording, 6 December 2026): explore available plots; visit the site; understand payment options (terms to be confirmed); get title and transfer guidance (scope to be confirmed; buyers do their own official checks). Never promise a guaranteed title.

## Brand Commitments
- Name: Elevated Acres Housing Co-op Society. Tagline: "Your Reputable Land Partners". Logo in `public/`.
- Socials: Facebook "Elevated Acres", Instagram "elevatedacres_ltd", TikTok "Elevated Acres Society".
- Owner-chosen homepage reference: the "Lumora" estate mockup, followed in its own look (layout, type, neutral palette), with Elevated Acres words, logo and facts; never its name, text or images.

## Evidence on Hand
- Real: WhatsApp number, office building and room, social accounts, logo.
- Supplied 6 December 2026: one aerial photo of a plotted development (owner confirms it is their land; homepage hero and card thumbnails, 736px wide, full-size original requested) and a 10-second video (homepage banner). The video is a stylised advert of finished villas and a city skyline, not footage of the society's land; the owner chose to show it without an "Illustration" label, and no page text says it shows an Elevated Acres development.
- Not yet supplied: more photographs of developments, real listings, prices, title details, payment terms, customer reviews, buyer counts. None of these may be invented.
- Demo quotes are fictional placeholders with fictional characters, labelled "FICTIONAL PLACEHOLDER — NOT A CUSTOMER REVIEW", previews only, with no photos, star ratings or "verified" claims.

## Product Principles
1. Show the land, then ask: every page leads to seeing the plot in person.
2. Nothing unconfirmed reads as fact; label it or leave it out.
3. WhatsApp is the front door; one tap from anywhere.
4. Built for a phone on slow data first.

## Accessibility & Inclusion
WCAG AA contrast, keyboard operable, reduced-motion respected. Lighthouse mobile: performance 90+, accessibility 95+, SEO 95+. No sideways scrolling at 360px.
