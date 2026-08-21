# Static Site Architecture — Design

Date: 2026-08-21
Status: Approved, pending implementation plan

## 1. Problem

Nawa Puspanjali's site (React 19 + TypeScript + Vite frontend, Django 6 + DRF backend, Postgres via Supabase, Cloudinary for images) is a read-only product catalog: 4 notebook brands, 10 notebook types, 70 products, 210 size/ruling variants. There is no cart, checkout, auth, or write path anywhere in the API.

Every service in the stack runs on a free tier, and the full round trip (browser → Vercel → Render cold start → Postgres → Cloudinary) is slow. Since nothing in the API is actually dynamic, the backend is pure overhead: it exists to serve 70 rows and 66 images that don't change more than a few times a year.

**Decision:** remove the backend entirely. Rebuild the product catalog as static, code-authored data compiled into the existing React frontend, and prerender the site to HTML so pages are fast without depending on any origin server.

## 2. Goals / Non-goals

**Goals**
- Zero runtime backend, database, or image-hosting dependency.
- Prerendered HTML per route (not just a fast SPA) — instant first paint, real content for crawlers and link previews.
- Ship the full real catalog (70 products), not the 44-item mock subset the frontend currently falls back to.
- Stay maintainable by the site owner alone, in code, at the current low update frequency.

**Non-goals**
- No CMS or non-technical editing workflow (owner edits code and redeploys — explicitly chosen over a git-CMS or spreadsheet pipeline).
- No cart/checkout (never existed).
- No per-SKU variant matrix UI — confirmed price is constant across every variant of a product (checked all 70), so collapsing to brand/type/sizes/rulings/one price loses no pricing information.
- No GSM field — populated as `0` on all 210 variants in the source DB; there is no real data to show.

## 3. Architecture

```
Before:  Browser → Vercel → Render (cold start ~30s) → Postgres
                          → Cloudinary → image
         4 hops, 2 free-tier cold starts

After:   Browser → CDN edge → prerendered HTML + hashed static assets
         1 hop, no origin, no cold start
```

**Removed:** `nawaPuspanjali-backend` (Django/DRF/Postgres/Cloudinary), [notebooks.service.ts](../../src/services/notebooks.service.ts), TanStack Query, [mockData.ts](../../src/data/mockData.ts), every runtime `fetch()` in the product path.

**Added:** a static, typed catalog module compiled into the bundle; build-time image optimization; build-time prerendering.

**Backend repo:** archived on GitHub, not deleted — it's the historical record of the original schema and the source the migration was generated from.

## 4. Data model

Source of truth going forward is `src/data/catalog.ts`, generated once from a full Supabase export (see §6) and hand-maintained after that.

```ts
interface Brand {
  slug: string;
  name: string;
  paper: string;        // e.g. 'Wood Free Premium'
  description: string;  // existing marketing copy, carried over as-is
}

interface NotebookType {
  slug: string;          // 10 values: notebook, spiral, practical-notebook,
                          // combined-practical-notebook, register, day-book,
                          // ruled-paper-sheet, sketch-book, nepali-writing-copy, graph
  name: string;
  description: string;   // existing category copy, carried over as-is
}

interface Product {
  id: number;             // stable id from the source DB, kept for traceability
  slug: string;
  name: string;
  brand: string;          // Brand.slug
  type: string;           // NotebookType.slug
  sizes: string[];        // e.g. ['Book Size', 'Flat', 'A4']
  rulings: string[];      // e.g. ['2-Lined', '4-Lined', 'Grid', 'Plain']
  mrp: number;            // confirmed constant across all variants of a product
  description: string;    // base_description, shared within product families
  image: ImageAsset;      // injected by the vite-imagetools glob import
  featured?: boolean;
}
```

**Filter facets are derived, not declared** — brands, types, sizes, and rulings for the UI are computed from `catalog.ts` at module load, so a new product with a new size shows up in filters automatically.

**Known simplification:** collapsing each product's variants into independent `sizes[]` and `rulings[]` lists loses the pairing between them (e.g. for "500 No. Pathsala Copy," Book Size ships in all 4 rulings but Flat and A4 ship in only 2). This is an accepted tradeoff for a portfolio/showcase site, not a shopping flow where the exact combination matters at checkout.

## 5. Image sourcing and pipeline

The `Notebook Covers/` folder (44 photos, 39 with local PNG masters) predates this design and can't be reliably matched to the 70 real DB products — Cloudinary's stored public IDs (e.g. `twikpkt6hwjtxn9qgnwp.png`) share no naming convention with the local filenames.

