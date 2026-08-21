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
