# Nawa Puspanjali

Marketing and catalogue site for Nawa Puspanjali Copy Tatha Stationery Udhyog, a
notebook manufacturer in Chitwan, Nepal. Fully static: there is no backend or
database at runtime, and no data fetched at request time — every product page is
prerendered at build time from a hand-maintained catalog.

## Stack

- React 19 + TypeScript, built with Vite
- [vite-react-ssg](https://github.com/Alex-liutao/vite-react-ssg) prerenders every
  route (75+ pages: home, products, about, contact, and one page per notebook) to
  static HTML at build time
- Tailwind CSS v4 (config lives in `src/index.css` via `@theme`, not a
  `tailwind.config.js`)
- framer-motion for animation
- `vite-imagetools` for responsive, format-converted image imports
  (`?w=800&format=webp`)
- EmailJS ([@emailjs/browser](https://www.emailjs.com/)) sends the contact form
  directly from the browser — no server involved

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server (no prerendering — plain client-side rendering) |
| `npm run build` | Validates the catalog, type-checks, then prerenders every route to `dist/` |
| `npm run preview` | Serves the production build from `dist/` locally |
| `npm run lint` | ESLint |
| `npm run validate:catalog` | Checks `src/data/catalog.ts` for dangling references (unknown brand/type/size/ruling, missing cover image) and runs automatically before every build |
| `npm run build:map` | Regenerates `src/data/nepal-map.generated.ts` from the source GeoJSON in `src/assets` — only needed if the district map data changes |

## The catalog is hand-maintained

`src/data/catalog.ts` was generated once from a since-retired backend database and
is now edited directly. To add a product: drop a cover image into
`src/assets/covers/` named `<product-slug>.png` (or `.jpg`), then add a matching
entry to the `products` array in `catalog.ts`. `npm run validate:catalog` (part of
`npm run build`) will fail loudly if the slug, brand, type, size, or ruling
references don't line up, or if the cover image is missing.

## Environment variables

The contact form needs three EmailJS values, set at **build time** (Vite inlines
`import.meta.env.VITE_*` into the static bundle — these must be present wherever
`npm run build` actually runs, e.g. as project environment variables on the host,
not only in a local `.env`):

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Without these, the site still builds and every other page works normally — only
the contact form's submit action fails (it catches the error and shows an error
state rather than crashing).

## Deployment

`vercel.json` targets Vercel. Because every route is already prerendered to its
own static HTML file, Vercel's default static-file serving resolves clean URLs
(`/products` → `dist/products.html`) without help — double check any rewrite
rules here before changing them, since a catch-all rewrite to `index.html` would
serve the homepage's markup for every URL and defeat prerendering.
