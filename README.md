# Elevated Acres website

The website for Elevated Acres Housing Co-op Society. It is a Next.js static export: it builds to plain HTML and CSS in `out/` and needs no server.

- Brief: [docs/brief.md](docs/brief.md)
- Design system: [DESIGN.md](DESIGN.md), and the `/design-system` page when running
- Phase 1 review (screenshots and Lighthouse): [docs/review/](docs/review/)
- Phase 2 review (listings): [docs/review/phase-2/](docs/review/phase-2/)

## Run it

Requires Node.js 22 LTS.

```bash
npm ci
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Build it

```bash
npm run build
```

The site is written to `out/`. Set `NEXT_PUBLIC_SITE_URL` to the real domain once it is chosen, so share links and search metadata use it.

## Listings

Projects and locations are typed (`src/content/listings/types.ts`) and read only through the async functions in `src/content/listings/index.ts`. To move to a CMS, change those functions to fetch from it; the pages need no changes.

The current listings are **fictional SAMPLE data** (`src/content/listings/sample-data.ts`), each marked `sample: true` and labelled SAMPLE on the page. A build with `LAUNCH=1` fails while any sample record remains.

Pages: `/plots-for-sale`, `/locations`, `/locations/[slug]`, `/projects/[slug]`, `/instalment-calculator`.

There are no forms that submit anywhere. Enquiries and site-visit requests open WhatsApp with the message filled in.

## Content

Every fact on the site lives in `src/content/site.ts`. Anything the society has not confirmed is shown with the `Placeholder` component. Before launch, none should remain:

```js
document.querySelectorAll('[data-placeholder], [data-sample]').length // must be 0
```
