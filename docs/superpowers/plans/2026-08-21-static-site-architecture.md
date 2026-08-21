# Static Site Architecture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the Django/Postgres/Cloudinary backend and replace it with a code-authored, build-time-validated product catalog, a responsive image pipeline, and a fully prerendered React site — no runtime backend, no loading states, no network dependency.

**Architecture:** A one-time migration pulls the 70 real products from a Supabase export and their cover photos from Cloudinary into this repo. `vite-imagetools` turns those covers into responsive AVIF/WebP at build time. `vite-react-ssg` prerenders every route (including all 70 product pages, enumerated via `getStaticPaths`) to static HTML. All `@tanstack/react-query` / `fetch()` data-loading code is deleted, not replaced — the catalog is synchronous, in-memory, static data.

**Tech Stack:** React 19, TypeScript, Vite 7, `vite-react-ssg`, `vite-imagetools`, `tsx` (for running migration/validation scripts), React Router 7 (via `vite-react-ssg`'s `RouteRecord[]`).

## Global Constraints

- No runtime network calls in the product catalog path — all data and images resolve at build time. (Design spec §3)
- Cloud name `dr6ro6vtv` is safe to hardcode — it is the public segment of Cloudinary delivery URLs, not a credential. (Design spec §5)
- Product price (`mrp`) is a single number per product, not per-variant — verified constant across all 210 source variants. Do not reintroduce a per-variant price field. (Design spec §4)
- `gsm` is dropped entirely — populated as `0` on 100% of source variants, no real data exists. (Design spec §2)
- `/brands/:brandSlug/sizes` is retired, not ported. (Design spec §7)
- Source export lives one level above the repo, at `../db-export.clean.json` (i.e. `C:\Users\Lenovo\Desktop\NawaPuspanjali_site\db-export.clean.json`) — it is a one-time migration input and does not enter this repo. (Design spec §6)
- Cover image masters (`src/assets/covers/`) ARE committed to this repo, not fetched at build time — reintroducing a Cloudinary fetch as an ongoing build dependency would contradict the goal of removing external dependencies. `fetch-covers.mjs` (Task 1) is a one-time tool, run once, not part of the CI build.

---

## File Structure

```
nawaPuspanjali-frontend/
├── scripts/
│   ├── fetch-covers.mjs          NEW — one-time: Cloudinary → src/assets/covers/
│   ├── gen-catalog.ts            NEW — one-time: db-export.clean.json → src/data/catalog.ts
│   └── validate-catalog.ts       NEW — runs on every build
├── src/
│   ├── assets/covers/            NEW — 70 committed cover images
│   ├── data/
│   │   ├── catalog.ts            NEW — generated once, then hand-maintained
│   │   ├── covers.ts             NEW — responsive image lookup by product slug
│   │   └── mockData.ts           DELETE
│   ├── services/notebooks.service.ts   DELETE
│   ├── pages/
│   │   ├── Sizes.tsx              DELETE
│   │   ├── Brands.tsx             DELETE (already orphaned — not imported by App.tsx today)
│   │   ├── Landing.tsx            MODIFY — featured-brands carousel reads catalog.ts
│   │   ├── Products.tsx           MODIFY — drop react-query, read catalog.ts
│   │   └── ProductDetail.tsx      MODIFY — same
│   ├── components/
│   │   ├── notebook/NotebookCard.tsx    MODIFY — drop prefetch, use covers.ts
│   │   ├── notebook/VariantCard.tsx     DELETE (unused — no importers found)
│   │   ├── brand/BrandGrid.tsx          DELETE (only used by Brands.tsx)
│   │   ├── brand/BrandCard.tsx          DELETE (only used by Brands.tsx)
│   │   ├── size/SizeSelector.tsx        DELETE (only used by Sizes.tsx)
│   │   ├── notebook/NotebookList.tsx    DELETE (only used by Sizes.tsx)
│   │   └── layout/Layout.tsx            MODIFY — children prop → <Outlet/>
│   ├── types/index.ts              DELETE (orphaned once Tasks 5/7/8/9 land)
│   ├── App.tsx                    MODIFY — <Routes> JSX → RouteRecord[]
│   └── main.tsx                   MODIFY — ViteReactSSG entry, drop QueryClientProvider
├── vite.config.ts                 MODIFY — add vite-imagetools plugin
└── package.json                   MODIFY — swap deps, update scripts
```

---

### Task 1: Fetch cover images from Cloudinary into the repo

**Files:**
- Create: `scripts/fetch-covers.mjs`
- Produces (data, not code): `src/assets/covers/*.{png,jpg}` (70 files)

**Interfaces:**
- Consumes: `../db-export.clean.json` (repo-external, already produced during design/brainstorming — has `notebooks[].id`, `.slug`, `.image`)
- Produces: one file per product at `src/assets/covers/{product.slug}.{ext}`, consumed by Task 2 (validation) and Task 4 (`covers.ts`)

- [ ] **Step 1: Write the fetch script**

```js
// scripts/fetch-covers.mjs
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLOUD_NAME = 'dr6ro6vtv'; // public delivery segment, not a secret
const EXPORT_PATH = join(__dirname, '..', '..', 'db-export.clean.json');
const OUT_DIR = join(__dirname, '..', 'src', 'assets', 'covers');

if (!existsSync(EXPORT_PATH)) {
  console.error(`Missing export file at ${EXPORT_PATH}. This script expects db-export.clean.json one level above the repo root.`);
  process.exit(1);
}

const data = JSON.parse(readFileSync(EXPORT_PATH, 'utf8'));
mkdirSync(OUT_DIR, { recursive: true });

async function run() {
  const queue = data.notebooks.slice();
  let ok = 0, fail = 0;
  const failures = [];

  async function worker() {
    while (queue.length) {
      const n = queue.shift();
      const url = `https://res.cloudinary.com/${CLOUD_NAME}/${n.image}`;
      const ext = n.image.split('.').pop();
      const dest = join(OUT_DIR, `${n.slug}.${ext}`);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        writeFileSync(dest, buf);
        ok++;
      } catch (e) {
        failures.push({ id: n.id, slug: n.slug, error: String(e) });
        fail++;
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`Fetched ${ok} covers, ${fail} failures.`);
  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2));
    process.exit(1);
  }
}

