# Elevated Acres website

The website for Elevated Acres Housing Co-op Society. It is a Next.js static export: it builds to plain HTML and CSS in `out/` and needs no server.

- Brief: [docs/brief.md](docs/brief.md)
- Design system: [DESIGN.md](DESIGN.md), and the `/design-system` page when running
- Phase 1 review (screenshots and Lighthouse): [docs/review/](docs/review/)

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

## Content

Every fact on the site lives in `src/content/site.ts`. Anything the society has not confirmed is shown with the `Placeholder` component. Before launch, none should remain:

```js
document.querySelectorAll('[data-placeholder]').length // must be 0
```