Instead, all 70 product images were pulled directly from Cloudinary's public delivery URLs, built from the `image` path already present in the DB export plus the account's cloud name (`dr6ro6vtv` — not a secret, it's the public segment of every image URL the site has ever served; no API key or login was used). Each file saved as `{id}_{slug}.{ext}`, so linkage to its product is exact, not inferred.

Result: **66 unique photos** (of 70 downloads — two groups are intentional reuse: the three "Drawing Flat Copy" page-count variants share one cover shot, and a generic spiral-pad photo repeats across 3 products in 2 brands), all ~1080px tall matching the existing photography convention, 55.2 MB total.

**This Cloudinary pull is now the canonical master set**, moving into `src/assets/covers/` (flat, named by slug) — it supersedes `Notebook Covers/` for the build.

⚠️ **The old local folder (`Notebook Covers/`, 373 MB, 39 PNG masters at 369 MB of that) must never enter the repo.** It stays on the owner's machine as an archive; nothing in the build reads from it.

The **new** Cloudinary-sourced masters are a different, much smaller set — 55.2 MB for all 66 unique photos. Committing them directly to `src/assets/covers/` is plausible at that size, but still sizable enough that it's a deliberate choice, not a default — the implementation plan should weigh it against Git LFS or a build-time fetch step before committing anything.

**Pipeline:** `vite-imagetools` generates AVIF + WebP at ~3 widths plus a blur placeholder at build time, content-hashed for immutable caching. A 12-product grid is estimated to drop from several MB of master-resolution images to roughly 150–200 KB actually transferred.

**Asset diet (bundled into this migration, not deferred):** `src/assets/fonts` (6.4 MB) gets subset to used glyphs and converted to woff2, unused families dropped; `src/assets/images` (9.9 MB, unrelated to the product catalog) runs through the same imagetools pipeline. Combined, these assets outweigh the entire notebook catalog (2.8 MB as WebP) — they were never the bottleneck the Cloudinary round-trip was, but they're the largest remaining lever once the backend is gone.

## 6. Content authoring workflow

**One-time migration:** `scripts/gen-catalog.ts` reads the cleaned Supabase export (`db-export.clean.json`) and the `{id}_{slug}` cover files, cross-references them by `id`, and emits `src/data/catalog.ts`. This is deterministic — no filename inference, no manual matching.

**After migration, there is no more database.** `catalog.ts` becomes hand-maintained directly: a new product means adding a cover image to `src/assets/covers/` and a new object literal to `catalog.ts`. `gen-catalog.ts` is a migration tool, not a recurring build step — it is not expected to run again unless the owner does a future bulk import.

The raw Supabase export (`db-export.json`, `db-export.clean.json`) is a one-time input, not an artifact this repo needs to retain — once `catalog.ts` is generated and verified, the export files don't need to be committed. Where exactly they live during the migration (repo-local temp vs. outside the repo) is left to the implementation plan.

## 7. Routing

Kept as-is: `/`, `/products` (unified brand/type/size filter browse — [Products.tsx](../../src/pages/Products.tsx) already describes itself this way), `/notebooks/:slug`, `/about`, `/contact`.

**Retired:** `/brands/:brandSlug/sizes` ([Sizes.tsx](../../src/pages/Sizes.tsx)). The `BrandNotebooks` route is already commented out in [App.tsx](../../src/App.tsx), and the Products page's own docstring calls itself the consolidated replacement — this finishes a consolidation that was already underway rather than introducing a new one.

**Prerendering:** migrate from `<Routes>`/`<Route>` JSX to a `RouteRecord[]` array consumed by `vite-react-ssg`'s `ViteReactSSG`, chosen over React Router 7 framework mode because it prerenders on top of the existing Vite config rather than requiring a file-based routing migration. `getStaticPaths` on the `/notebooks/:slug` route enumerates every product slug from `catalog.ts`.

`/products` prerenders once, as a single page with the full catalog embedded (it's static data — no fetch, so no loading state needed). Its brand/type/size filters stay client-side `useSearchParams` state, applied after hydration, exactly as `Products.tsx` does today. There is no prerendered page per filter combination — brand × type × size would combinatorially explode, and filtering an already-in-memory 70-row array is instant without it.

## 8. Error handling / build-time validation

With no runtime API, there are no more network failure states to handle in the UI (loading spinners, retry-on-fetch-failure, the mock-data fallback) — those are deleted along with `notebooks.service.ts`, not reimplemented.

In their place, a build-time invariant check (run as part of `vite build`, failing the build on violation):
- Every `Product.image` import resolves to a real file.
- Every `Product.brand` and `Product.type` matches a defined `Brand.slug` / `NotebookType.slug`.
- Every `Product.slug` is unique.

This moves correctness from "caught at runtime, masked by a mock-data fallback" to "caught at build time, deploy blocked" — appropriate once the data is fully static and known at build time.

## 9. Testing / verification

No test framework exists in the frontend today, and none is added speculatively as part of this migration. Verification is:
- The build-time invariant checks in §8.
- Manual verification in-browser (dev server and production preview build) covering the golden path — browse `/products`, filter by brand/type/size, open a product detail page — plus edge cases: a product with only one size, a product with the longest name in the catalog, a type with only one product.

## 10. Out of scope

- Non-technical CMS (git-based or spreadsheet-driven) — explicitly declined in favor of code-authored content.
- Per-SKU variant matrix UI — explicitly declined; validated as non-lossy on price.
- GSM display — no real data exists; can be added later if the owner collects it.
- Deleting the backend repo — it's archived, not removed, in case of rollback or future reference.