run();
```

- [ ] **Step 2: Run it**

Run: `node scripts/fetch-covers.mjs`
Expected: `Fetched 70 covers, 0 failures.`

- [ ] **Step 3: Verify the output**

Run: count files and confirm total size is in the expected range (~55 MB — confirms nothing silently truncated):

```bash
ls src/assets/covers | wc -l    # expect 70
du -sh src/assets/covers        # expect roughly 55M
```

- [ ] **Step 4: Commit**

```bash
git add scripts/fetch-covers.mjs src/assets/covers
git commit -m "feat: fetch product cover images from Cloudinary into the repo"
```

---

### Task 2: Generate the static catalog from the DB export

**Files:**
- Create: `scripts/gen-catalog.ts`
- Produces: `src/data/catalog.ts`

**Interfaces:**
- Consumes: `../db-export.clean.json`, `src/assets/covers/*` (Task 1, to validate every product has a cover)
- Produces: `src/data/catalog.ts` exporting:
  - `interface Brand { slug: string; name: string; paper: string; description: string }`
  - `interface NotebookType { slug: string; name: string; description: string }`
  - `interface SizeSpec { slug: string; name: string; width: number; height: number; unit: string; displayOrder: number }`
  - `interface RulingSpec { slug: string; name: string }`
  - `interface Product { id: number; slug: string; name: string; brand: string; type: string; sizes: string[]; rulings: string[]; mrp: number; description: string }`
  - `const brands: Brand[]`, `const types: NotebookType[]`, `const sizes: SizeSpec[]`, `const rulings: RulingSpec[]`, `const products: Product[]`
  - `function getProductBySlug(slug: string): Product | undefined`

  These are consumed directly by Task 4 (covers.ts uses `products` to validate coverage), Task 6 (Products.tsx), Task 7 (ProductDetail.tsx), Task 8 (Landing.tsx), Task 10 (App.tsx's `getStaticPaths`).

- [ ] **Step 1: Write the generator**

```ts
// scripts/gen-catalog.ts
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

interface RawSize { id: number; name: string; slug: string; unit: string; width: number; height: number; display_order: number; }
interface RawType { id: number; name: string; slug: string; description: string; }
interface RawBrand { id: number; name: string; slug: string; paper: string; description: string; }
interface RawRuling { id: number; name: string; slug: string; }
interface RawVariant { size: string; ruling: string; price: number; }
interface RawNotebook {
  id: number; name: string; slug: string; image: string;
  brand: string; type: string; base_description: string;
  variants: RawVariant[];
}
interface RawExport { sizes: RawSize[]; types: RawType[]; brands: RawBrand[]; rulings: RawRuling[]; notebooks: RawNotebook[]; }

const REPO_ROOT = join(import.meta.dirname, '..');
const EXPORT_PATH = join(REPO_ROOT, '..', 'db-export.clean.json');
const COVERS_DIR = join(REPO_ROOT, 'src', 'assets', 'covers');
const OUT_PATH = join(REPO_ROOT, 'src', 'data', 'catalog.ts');

const raw: RawExport = JSON.parse(readFileSync(EXPORT_PATH, 'utf8'));

const sizeSlugByName = new Map(raw.sizes.map(s => [s.name, s.slug]));
const rulingSlugByName = new Map(raw.rulings.map(r => [r.name, r.slug]));
const brandSlugByName = new Map(raw.brands.map(b => [b.name, b.slug]));
const typeSlugByName = new Map(raw.types.map(t => [t.name, t.slug]));

const products = raw.notebooks.map(n => {
  const brandSlug = brandSlugByName.get(n.brand);
  const typeSlug = typeSlugByName.get(n.type);
  if (!brandSlug) throw new Error(`Unknown brand "${n.brand}" on notebook #${n.id}`);
  if (!typeSlug) throw new Error(`Unknown type "${n.type}" on notebook #${n.id}`);
  if (!n.variants.length) throw new Error(`Notebook #${n.id} "${n.name}" has no variants`);

  const sizeSlugs = [...new Set(n.variants.map(v => {
    const s = sizeSlugByName.get(v.size);
    if (!s) throw new Error(`Unknown size "${v.size}" on notebook #${n.id}`);
    return s;
  }))];
  const rulingSlugs = [...new Set(n.variants.map(v => {
    const r = rulingSlugByName.get(v.ruling);
    if (!r) throw new Error(`Unknown ruling "${v.ruling}" on notebook #${n.id}`);
    return r;
  }))];

  const prices = new Set(n.variants.map(v => v.price));
  if (prices.size > 1) {
    throw new Error(`Notebook #${n.id} "${n.name}" has inconsistent prices across variants: ${[...prices].join(', ')}`);
  }

  const ext = n.image.split('.').pop();
  const coverFile = join(COVERS_DIR, `${n.slug}.${ext}`);
  if (!existsSync(coverFile)) {
    throw new Error(`Missing cover image for "${n.slug}" — expected ${coverFile}. Run scripts/fetch-covers.mjs first.`);
  }

  return {
    id: n.id,
    slug: n.slug,
    name: n.name,
    brand: brandSlug,
    type: typeSlug,
    sizes: sizeSlugs,
    rulings: rulingSlugs,
    mrp: [...prices][0],
    description: n.base_description,
  };
});

const brands = raw.brands.map(b => ({ slug: b.slug, name: b.name, paper: b.paper, description: b.description }));
const types = raw.types.map(t => ({ slug: t.slug, name: t.name, description: t.description }));
const sizes = raw.sizes
  .map(s => ({ slug: s.slug, name: s.name, width: s.width, height: s.height, unit: s.unit, displayOrder: s.display_order }))
  .sort((a, b) => a.displayOrder - b.displayOrder);
const rulings = raw.rulings.map(r => ({ slug: r.slug, name: r.name }));

const out = `// GENERATED ONCE by scripts/gen-catalog.ts from db-export.clean.json.
// This file is now hand-maintained — the source database no longer exists.
// To add a product: add a cover image to src/assets/covers/ and an entry below.

export interface Brand { slug: string; name: string; paper: string; description: string; }
export interface NotebookType { slug: string; name: string; description: string; }
export interface SizeSpec { slug: string; name: string; width: number; height: number; unit: string; displayOrder: number; }
export interface RulingSpec { slug: string; name: string; }
export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  type: string;
  sizes: string[];
  rulings: string[];
  mrp: number;
  description: string;
}

export const brands: Brand[] = ${JSON.stringify(brands, null, 2)};

export const types: NotebookType[] = ${JSON.stringify(types, null, 2)};

export const sizes: SizeSpec[] = ${JSON.stringify(sizes, null, 2)};

export const rulings: RulingSpec[] = ${JSON.stringify(rulings, null, 2)};

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
`;

writeFileSync(OUT_PATH, out);
console.log(`Wrote ${products.length} products, ${brands.length} brands, ${types.length} types, ${sizes.length} sizes, ${rulings.length} rulings to ${OUT_PATH}`);
```

- [ ] **Step 2: Add `tsx` to run it, then run it**

```bash
npm install --save-dev tsx
npx tsx scripts/gen-catalog.ts
```

Expected: `Wrote 70 products, 4 brands, 10 types, 13 sizes, 6 rulings to ...catalog.ts`

- [ ] **Step 3: Verify it typechecks**

Run: `npx tsc --noEmit src/data/catalog.ts`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add scripts/gen-catalog.ts src/data/catalog.ts package.json package-lock.json
git commit -m "feat: generate static product catalog from DB export"
```

---

### Task 3: Build-time catalog validation

**Files:**
- Create: `scripts/validate-catalog.ts`
- Modify: `package.json` (add `validate:catalog` script, prepend to `build`)

**Interfaces:**
- Consumes: `src/data/catalog.ts` (`brands`, `types`, `sizes`, `rulings`, `products` from Task 2), `src/assets/covers/` (Task 1)
- Produces: nonzero exit + message on any invariant violation; used as a build gate, nothing downstream imports this script

- [ ] **Step 1: Write the validator**

```ts
// scripts/validate-catalog.ts
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { brands, types, sizes, rulings, products } from '../src/data/catalog';

const errors: string[] = [];

const brandSlugs = new Set(brands.map(b => b.slug));
const typeSlugs = new Set(types.map(t => t.slug));
const sizeSlugs = new Set(sizes.map(s => s.slug));
const rulingSlugs = new Set(rulings.map(r => r.slug));

const coversDir = join(import.meta.dirname, '..', 'src', 'assets', 'covers');
const coverFiles = new Set(readdirSync(coversDir).map(f => f.replace(/\.(png|jpg|jpeg)$/i, '')));

const seenSlugs = new Set<string>();

for (const p of products) {
  if (seenSlugs.has(p.slug)) errors.push(`Duplicate product slug: ${p.slug}`);
  seenSlugs.add(p.slug);

  if (!brandSlugs.has(p.brand)) errors.push(`Product "${p.slug}" references unknown brand "${p.brand}"`);
  if (!typeSlugs.has(p.type)) errors.push(`Product "${p.slug}" references unknown type "${p.type}"`);
  for (const s of p.sizes) {
    if (!sizeSlugs.has(s)) errors.push(`Product "${p.slug}" references unknown size "${s}"`);
  }
  for (const r of p.rulings) {
    if (!rulingSlugs.has(r)) errors.push(`Product "${p.slug}" references unknown ruling "${r}"`);
  }
  if (!coverFiles.has(p.slug)) errors.push(`Product "${p.slug}" has no cover image in src/assets/covers/`);
  if (!(p.mrp > 0)) errors.push(`Product "${p.slug}" has invalid mrp: ${p.mrp}`);
}

if (errors.length) {
  console.error(`Catalog validation failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Catalog OK: ${products.length} products, ${brands.length} brands, ${types.length} types, ${sizes.length} sizes, ${rulings.length} rulings.`);
```

- [ ] **Step 2: Run it against the real catalog to confirm it passes**

Run: `npx tsx scripts/validate-catalog.ts`
Expected: `Catalog OK: 70 products, 4 brands, 10 types, 13 sizes, 6 rulings.`

- [ ] **Step 3: Verify it actually catches a broken catalog**

Temporarily edit `src/data/catalog.ts`, change any one product's `brand: 'pathsala'` to `brand: 'not-a-real-brand'`, then:

Run: `npx tsx scripts/validate-catalog.ts`
Expected: exit code 1, message `Product "<slug>" references unknown brand "not-a-real-brand"`

Revert the temporary edit.

- [ ] **Step 4: Wire into the build**

Modify `package.json` scripts block:

```json
{
  "scripts": {
    "dev": "vite-react-ssg dev",
    "validate:catalog": "tsx scripts/validate-catalog.ts",
    "build": "npm run validate:catalog && tsc -b && vite-react-ssg build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

(The `dev`/`build` commands reference `vite-react-ssg` ahead of Task 10/11 — this is fine since npm scripts are just strings until run; Task 10 installs the package.)

- [ ] **Step 5: Commit**

```bash
git add scripts/validate-catalog.ts package.json
git commit -m "feat: add build-time catalog validation"
```

---

### Task 4: Responsive cover-image lookup module

**Files:**
- Create: `src/data/covers.ts`
- Modify: `vite.config.ts` (add `vite-imagetools` plugin — needed for this task to work in dev, finalized fully in Task 11)

**Interfaces:**
- Consumes: `src/assets/covers/*.{png,jpg}` (Task 1)
- Produces: `interface PictureMetadata { sources: Record<string, string>; img: { src: string; w: number; h: number } }`, `function getCoverImage(slug: string): PictureMetadata` — consumed by Task 5 (NotebookCard) and Task 7 (ProductDetail)

- [ ] **Step 1: Install and add the imagetools plugin**

```bash
npm install --save-dev vite-imagetools
```

Modify `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: ['tamika-weatherly-clavately.ngrok-free.dev']
  }
})
```

- [ ] **Step 2: Write the lookup module**

```ts
// src/data/covers.ts
export interface PictureMetadata {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

const modules = import.meta.glob('../assets/covers/*.{png,jpg}', {
  eager: true,
  import: 'default',
  query: { w: '400;800;1200', format: 'avif;webp;jpg', as: 'picture' },
}) as Record<string, PictureMetadata>;

const covers: Record<string, PictureMetadata> = {};
for (const [path, picture] of Object.entries(modules)) {
  const slug = path.split('/').pop()!.replace(/\.(png|jpg)$/i, '');
  covers[slug] = picture;
}

export function getCoverImage(slug: string): PictureMetadata {
  const picture = covers[slug];
  if (!picture) throw new Error(`No cover image found for product slug: ${slug}`);
  return picture;
}
```

- [ ] **Step 3: Verify it resolves all 70 covers in dev**

Temporarily add to the top of `src/main.tsx` (removed in the next step):

```ts
import('./data/covers').then(m => {
  // @ts-expect-error debug-only access to the module-private map shape
  console.log('cover slugs resolved:', Object.keys((m as any)));
});
```

Run: `npm run dev` (this still works pre-Task-10/11 since `vite dev` is unaffected until package.json's `dev` script changes take effect — run `npx vite` directly if `npm run dev` already points at `vite-react-ssg dev` from Task 3 Step 4)

Open the served URL in a browser, check the terminal/devtools console.

- [ ] **Step 4: Remove the temporary debug import from `src/main.tsx`**

- [ ] **Step 5: Commit**

```bash
git add src/data/covers.ts vite.config.ts package.json package-lock.json
git commit -m "feat: add responsive cover-image pipeline via vite-imagetools"
```

---

### Task 5: Rewrite NotebookCard to use static data

**Files:**
- Modify: `src/components/notebook/NotebookCard.tsx` (full rewrite, 105 lines)

**Interfaces:**
- Consumes: `Product` type (Task 2), `getCoverImage` (Task 4)
- Produces: `NotebookCard({ notebook, index, variant }: { notebook: Product; index?: number; variant?: 'default' | 'compact' })` — same prop name (`notebook`) and shape as before except the type is now `Product`, so Task 6/7 call sites don't need prop-name changes, only the import of `Notebook` → `Product`.

- [ ] **Step 1: Replace the file**

```tsx
// src/components/notebook/NotebookCard.tsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Product } from '../../data/catalog';
import { getCoverImage } from '../../data/covers';

interface NotebookCardProps {
    notebook: Product;
    index?: number;
    variant?: 'default' | 'compact';
}

/**
 * Premium notebook card showing preview of variants.
 * Displays first variant's front cover by default.
 */
