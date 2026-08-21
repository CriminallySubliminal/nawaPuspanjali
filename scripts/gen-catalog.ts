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