export function NotebookCard({ notebook, index = 0, variant = 'default' }: NotebookCardProps) {
    const isCompact = variant === 'compact';
    const cover = getCoverImage(notebook.slug);

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group h-full ${isCompact ? 'w-24 xs:w-28 sm:w-32' : ''}`}
        >
            <Link
                to={`/notebooks/${notebook.slug}`}
                className={`block bg-white rounded-lg overflow-hidden border border-warm-gray-dark/20 shadow-subtle hover:shadow-heavy transition-all duration-300 transform group-hover:-translate-y-1 h-full flex flex-col ${isCompact ? 'p-1' : ''}`}
            >
                {/* Cover image container */}
                <div className={`relative overflow-hidden bg-warm-gray/30 rounded-md ${isCompact ? 'aspect-[3/4]' : 'aspect-[4/5]'}`}>
                    <picture>
                        {Object.entries(cover.sources).map(([format, srcset]) => (
                            <source key={format} srcSet={srcset} type={format} />
                        ))}
                        <img
                            src={cover.img.src}
                            width={cover.img.w}
                            height={cover.img.h}
                            alt={notebook.name}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </picture>
                </div>

                {/* Info */}
                <div className={`${isCompact ? 'p-1.5' : 'p-4'} flex flex-col flex-grow`}>
                    <div className={`${isCompact ? 'mb-1' : 'mb-3'} flex-grow`}>
                        <h4 className={`${isCompact ? 'text-[10px] leading-tight' : 'text-base mb-3'} font-bold text-charcoal line-clamp-2 group-hover:text-brand-deep transition-colors`}>
                            {notebook.name}
                        </h4>

                        {!isCompact && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {notebook.sizes.slice(0, 4).map(sizeSlug => (
                                    <span key={sizeSlug} className="text-[9px] text-md tracking-tight font-semibold bg-ivory px-2 py-1 rounded-md text-graphite border border-warm-gray-dark/30 shadow-sm">
                                        {sizeSlug}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {!isCompact && (
                        <div className="pt-3 border-t-2 border-warm-gray flex justify-between items-center text-xs font-bold text-charcoal mt-auto">
                            <span>View Details</span>
                            <div className="w-6 h-6 rounded-full bg-charcoal text-white flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300 scale-90">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>
            </Link>
        </motion.article>
    );
}

export default NotebookCard;
```

Note: the `sizeSlug` badges (e.g. `book-size`) are placeholder labels — Task 6 has the real `sizes` lookup table to render human names instead; this task only needs the component to compile and render against the new `Product` type. If Task 6 hasn't landed yet, this is an acceptable intermediate state (badges show slugs, not display names) since Task 6 immediately follows and fixes it — do not skip Task 6.

Also removed: the `?t=${Date.now()}` cache-busting query param (was working around Cloudinary/browser caching of frequently-replaced images — no longer applicable to content-hashed static build assets, and keeping it would defeat the immutable caching Task 4's pipeline provides) and the `state={{ notebookId: notebook.id }}` router state (ProductDetail no longer needs it — Task 7 looks up the product by slug directly from the static catalog).

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: errors only in `Products.tsx` / `ProductDetail.tsx` (not yet updated) — confirms `NotebookCard.tsx` itself is clean. If `tsc` errors originate inside `NotebookCard.tsx`, fix before proceeding.

- [ ] **Step 3: Commit**

```bash
git add src/components/notebook/NotebookCard.tsx
git commit -m "refactor: NotebookCard reads static Product data, no react-query"
```

---

### Task 6: Rewrite the Products page

**Files:**
- Modify: `src/pages/Products.tsx` (full rewrite, 495 lines)

**Interfaces:**
- Consumes: `products`, `brands`, `types`, `sizes` from `src/data/catalog.ts` (Task 2), `NotebookCard` (Task 5)
- Produces: same default export `Products()` component, same route (`/products`), same URL query param contract (`?brand=`, `?notebook_type=`, `?size=` — now holding slugs directly rather than being translated to/from numeric ids)

- [ ] **Step 1: Replace the file**

```tsx
// src/pages/Products.tsx
import { useState, useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products, brands, types, sizes as allSizeSpecs } from '../data/catalog';
import { EmptyState } from '../components/ui/EmptyState';
import { NotebookCard } from '../components/notebook/NotebookCard';
import pathsalaLogo from '../assets/images/logos/pathsala.png';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png';
import ruffLogo from '../assets/images/logos/ruff_copy.png';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png';

/**
 * Unified Products page - Consolidated browsing experience for notebooks.
 * Allows filtering by Brand, Type, and Size.
 */
export function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const brandParam = searchParams.get('brand');
    const typeParam = searchParams.get('notebook_type');
    const sizeParam = searchParams.get('size');

    const [selectedBrandSlug, setSelectedBrandSlug] = useState<string | null>(null);
    const [selectedTypeSlug, setSelectedTypeSlug] = useState<string | null>(null);
    const [selectedSizeSlug, setSelectedSizeSlug] = useState<string | null>(null);

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
            setTimeout(checkScroll, 350);
        }
    };

    // Synchronize selection state with URL parameters
    useEffect(() => {
        const urlBrand = brandParam ? brands.find(b => b.slug === brandParam) : null;
        if (urlBrand) {
            setSelectedBrandSlug(urlBrand.slug);
        } else if (brands.length > 0) {
            const firstBrand = brands[0];
            setSelectedBrandSlug(firstBrand.slug);
            setSearchParams(prev => {
                prev.set('brand', firstBrand.slug);
                return prev;
            }, { replace: true });
        }

        if (typeParam && types.some(t => t.slug === typeParam)) {
            setSelectedTypeSlug(typeParam);
        }
        if (sizeParam && allSizeSpecs.some(s => s.slug === sizeParam)) {
            setSelectedSizeSlug(sizeParam);
        }
    }, [brandParam, typeParam, sizeParam, setSearchParams]);

    const filteredResults = useMemo(() => {
        return products.filter(p => {
            const matchesBrand = !selectedBrandSlug || p.brand === selectedBrandSlug;
            const matchesType = !selectedTypeSlug || p.type === selectedTypeSlug;
            const matchesSize = !selectedSizeSlug || p.sizes.includes(selectedSizeSlug);
            return matchesBrand && matchesType && matchesSize;
        });
    }, [selectedBrandSlug, selectedTypeSlug, selectedSizeSlug]);

    const availableTypes = useMemo(() => {
        if (!selectedBrandSlug) return types;
        const slugsInBrand = new Set(products.filter(p => p.brand === selectedBrandSlug).map(p => p.type));
        return types.filter(t => slugsInBrand.has(t.slug));
    }, [selectedBrandSlug]);

    const availableSizes = useMemo(() => {
        const slugsInScope = new Set(
            products
                .filter(p => (!selectedBrandSlug || p.brand === selectedBrandSlug) && (!selectedTypeSlug || p.type === selectedTypeSlug))
                .flatMap(p => p.sizes)
        );
        return allSizeSpecs.filter(s => slugsInScope.has(s.slug));
    }, [selectedBrandSlug, selectedTypeSlug]);

    useEffect(() => {
        if (availableTypes.length > 0) {
            if (!availableTypes.some(t => t.slug === selectedTypeSlug)) {
                setSelectedTypeSlug(availableTypes[0].slug);
            }
        } else {
            setSelectedTypeSlug(null);
        }
    }, [availableTypes, selectedTypeSlug]);

    useEffect(() => {
        if (availableSizes.length > 0) {
            if (!availableSizes.some(s => s.slug === selectedSizeSlug)) {
                setSelectedSizeSlug(availableSizes[0].slug);
            }
        } else {
            setSelectedSizeSlug(null);
        }
    }, [availableSizes, selectedSizeSlug]);

    const selectedBrand = brands.find(b => b.slug === selectedBrandSlug);

    return (
        <div className="min-h-screen bg-ivory pb-24">
            <section className="bg-white border-b border-warm-gray py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center md:text-left">
                    <nav className="text-sm text-graphite mb-4" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">Products</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-charcoal">Our Product Lines</h1>
                </div>
            </section>

            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                    <div className="flex flex-col gap-10">
                        <div className="relative group">
                            <AnimatePresence>
                                {showLeftArrow && (
                                    <motion.button
                                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                                        onClick={() => scroll('left')}
                                        className="absolute left-0 top-1/2 -translate-y-[calc(50%+12px)] z-30 bg-white border border-warm-gray rounded-full p-2.5 shadow-lg hover:bg-charcoal hover:text-white transition-all scale-90 md:scale-100"
                                        aria-label="Scroll left"
                                    >
                                        <ChevronLeft size={20} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                            <AnimatePresence>
                                {showRightArrow && (
                                    <motion.button
                                        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                                        onClick={() => scroll('right')}
                                        className="absolute right-0 top-1/2 -translate-y-[calc(50%+12px)] z-30 bg-white border border-warm-gray rounded-full p-2.5 shadow-lg hover:bg-charcoal hover:text-white transition-all scale-90 md:scale-100"
                                        aria-label="Scroll right"
                                    >
                                        <ChevronRight size={20} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                            <div className="absolute left-0 top-0 bottom-8 w-16 bg-gradient-to-r from-ivory to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute right-0 top-0 bottom-8 w-16 bg-gradient-to-l from-ivory to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div
                                ref={scrollContainerRef}
                                onScroll={checkScroll}
                                data-scroll-container
                                className="flex items-center md:justify-center gap-4 overflow-x-auto pb-6 px-4 sm:px-6 md:px-16 scroll-smooth no-scrollbar"
                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
                            >
                                {brands.map((brand) => (
                                    <button
                                        key={brand.slug}
                                        onClick={() => setSearchParams({ brand: brand.slug }, { replace: true })}
                                        className={`w-40 md:w-48 py-2.5 rounded-sm font-bold transition-all whitespace-nowrap shadow-sm border flex-shrink-0 flex items-center justify-center ${selectedBrandSlug === brand.slug
                                            ? 'bg-charcoal text-white border-charcoal scale-105 z-20'
                                            : 'bg-white text-charcoal border-warm-gray hover:border-charcoal/30'
                                            }`}
                                    >
                                        {brand.name}
                                    </button>
                                ))}
                                <div className="w-4 flex-shrink-0" />
                            </div>
                        </div>

                        {selectedBrand && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                key={selectedBrand.name}
                                className="text-center"
                            >
                                <h2 className="w-40 mx-auto">
                                    <img src={logoMap.get(selectedBrand.slug)} alt={selectedBrand.name} />
                                </h2>
                            </motion.div>
                        )}

                        <div className="bg-white/50 backdrop-blur-sm rounded-[1.5rem] md:rounded-[2.5rem] p-4 sm:p-6 md:p-10 border border-white/20 shadow-medium max-w-5xl mx-auto w-full">
                            <div className="space-y-6 md:space-y-10">
                                {(!selectedBrandSlug || availableTypes.length > 0) && (
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                                        <label className="text-base md:text-lg font-bold text-charcoal min-w-[180px]">Select Type:</label>
                                        <div className="md:hidden relative">
                                            <select
                                                value={selectedTypeSlug || ''}
                                                onChange={(e) => {
                                                    setSelectedTypeSlug(e.target.value || null);
                                                    setSelectedSizeSlug(null);
                                                }}
                                                className="w-full bg-white border-2 border-warm-gray-dark/50 rounded-xl px-4 py-3 text-sm font-medium text-charcoal outline-none focus:border-charcoal transition-all appearance-none pr-10"
                                            >
                                                {availableTypes.map((type) => (
                                                    <option key={type.slug} value={type.slug}>{type.name}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50">
                                                <ChevronDown size={18} />
                                            </div>
                                        </div>
                                        <div className="hidden md:flex flex-wrap gap-4">
                                            {availableTypes.map((type) => (
                                                <button
                                                    key={type.slug}
                                                    onClick={() => {
                                                        setSelectedTypeSlug(type.slug);
                                                        setSelectedSizeSlug(null);
                                                    }}
                                                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all border-2 ${selectedTypeSlug === type.slug
                                                        ? 'bg-charcoal text-white border-charcoal shadow-sm'
                                                        : 'bg-white text-charcoal/80 border-warm-gray-dark hover:border-charcoal/30 hover:bg-warm-gray/10'
                                                        }`}
                                                >
                                                    {type.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {availableSizes.length > 0 && (
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                                        <label className="text-base md:text-lg font-bold text-charcoal min-w-[180px]">Select Size:</label>
                                        <div className="md:hidden relative">
                                            <select
                                                value={selectedSizeSlug || ''}
                                                onChange={(e) => setSelectedSizeSlug(e.target.value || null)}
                                                className="w-full bg-white border-2 border-warm-gray-dark/50 rounded-xl px-4 py-3 text-sm font-medium text-charcoal outline-none focus:border-charcoal transition-all appearance-none pr-10"
                                            >
                                                {availableSizes.map((size) => (
                                                    <option key={size.slug} value={size.slug}>{size.name} ({size.width}x{size.height} {size.unit})</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50">
                                                <ChevronDown size={18} />
                                            </div>
                                        </div>
                                        <div className="hidden md:flex flex-wrap gap-4">
                                            {availableSizes.map((size) => (
                                                <button
                                                    key={size.slug}
                                                    onClick={() => setSelectedSizeSlug(size.slug)}
                                                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all border-2 ${selectedSizeSlug === size.slug
                                                        ? 'bg-charcoal text-white border-charcoal shadow-sm'
                                                        : 'bg-white text-charcoal/80 border-warm-gray-dark hover:border-charcoal/30 hover:bg-warm-gray/10'
                                                        }`}
                                                >
                                                    {size.name} <span className="text-[10px] opacity-60 ml-1 font-normal">({size.width}x{size.height} {size.unit})</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <AnimatePresence mode="popLayout">
                            {filteredResults.length > 0 ? (
                                <>
                                    <motion.div
                                        layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                        className="hidden lg:grid grid-cols-3 xl:grid-cols-5 gap-5"
                                    >
                                        {filteredResults.map((product) => (
                                            <NotebookCard key={product.id} notebook={product} />
                                        ))}
                                    </motion.div>

                                    <div className="lg:hidden -mx-8 px-8 flex flex-col gap-4 overflow-hidden">
                                        <div className="flex justify-between items-center mb-2 px-2">
                                            <span className="text-xs font-bold text-graphite uppercase tracking-widest">
                                                {filteredResults.length} Items
                                            </span>
                                            <div className="flex items-center gap-1.5 text-[10px] text-graphite animate-pulse">
                                                <span>Scroll horizontally</span>
                                                <ChevronRight size={12} />
                                            </div>
                                        </div>
                                        <motion.div
                                            layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                            className="flex gap-3 overflow-x-auto pb-6 snap-x no-scrollbar"
                                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
                                        >
                                            {filteredResults.map((product) => (
                                                <div key={product.id} className="snap-start flex-shrink-0">
                                                    <NotebookCard notebook={product} variant="compact" />
                                                </div>
                                            ))}
                                            <div className="w-8 flex-shrink-0" />
                                        </motion.div>
                                    </div>
                                </>
                            ) : (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
                                    <EmptyState
                                        title="No results found"
                                        description="Try adjusting your filters to find what you're looking for."
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </div>
    );
}

const logoMap = new Map<string, string>([
    ['pathsala', pathsalaLogo],
    ['puspanjali', puspanjaliPlusLogo],
    ['campus-ruff', ruffLogo],
    ['bullet-plus', bulletPlusLogo],
]);

export default Products;
```

Note: `LoadingSpinner` import and all `isLoading`/`hasError` branches are gone entirely — `products`/`brands`/`types` are synchronous imports, there is nothing to load and nothing that can fail at render time (a broken catalog fails the build in Task 3, not the page).

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors from `Products.tsx`.

- [ ] **Step 3: Manual verification in browser**

Run: `npx vite` (plain vite dev server, pre-Task-10 routing still works since `App.tsx` hasn't changed yet)
Open `/products` in a browser. Verify: brand buttons switch the grid, type/size selectors narrow results, no console errors, no network requests to any API.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Products.tsx
git commit -m "refactor: Products page reads static catalog, no react-query"
```

---

### Task 7: Rewrite the ProductDetail page

**Files:**
- Modify: `src/pages/ProductDetail.tsx` (full rewrite, 421 lines)

**Interfaces:**
- Consumes: `getProductBySlug`, `brands`, `sizes`, `rulings` from `src/data/catalog.ts` (Task 2), `getCoverImage` from `src/data/covers.ts` (Task 4)
- Produces: same default export, same route

- [ ] **Step 1: Replace the file**

```tsx
// src/pages/ProductDetail.tsx
import { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getProductBySlug, brands, sizes as allSizeSpecs, rulings as allRulingSpecs, type SizeSpec } from '../data/catalog';
import { getCoverImage } from '../data/covers';
import { EmptyState } from '../components/ui/EmptyState';

import twoLinedImg from '../assets/images/rulings/2-Lined.png';
import fourLinedImg from '../assets/images/rulings/4-Lined.png';
import graphImg from '../assets/images/rulings/Graph.png';
import gridImg from '../assets/images/rulings/Grid.png';
import spiralImg from '../assets/images/rulings/Spiral.png';
import blankImg from '../assets/images/rulings/blank.avif';

function SizeBadgeWithPopover({ size }: { size: SizeSpec }) {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <span className="text-sm font-bold text-charcoal bg-ivory px-3 py-1 rounded-lg border border-warm-gray-dark/20 shadow-sm cursor-help block">
                {size.name}
            </span>
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-charcoal text-ivory text-xs font-bold rounded-none shadow-heavy z-50 whitespace-nowrap"
                    >
                        <div className="flex flex-col items-center gap-0.5">
                            <span className="text-[10px] text-ivory/60 tracking-widest">Dimensions (Width x Height)</span>
                            <span>{size.width} × {size.height} {size.unit}</span>
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-charcoal" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const rulingImages: Record<string, string> = {
    '2-lined': twoLinedImg,
    '4-lined': fourLinedImg,
    'graph': graphImg,
    'spiral': spiralImg,
    'grid': gridImg,
    'plain': blankImg,
};

export function ProductDetail() {
    const { notebookSlug } = useParams<{ notebookSlug: string }>();
    const navigate = useNavigate();
    const rulingsSectionRef = useRef<HTMLElement>(null);
    const [selectedRuling, setSelectedRuling] = useState<{ name: string; image: string } | null>(null);

    const product = notebookSlug ? getProductBySlug(notebookSlug) : undefined;

    if (!product) {
        return (
            <div className="py-24">
                <div className="max-w-7xl mx-auto px-8 lg:px-12">
                    <EmptyState
                        title="Product not found"
                        description="The requested product could not be found."
                        action={{ label: 'Back to Products', onClick: () => navigate('/products') }}
                    />
                </div>
            </div>
        );
    }

    const brand = brands.find(b => b.slug === product.brand);
    const productSizes = allSizeSpecs.filter(s => product.sizes.includes(s.slug));
    const productRulings = allRulingSpecs.filter(r => product.rulings.includes(r.slug));
    const cover = getCoverImage(product.slug);

    const scrollToRulings = () => {
        rulingsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="min-h-screen bg-ivory">
            <section className="py-8 bg-white border-b border-warm-gray">
                <div className="max-w-7xl mx-auto px-8 lg:px-12">
                    <nav className="text-sm text-graphite" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <Link to="/products" className="hover:text-charcoal transition-colors">Products</Link>
                        <span className="mx-3">{'>'}</span>
                        <Link to={`/products?brand=${product.brand}`} className="hover:text-charcoal transition-colors">
                            {brand?.name}
                        </Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">{product.name}</span>
                    </nav>
                </div>
            </section>

            <section className="py-8 md:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 lg:gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
                            className="flex items-start justify-center lg:sticky lg:top-8"
                        >
                            <div className="relative w-full max-w-xs lg:max-w-sm">
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                                    <picture>
                                        {Object.entries(cover.sources).map(([format, srcset]) => (
                                            <source key={format} srcSet={srcset} type={format} />
                                        ))}
                                        <img
                                            src={cover.img.src}
                                            width={cover.img.w}
                                            height={cover.img.h}
                                            alt={`${product.name} cover`}
                                            className="w-full h-full object-contain"
                                        />
                                    </picture>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                            <div className="mb-6">
                                <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
                                    {brand?.name}
                                </span>
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal leading-tight whitespace-nowrap overflow-hidden text-ellipsis">{product.name}</h1>
                            </div>

                            <div className="mb-6">
                                <h2 className="text-xs font-bold mb-4 uppercase tracking-widest text-amber-600">Technical Specifications</h2>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px] pt-0.5">Sizes</span>
                                        <span className="text-sm text-charcoal/40 pt-0.5">:</span>
                                        <div className="flex flex-wrap gap-2">
                                            {productSizes.length > 0 ? productSizes.map(size => (
                                                <SizeBadgeWithPopover key={size.slug} size={size} />
                                            )) : <span className="text-sm text-graphite italic">N/A</span>}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px]">Rulings</span>
                                        <span className="text-sm text-charcoal/40">:</span>
                                        <span className="text-base font-bold text-charcoal">
                                            {productRulings.length > 0 ? productRulings.map(r => r.name).join(', ') : 'N/A'}
                                        </span>
                                        <button
                                            onClick={scrollToRulings}
                                            className="relative ml-1 w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold hover:bg-amber-200 transition-colors cursor-pointer flex-shrink-0"
                                            title="View ruling samples" aria-label="View ruling samples"
                                        >
                                            <span className="relative z-10">i</span>
                                            <span className="absolute inset-0 rounded-full bg-red-800/50 animate-[ripple_2s_ease-out_infinite]" />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px]">Paper</span>
                                        <span className="text-sm text-charcoal/40">:</span>
                                        <span className="text-base font-bold text-charcoal">{brand?.paper} Paper</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px]">Price</span>
                                        <span className="text-sm text-charcoal/40">:</span>
                                        <span className="text-base font-bold text-amber-700">MRP Rs. {product.mrp}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 mt-35">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-3 bg-charcoal text-white py-3.5 rounded-xl font-bold hover:bg-charcoal-light transition-all shadow-medium"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Inquire About This Product
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {product.description && (
                        <p className="text-base text-slate-text leading-relaxed mt-8 w-full text-justify">
                            {product.description}
                        </p>
                    )}
                </div>
            </section>

            {productRulings.length > 0 && (
                <section ref={rulingsSectionRef} id="rulings-section" className="py-8 md:py-10 overflow-hidden scroll-mt-4">
                    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="text-center mb-8"
                        >
                            <h2 className="text-2xl font-bold text-charcoal mb-2">Notebook Rulings</h2>
                            <p className="text-amber-500 text-base max-w-2xl mx-auto">
                                Available ruling styles for {product.name}
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                            {productRulings.map((ruling, idx) => {
                                const rulingImage = rulingImages[ruling.slug];
                                return (
                                    <motion.div
                                        key={ruling.slug}
                                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                                        className="group bg-white rounded-2xl p-3 overflow-hidden border border-warm-gray-dark/10 hover:shadow-heavy transition-all duration-500"
                                    >
                                        <div
                                            className="aspect-square w-full overflow-hidden bg-ivory/30 rounded-xl cursor-pointer"
                                            onClick={() => setSelectedRuling({ name: ruling.name, image: rulingImage })}
                                        >
                                            <img
                                                src={rulingImage}
                                                alt={`${ruling.name} ruling`}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                        </div>
                                        <div className="py-3 text-center">
                                            <h3 className="text-sm font-bold text-charcoal">{ruling.name}</h3>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            <AnimatePresence>
                {selectedRuling && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/90 backdrop-blur-sm"
                        onClick={() => setSelectedRuling(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedRuling(null)}
                                className="absolute top-4 right-4 p-2 bg-charcoal/10 hover:bg-charcoal/20 rounded-full transition-colors z-10"
                            >
                                <svg className="w-6 h-6 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <div className="aspect-square w-full bg-white">
                                <img src={selectedRuling.image} alt={selectedRuling.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="p-6 bg-white border-t border-warm-gray flex justify-between items-center">
                                <h3 className="text-xl font-bold text-charcoal">{selectedRuling.name}</h3>
                                <div className="text-graphite text-sm font-medium">Full Resolution View</div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default ProductDetail;
```

Note: `isLoading`/`isError` states, the `useQuery` call, and `getVariantTable` (which built a size→ruling→{price,gsm} map that was computed but never actually rendered as a table — only used to derive `derivedSizes`) are all gone. `product.sizes`/`product.rulings` are read directly. `notebook not found` is now a synchronous check instead of an async error state.

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors from `ProductDetail.tsx`.

- [ ] **Step 3: Manual verification in browser**

Run: `npx vite`
Open a product URL directly, e.g. `/notebooks/500-no-pathsala-copy-pathsala`. Verify: cover image renders, sizes/rulings/paper/price show real values, clicking the ruling info icon scrolls to the rulings section, clicking a ruling thumbnail opens the modal.

- [ ] **Step 4: Commit**

```bash
git add src/pages/ProductDetail.tsx
git commit -m "refactor: ProductDetail page reads static catalog, drops dead variant-table code"
```

---

### Task 8: Rewrite Landing page's featured-brands carousel

**Files:**
- Modify: `src/pages/Landing.tsx:1-94` (imports and the data-fetching block only — the rest of the 625-line file, all the JSX below, is untouched)

**Interfaces:**
- Consumes: `products`, `brands` from `src/data/catalog.ts` (Task 2), `getCoverImage` from `src/data/covers.ts` (Task 4)
- Produces: same `sliderItems: { id: number; url: string; title: string; alt: string; onClick: () => void }[]` shape the existing `<Carousel>` render below already consumes — no changes needed downstream of line 94

This page was missed in the original design pass — it independently fetches notebooks via `NotebookService` to build a "one product per brand" homepage carousel, and would break the moment Task 9 deletes `notebooks.service.ts` if left unhandled.

- [ ] **Step 1: Replace the imports and data logic**

Replace lines 1–94 of `src/pages/Landing.tsx`:

```tsx
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import Carousel from '../components/ui/Carousel';
import CountUp from '../components/CountUp';
import { products, brands } from '../data/catalog';
import { getCoverImage } from '../data/covers';
import UnifiedFeaturesSection from '../components/layout/UnifiedFeaturesSection';
import { About } from './About';
import pathsalaLogo from '../assets/images/logos/pathsala.png';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png';
import ruffLogo from '../assets/images/logos/ruff_copy.png';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png';

// Facility images for the slideshow
import facility1 from '../assets/images/photos/factory-1.webp';
import facility2 from '../assets/images/photos/factory-2.webp';
import facility3 from '../assets/images/photos/factory-3.webp';
import facility4 from '../assets/images/photos/factory-4.webp';
import facility5 from '../assets/images/photos/factory-5.webp';
import facilityFront from '../assets/images/photos/front.webp';
import warehouse1 from '../assets/images/photos/warehouse-1.webp';
import warehouse2 from '../assets/images/photos/warehouse-2.webp';
import warehouse3 from '../assets/images/photos/warehouse-3.webp';

const facilityImages = [
    { src: facilityFront, label: 'Our Facility' },
    { src: facility1, label: 'Production Line' },
    { src: facility2, label: 'Manufacturing Unit' },
    { src: facility3, label: 'Quality Control' },
    { src: facility4, label: 'Printing Section' },
    { src: facility5, label: 'Finishing Area' },
    { src: warehouse1, label: 'Warehouse' },
    { src: warehouse2, label: 'Storage Facility' },
    { src: warehouse3, label: 'Distribution Center' },
];

/**
 * Modern landing page with animated hero and feature sections.
 */
export function Landing() {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const t1 = setInterval(() => setCurrentSlide((p) => (p + 1) % facilityImages.length), 4000);
        return () => { clearInterval(t1); };
    }, []);

    // One representative product per brand, in brand display_order —
    // same "first match wins" behavior as the original Map-based logic,
    // since `products` preserves the original DB query order (brand, then name).
    const featuredByBrand = brands
        .map(brand => products.find(p => p.brand === brand.slug))
        .filter((p): p is NonNullable<typeof p> => p !== undefined);

    const sliderItems = featuredByBrand.map(product => ({
        id: product.id,
        url: getCoverImage(product.slug).img.src,
        title: product.name,
        alt: product.name,
        onClick: () => {
            const params = new URLSearchParams();
            params.append('brand', product.brand);
            params.append('notebook_type', product.type);
            if (product.sizes.length > 0) {
                params.append('size', product.sizes[0]);
            }
            navigate(`/products?${params.toString()}`);
        }
    }));
```

The rest of the file (everything from the `return (` onward) is unchanged — `sliderItems` keeps the exact shape (`id`, `url`, `title`, `alt`, `onClick`) the existing `<Carousel>` usage further down already expects.

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors from `Landing.tsx`.

- [ ] **Step 3: Manual verification in browser**

Run: `npx vite`
Open `/`. Verify: the brand carousel shows 4 cards (one per brand), each with a real cover image, and clicking one navigates to `/products` pre-filtered to that brand.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Landing.tsx
git commit -m "refactor: Landing page's brand carousel reads static catalog"
```

---

### Task 9: Delete dead code

**Files:**
- Delete: `src/services/notebooks.service.ts`, `src/data/mockData.ts`, `src/pages/Sizes.tsx`, `src/pages/Brands.tsx`, `src/components/size/SizeSelector.tsx`, `src/components/notebook/NotebookList.tsx`, `src/components/brand/BrandGrid.tsx`, `src/components/brand/BrandCard.tsx`, `src/components/notebook/VariantCard.tsx`, `src/types/index.ts`
- Modify: `src/App.tsx` (remove `Sizes` import and its route — full route rewrite happens in Task 10, this task only needs the reference gone before deleting the file), `src/main.tsx` (remove `QueryClientProvider`), `package.json` (remove `@tanstack/react-query`)

**Interfaces:**
- Consumes: nothing (verification only)
- Produces: a codebase with zero references to the deleted files, confirmed by grep before deletion

`Brands.tsx`, `BrandGrid.tsx`, `BrandCard.tsx`, and `VariantCard.tsx` are pre-existing dead code, not something this migration creates — `Brands.tsx` isn't imported by `App.tsx` today (the live `/brands` route is already just an inline redirect), and `BrandGrid`/`BrandCard` have no importers besides `Brands.tsx`. `VariantCard.tsx` has no importers at all. `src/types/index.ts` (the old DRF-shaped `Brand`/`Notebook`/`NotebookVariant`/etc. interfaces) loses its last importer once Tasks 5, 7, and 8 land — every file that imported from it is either rewritten to use `src/data/catalog.ts`'s types instead, or deleted in this task. Confirmed by grep during plan self-review; Step 1 re-confirms at execution time in case the codebase has changed since.

- [ ] **Step 1: Confirm nothing else references the files being deleted**

```bash
grep -rn "notebooks.service\|mockData\|pages/Sizes\|pages/Brands\|SizeSelector\|NotebookList\|BrandGrid\|BrandCard\|VariantCard\|from ['\"].*types['\"]" src --include=*.tsx --include=*.ts
```

Expected: only the files' own definitions (`Products.tsx`/`ProductDetail.tsx`/`Landing.tsx` already stopped importing `notebooks.service` and `../types` in Tasks 6–8; `App.tsx` still imports `Sizes` until this task's Step 2; `Brands.tsx`/`BrandGrid.tsx`/`BrandCard.tsx`/`VariantCard.tsx` should show no references outside themselves; no remaining `from '../types'` / `from '../../types'` imports anywhere).

- [ ] **Step 2: Remove the `Sizes` route from `App.tsx`**

In `src/App.tsx`, remove the line `import { Sizes } from './pages/Sizes';` and the route `<Route path="/brands/:brandSlug/sizes" element={<Sizes />} />`.

- [ ] **Step 3: Delete the files**

```bash
git rm src/services/notebooks.service.ts src/data/mockData.ts src/pages/Sizes.tsx src/pages/Brands.tsx src/components/size/SizeSelector.tsx src/components/notebook/NotebookList.tsx src/components/brand/BrandGrid.tsx src/components/brand/BrandCard.tsx src/components/notebook/VariantCard.tsx src/types/index.ts
```

- [ ] **Step 4: Remove `@tanstack/react-query`**

```bash
npm uninstall @tanstack/react-query
```

Modify `src/main.tsx` — remove the `QueryClient`/`QueryClientProvider` import and wrapper (full replacement happens in Task 10; for now just strip react-query so the uninstall doesn't break the build):

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 5: Verify the build still compiles**

Run: `npx tsc --noEmit`
Expected: no errors anywhere in `src/`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: remove dead API-era code (notebooks.service, mockData, Sizes page, react-query)"
```

---

### Task 10: Convert routing to `vite-react-ssg` and prerender every product page

**Files:**
- Modify: `src/App.tsx` (JSX `<Routes>` → `RouteRecord[]`)
- Modify: `src/main.tsx` (`ViteReactSSG` entry)
- Modify: `src/components/layout/Layout.tsx` (`children` prop → `<Outlet/>`, add `<ScrollToTop/>`)

**Interfaces:**
- Consumes: `products` from `src/data/catalog.ts` (Task 2, for `getStaticPaths`)
- Produces: `routes: RouteRecord[]` exported from `App.tsx`, consumed by `main.tsx`

- [ ] **Step 1: Install `vite-react-ssg`**

```bash
npm install --save-dev vite-react-ssg
```

- [ ] **Step 2: Convert `Layout` to a layout route**

```tsx
// src/components/layout/Layout.tsx
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { motion } from 'framer-motion';
import GridPattern from '@/components/ui/grid-pattern';
import { cn } from '@/lib/utils';
import StaggeredMenu from '../StaggeredMenu';
import { ScrollToTop } from './ScrollToTop';
import companyLogo from '../../assets/images/logos/company_logo.png';

export function Layout() {
    return (
        <div className="min-h-screen bg-ivory relative overflow-hidden scroll-smooth">
            <ScrollToTop />
            <GridPattern
                width={30} height={30} x={-1} y={-1} strokeDasharray={"4 2"}
                className={cn("fixed inset-0 z-0 opacity-40")}
            />
            <div className="lg:hidden">
                <StaggeredMenu
                    isFixed={true} position="right" displayLogo={false}
                    menuButtonColor="#011627" openMenuButtonColor="#011627" accentColor="#e71d36"
                    colors={['#fdfffc', '#011627', '#e71d36']}
                    items={[
                        { label: 'Home', link: '/', ariaLabel: 'Go to home' },
                        { label: 'Products', link: '/products', ariaLabel: 'Go to products' },
                        { label: 'About', link: '/#about', ariaLabel: 'Go to about' },
                        { label: 'Contact', link: '/contact', ariaLabel: 'Go to contact' }
                    ]}
                    displaySocials={true}
                    socialItems={[{ label: 'Facebook', link: '#' }, { label: 'Instagram', link: '#' }]}
                />
            </div>
            <Header />
            <div className="h-24" />
            <main className="max-w-7xl mx-auto px-8 lg:px-12 flex-1">
                <Outlet />
            </main>
            <footer className="mt-10 bg-charcoal text-white">
                {/* unchanged — keep the existing footer JSX exactly as-is, only the
                    top-level function signature and the {children} → <Outlet/> swap change */}
            </footer>
        </div>
    );
}

export default Layout;
```

(The `<footer>` block's internals are copied verbatim from the current file — only the function signature, the `import type { ReactNode }` removal, the `{children}` → `<Outlet />` swap, and the new `ScrollToTop`/`Outlet` imports change.)

- [ ] **Step 3: Rewrite `App.tsx` as a route array**

```tsx
// src/App.tsx
import type { RouteRecord } from 'vite-react-ssg';
import { Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Landing } from './pages/Landing';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { products } from './data/catalog';

export const routes: RouteRecord[] = [
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Landing /> },
            { path: 'products', element: <Products /> },
            { path: 'brands', element: <Navigate to="/products" replace /> },
            {
                path: 'notebooks/:notebookSlug',
                element: <ProductDetail />,
                getStaticPaths: () => products.map(p => `notebooks/${p.slug}`),
            },
            { path: 'about', element: <About /> },
            { path: 'contact', element: <Contact /> },
        ],
    },
];
```

- [ ] **Step 4: Rewrite `main.tsx` as the SSG entry**

```tsx
// src/main.tsx
import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App';
import './index.css';

export const createRoot = ViteReactSSG({ routes });
```

- [ ] **Step 5: Verify dev server still serves all routes**

Run: `npx vite-react-ssg dev`
Open `/`, `/products`, `/notebooks/<any-product-slug>`, `/about`, `/contact`, `/brands` (should redirect to `/products`). Verify each renders without console errors.

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/main.tsx src/components/layout/Layout.tsx package.json package-lock.json
git commit -m "feat: convert routing to vite-react-ssg RouteRecord[] with getStaticPaths"
```

---

### Task 11: Finalize build scripts and verify a full production build

**Files:**
- Modify: `package.json` (final `dev`/`build` scripts)

**Interfaces:**
- Consumes: everything from Tasks 1–10
- Produces: a working `dist/` with static HTML for all 75 routes (`/`, `/products`, `/about`, `/contact`, `/brands`, 70× `/notebooks/:slug`)

- [ ] **Step 1: Set the final scripts**

```json
{
  "scripts": {
    "dev": "vite-react-ssg dev",
    "validate:catalog": "tsx scripts/validate-catalog.ts",
    "build": "npm run validate:catalog && tsc -b && vite-react-ssg build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

- [ ] **Step 2: Run a full production build**

Run: `npm run build`
Expected: `Catalog OK: 70 products...` printed first, then a normal Vite build, then `vite-react-ssg` prerender output listing every route.

- [ ] **Step 3: Verify the output is real static HTML**

```bash
ls dist/notebooks | wc -l   # expect 70 .html files (or 70 subdirectories, depending on dirStyle)
grep -l "500 No. Pathsala Copy" dist/notebooks/500-no-pathsala-copy-pathsala.html
```

Expected: the product name is present directly in the built HTML file — confirms real content is prerendered, not an empty `<div id="root">` waiting for JS.

- [ ] **Step 4: Serve and manually verify in a browser**

Run: `npm run preview`
Open the served URL, click through `/`, `/products` (filter by brand/type/size), a product detail page, `/about`, `/contact`. Open browser devtools → Network tab, confirm zero requests to any `*.onrender.com`, `cloudinary.com`, or other API origin.

- [ ] **Step 5: Commit**

```bash
git add package.json
git commit -m "chore: finalize build scripts for vite-react-ssg + catalog validation"
```

---

## Self-Review Notes

**Spec coverage:** §3 (architecture) → Tasks 1–11 collectively. §4 (data model) → Tasks 2–3. §5 (image sourcing/pipeline) → Tasks 1, 4 (font/existing-image asset diet from §5's second half is intentionally out of scope for this plan — see below). §6 (authoring workflow) → Task 2. §7 (routing) → Tasks 9–10. §8 (build-time validation) → Task 3. §9 (testing/verification) → every task's manual-verification step, consistent with the spec's explicit choice not to add a test framework.

**Caught during self-review:** the original task list missed `src/pages/Landing.tsx`, which independently calls `NotebookService` for its homepage brand carousel — it would have broken silently once Task 9 deleted `notebooks.service.ts`. Added as Task 8. While tracing its imports, also found `src/pages/Brands.tsx`, `BrandGrid.tsx`, `BrandCard.tsx`, and `VariantCard.tsx` are pre-existing dead code (unreferenced by the live app already), and that `src/types/index.ts` loses every importer once Tasks 5/7/8/9 land — all folded into Task 9's cleanup.

**Deliberately out of scope for this plan:** the design spec's asset-diet paragraph (font subsetting, optimizing the ~29 non-catalog images in `src/assets/images`) touches an entirely different, independent set of files with no dependency on the catalog/backend-removal work. Per the writing-plans scope check, this belongs in its own plan rather than inflating this one — I'll write it separately.
