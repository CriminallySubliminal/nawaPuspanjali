# Asset Diet Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cut `src/assets/fonts` (6.4 MB) and `src/assets/images` (9.9 MB) down to what the site actually uses and serves optimally — deleting confirmed-dead font files, subsetting the fonts that remain to WOFF2, and running every non-catalog image through the same `vite-imagetools` pipeline already proven for product covers.

**Architecture:** Fonts: delete anything with zero references anywhere in `src/**/*.tsx` or `src/index.css`, then subset the survivors with `subset-font` (harfbuzzjs/WASM) to WOFF2 — broad-Latin charset for the two body fonts, exact-literal-text for the two display fonts that only ever render one or two fixed strings. Images: replace each named `import x from '...png'` with an `import.meta`-processed `vite-imagetools` query import, sized to the component's actual rendered dimensions.

**Tech Stack:** `subset-font` (new devDependency), `vite-imagetools` (already installed and proven working from the prior migration — see `src/data/covers.ts`).

## Global Constraints

- Every deletion in this plan is backed by a grep across `src/**/*.tsx` and `src/index.css` showing zero references — confirmed during planning, re-confirm at execution time in case the codebase changed since.
- Google Fonts `Caveat` (`font-handwriting`, used once in `About.tsx`) and the `fonts.googleapis.com`/`fonts.gstatic.com` preconnects stay untouched — not a local-asset-weight problem, and this diet is about `src/assets/`, not third-party font CDNs.
- WOFF2-only output for subsetted fonts (no TTF fallback kept) — WOFF2 has near-universal modern browser support and HarfBuzz subsetting already trims to exactly what's needed, so a legacy-format fallback adds weight back for negligible real-world benefit.
- `documentSvg` (`About.tsx`) stays untouched — it's already a vector format; raster optimization doesn't apply.

---

## File Structure

```
nawaPuspanjali-frontend/
├── scripts/
│   └── subset-fonts.mjs          NEW — one-time: TTF → subsetted WOFF2
├── src/
│   ├── assets/fonts/              MODIFY — delete unused families/files, TTF → WOFF2 for the rest
│   ├── index.css                  MODIFY — @font-face rules point at .woff2; drop rules/theme vars for deleted families
│   ├── pages/
│   │   ├── About.tsx              MODIFY — image imports → imagetools
│   │   ├── Landing.tsx            MODIFY — logo + facility slideshow imports → imagetools
│   │   ├── Products.tsx           MODIFY — brand logo imports → imagetools
│   │   └── ProductDetail.tsx      MODIFY — ruling reference imports → imagetools
│   └── components/layout/
│       ├── Layout.tsx             MODIFY — company logo import → imagetools
│       └── Header.tsx             MODIFY — company logo import → imagetools
└── index.html                     MODIFY — drop unused Adobe TypeKit link, drop unreachable Inter Google Fonts link
```

---

### Task 1: Delete confirmed-unused font files

**Files:**
- Delete: `src/assets/fonts/Alkatra/` (entire folder, 2.8 MB), `src/assets/fonts/WALLOYZ/` (entire folder, 586 KB), `src/assets/fonts/Indu/` (entire folder, 100 KB), `src/assets/fonts/AMS_Barkhadi/` (entire folder, 60 KB), `src/assets/fonts/Montaga-Regular.ttf`
- Delete: `src/assets/fonts/Tourmaline/Tourmaline-Brush.ttf`, `Tourmaline-Deconstructed.ttf`, `Tourmaline-Deconstructed2.ttf`, `Tourmaline-Evolution.ttf`, `Tourmaline-Geek.ttf`, `Tourmaline-Glitch.ttf`, `Tourmaline-Lines.ttf`, `Tourmaline-Printed.ttf` (keep only `Tourmaline-Bold.ttf`)
- Delete: `src/assets/fonts/Crimson_Text/CrimsonText-BoldItalic.ttf`, `CrimsonText-SemiBoldItalic.ttf` (keep the other 4)
- Delete: `src/assets/fonts/Moderustic/static/` (entire folder — the `@font-face` rule uses the variable font file, not these)
- Modify: `src/index.css` (remove `@font-face` rules and `--font-*` theme variables for deleted families)
- Modify: `index.html` (remove unused Adobe TypeKit and Inter links)

**Interfaces:**
- Consumes: nothing
- Produces: a font folder containing only files with a live `@font-face` reference, verified by Task 1's own Step 1

- [ ] **Step 1: Confirm zero usages before deleting anything**

```bash
cd nawaPuspanjali-frontend
grep -rn "font-alkatra\|font-walloyz\|font-devnagari\|font-indu\|font-barkhadi\|Alkatra\|Wallyoz\|Montaga" src --include=*.tsx --include=*.ts
```

Expected: no output (these were already confirmed zero-match during planning; this re-confirms nothing changed).

- [ ] **Step 2: Delete the files**

```bash
git rm -r "src/assets/fonts/Alkatra" "src/assets/fonts/WALLOYZ" "src/assets/fonts/Indu" "src/assets/fonts/AMS_Barkhadi" "src/assets/fonts/Montaga-Regular.ttf" "src/assets/fonts/Moderustic/static"
git rm "src/assets/fonts/Tourmaline/Tourmaline-Brush.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Deconstructed.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Deconstructed2.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Evolution.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Geek.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Glitch.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Lines.ttf" "src/assets/fonts/Tourmaline/Tourmaline-Printed.ttf"
git rm "src/assets/fonts/Crimson_Text/CrimsonText-BoldItalic.ttf" "src/assets/fonts/Crimson_Text/CrimsonText-SemiBoldItalic.ttf"
```

- [ ] **Step 3: Remove the corresponding `@font-face` rules from `src/index.css`**

Delete these five blocks entirely (Wallyoz, both Tourmaline-Brush-weight-400, indu, barkhadi, Alkatra):

```css
@font-face {
  font-family: 'Wallyoz';
  src: url('./assets/fonts/WALLOYZ/WALLYOZ/WALLYOZ Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Tourmaline';
  src: url('./assets/fonts/Tourmaline/Tourmaline-Brush.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'indu';
  src: url('./assets/fonts/Indu/ams.indu.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'barkhadi';
  src: url('./assets/fonts/AMS_Barkhadi/ams.barakhadi-1.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Alkatra';
  src: url('./assets/fonts/Alkatra/Alkatra-VariableFont_wght.ttf') format('truetype');
  font-weight: 300 700;
  font-style: normal;
}
```

- [ ] **Step 4: Remove the corresponding theme variables from the `@theme` block in `src/index.css`**

Delete these lines:

```css
  --font-walloyz: 'Wallyoz', sans-serif;

  --font-devnagari: adobe-devnagari, sans-serif;
  --font-indu: 'indu', sans-serif;
  --font-barkhadi: 'barkhadi', sans-serif;
  --font-alkatra: 'Alkatra', system-ui, sans-serif;
```

`--font-tourmaline` and `--font-ananda` stay — those families are used.

- [ ] **Step 5: Remove the unused external font links from `index.html`**

Remove this line (Adobe TypeKit, backs the now-deleted `--font-devnagari`, zero usages):

```html
    <link rel="stylesheet" href="https://use.typekit.net/ess8lbh.css">
```

Remove this line (Google Fonts Inter — it's third in the `--font-sans` fallback chain behind Moderustic and Crimson Text, both full-Latin-coverage fonts, so it can never actually be selected; Task 2 confirms Moderustic's subset covers everything the site needs):

```html
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Keep both `<link rel="preconnect">` lines — they still benefit the `Caveat` import in `index.css`.

- [ ] **Step 6: Verify the build still compiles and nothing references the deleted files**

```bash
npx tsc -b --noEmit
grep -rn "Wallyoz\|Alkatra\|indu\|barkhadi\|Montaga\|Tourmaline-Brush\|Tourmaline-Deconstructed\|Tourmaline-Evolution\|Tourmaline-Geek\|Tourmaline-Glitch\|Tourmaline-Lines\|Tourmaline-Printed\|CrimsonText-BoldItalic\|CrimsonText-SemiBoldItalic\|typekit\|family=Inter" src index.html
```

Expected: `tsc` reports no errors; the `grep` reports no output.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: delete unused font families and files (~3.5MB)"
```

---

### Task 2: Subset the body fonts (Moderustic, Crimson Text) to WOFF2

**Files:**
- Create: `scripts/subset-fonts.mjs`
- Modify: `src/assets/fonts/Moderustic/Moderustic-VariableFont_wght.ttf` → `.woff2` (in place, TTF deleted after)
- Modify: `src/assets/fonts/Crimson_Text/CrimsonText-{Regular,SemiBold,Bold,Italic}.ttf` → `.woff2` (in place, TTFs deleted after)
- Modify: `src/index.css` (5 `@font-face` `src` lines updated to `.woff2` / `format('woff2')`)

**Interfaces:**
- Consumes: nothing
- Produces: `scripts/subset-fonts.mjs` — a script that Task 3 extends with two more font jobs in the same `jobs` array

- [ ] **Step 1: Install `subset-font`**

```bash
npm install --save-dev subset-font
```

- [ ] **Step 2: Write the subsetting script**

```js
// scripts/subset-fonts.mjs
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = join(__dirname, '..', 'src', 'assets', 'fonts');

// Broad Latin coverage for fonts that render arbitrary body text (product
// names, descriptions, UI copy) — not narrowed to specific literal strings,
// since this content is dynamic and site-wide.
const BROAD_LATIN =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~' +
  '°±×÷€£¥©®™–—‘’“”…' +
  'àáâäåèéêëìíîïòóôöùúûüñçÀÁÂÄÅÈÉÊËÌÍÎÏÒÓÔÖÙÚÛÜÑÇ';

const jobs = [
  { src: join(FONTS_DIR, 'Moderustic', 'Moderustic-VariableFont_wght.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Regular.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-SemiBold.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Bold.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Italic.ttf'), text: BROAD_LATIN },
];

for (const job of jobs) {
  if (!existsSync(job.src)) {
    console.log(`${job.src.split(/[\\/]/).pop()}: already subsetted, skipping`);
    continue;
  }
  const buffer = readFileSync(job.src);
  const subsetBuffer = await subsetFont(buffer, job.text, { targetFormat: 'woff2' });
  const outPath = job.src.replace(/\.ttf$/i, '.woff2');
  writeFileSync(outPath, subsetBuffer);
  unlinkSync(job.src);
  const pct = ((1 - subsetBuffer.length / buffer.length) * 100).toFixed(0);
  console.log(`${job.src.split(/[\\/]/).pop()} -> ${outPath.split(/[\\/]/).pop()}: ${buffer.length}B -> ${subsetBuffer.length}B (-${pct}%)`);
}
```

The `existsSync` guard makes this script idempotent and safe to re-run at any point — Task 3 adds 2 more jobs to this same array rather than replacing it, and re-running will correctly skip whatever Task 2 already converted instead of crashing on a missing source file.

- [ ] **Step 3: Run it**

```bash
node scripts/subset-fonts.mjs
```

Expected: 5 lines of output, each showing a large size reduction (subsetting a full-script font down to ~100 Latin characters typically cuts 60-90%). The 5 source `.ttf` files are deleted; a `.woff2` file now exists in each one's place.

- [ ] **Step 4: Update the 5 `@font-face` rules in `src/index.css` to point at the new files**

```css
@font-face {
  font-family: 'Moderustic';
  src: url('./assets/fonts/Moderustic/Moderustic-VariableFont_wght.woff2') format('woff2');
  font-weight: 300 800;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Crimson Text';
  src: url('./assets/fonts/Crimson_Text/CrimsonText-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Crimson Text';
  src: url('./assets/fonts/Crimson_Text/CrimsonText-SemiBold.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Crimson Text';
  src: url('./assets/fonts/Crimson_Text/CrimsonText-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Crimson Text';
  src: url('./assets/fonts/Crimson_Text/CrimsonText-Italic.woff2') format('woff2');
  font-weight: 400;
  font-style: italic;
}
```

- [ ] **Step 5: Verify visually in a browser**

Run: `npm run dev`, open `/`, `/about`, `/products`. Confirm body text still renders (not falling back to a system font — check via devtools computed font-family, or just visually compare weight/character of the text against the pre-diet screenshots). Check a page with italic text and one with bold/semibold text specifically, since those are separate files.

- [ ] **Step 6: Commit**

```bash
git add scripts/subset-fonts.mjs src/assets/fonts/Moderustic src/assets/fonts/Crimson_Text src/index.css package.json package-lock.json
git commit -m "perf: subset Moderustic + Crimson Text to WOFF2 (broad Latin charset)"
```

---

### Task 3: Subset the display fonts (Ananda, Tourmaline) to WOFF2

**Files:**
- Modify: `scripts/subset-fonts.mjs` (add 2 jobs)
- Modify: `src/assets/fonts/Ananda/Ananda Lipi Bold Bt.ttf` → `.woff2`
- Modify: `src/assets/fonts/Tourmaline/Tourmaline-Bold.ttf` → `.woff2`
- Modify: `src/index.css` (2 `@font-face` `src` lines updated)

**Interfaces:**
- Consumes: `scripts/subset-fonts.mjs`'s `jobs` array (Task 2)
- Produces: nothing further consumed by later tasks

Ananda is a **legacy, non-Unicode Nepali font** — plain ASCII/Latin characters are remapped to Devanagari glyph shapes (this is why `{"gj k'ikf~hnL"}` in the source renders as Nepali script, not literal Latin letters). Subsetting by the literal characters actually used is correct and safe here regardless of what they visually render as — HarfBuzz subsets by codepoint, not by visual meaning. Unicode-range-based subsetting would be wrong for this font; exact-text subsetting is the only correct approach. There are exactly three literal strings styled with `font-ananda` anywhere in the codebase (confirmed by grep during planning): two in `src/components/layout/Layout.tsx` (footer), one in `src/pages/Landing.tsx`.

Tourmaline (the surviving `Bold.ttf` face) renders exactly one literal string anywhere: `"Nawa Puspanjali"` in `src/components/layout/Header.tsx`.

- [ ] **Step 1: Add the two font jobs to `scripts/subset-fonts.mjs`**

Add above the `jobs` array declaration:

```js
// Ananda Lipi is a legacy non-Unicode Nepali font — literal ASCII/Devanagari
// codepoints below are exactly what's typed in the 3 places that use
// font-ananda (Layout.tsx footer x2, Landing.tsx x1). Subsetting by these
// exact strings is correct regardless of what they visually render as.
const ANANDA_TEXT =
  "gj k'ikf~hnL" +
  "कपी तथा स्टेशनरी उद्योग प्रा=लि=" +
  "u'0f:t/Lo pTkfbg dof{lbt Jofkf/, gj k'ikf~hnL slk pBf]usf] cfwf/";

// Tourmaline-Bold renders exactly one literal string anywhere (Header.tsx).
const TOURMALINE_TEXT = 'Nawa Puspanjali';
```

Add to the `jobs` array:

```js
  { src: join(FONTS_DIR, 'Ananda', 'Ananda Lipi Bold Bt.ttf'), text: ANANDA_TEXT },
  { src: join(FONTS_DIR, 'Tourmaline', 'Tourmaline-Bold.ttf'), text: TOURMALINE_TEXT },
```

- [ ] **Step 2: Run it**

```bash
node scripts/subset-fonts.mjs
```

Expected: 7 lines total — 5 `"already subsetted, skipping"` lines for the fonts Task 2 already converted (their source `.ttf` files no longer exist, so the `existsSync` guard skips them cleanly), then 2 real conversion lines for Ananda and Tourmaline-Bold. Expect a very large reduction percentage on both (a handful of literal characters vs. a full font).

- [ ] **Step 3: Update the 2 remaining `@font-face` rules in `src/index.css`**

```css
@font-face {
  font-family: 'Tourmaline';
  src: url('./assets/fonts/Tourmaline/Tourmaline-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
}
```

```css
@font-face {
  font-family: 'Ananda';
  src: url('./assets/fonts/Ananda/Ananda Lipi Bold Bt.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
}
```

- [ ] **Step 4: Verify visually in a browser — this is the step that matters most in this whole plan**

Run: `npm run dev`, open `/`. Scroll to the footer. Confirm both Ananda-styled lines render as legible Nepali script (not tofu boxes, not fallback Latin letters) — compare against a screenshot taken before this task if in doubt. Open `/` again and check the Landing page's Ananda-styled heading renders correctly too. Check the header: confirm "Nawa Puspanjali" renders in the Tourmaline display font, not falling back to the sans-serif body font.

- [ ] **Step 5: Commit**

```bash
git add scripts/subset-fonts.mjs src/assets/fonts/Ananda src/assets/fonts/Tourmaline src/index.css
git commit -m "perf: subset Ananda + Tourmaline to WOFF2 (exact-text subsetting)"
```

---

### Task 4: Optimize logo images (5 files, 4 usage sites)

**Files:**
- Modify: `src/pages/Products.tsx:8-11` (import lines only)
- Modify: `src/pages/Landing.tsx:22-25` (import lines only)
- Modify: `src/components/layout/Layout.tsx:8` (import line only)
- Modify: `src/components/layout/Header.tsx:4` (import line only)

**Interfaces:**
- Consumes: `vite-imagetools` (already installed and configured in `vite.config.ts` from the prior migration)
- Produces: nothing consumed by later tasks — each image task in this plan is independent

Logos render small everywhere they're used (`h-14`, `w-40`, or similar) — a 300px-wide cap at 2-3x is generous headroom. Using imagetools' default single-URL output mode (not `as=picture`), since these are simple `<img src={...}>` usages, not responsive art-direction candidates.

- [ ] **Step 1: Update `src/pages/Products.tsx`**

Replace:

```tsx
import pathsalaLogo from '../assets/images/logos/pathsala.png';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png';
import ruffLogo from '../assets/images/logos/ruff_copy.png';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png';
```

With:

```tsx
import pathsalaLogo from '../assets/images/logos/pathsala.png?w=300&format=webp';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png?w=300&format=webp';
import ruffLogo from '../assets/images/logos/ruff_copy.png?w=300&format=webp';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png?w=300&format=webp';
```

- [ ] **Step 2: Update `src/pages/Landing.tsx`**

Replace the identical 4 lines (same source files, same treatment):

```tsx
import pathsalaLogo from '../assets/images/logos/pathsala.png';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png';
import ruffLogo from '../assets/images/logos/ruff_copy.png';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png';
```

With:

```tsx
import pathsalaLogo from '../assets/images/logos/pathsala.png?w=300&format=webp';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png?w=300&format=webp';
import ruffLogo from '../assets/images/logos/ruff_copy.png?w=300&format=webp';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png?w=300&format=webp';
```

- [ ] **Step 3: Update `src/components/layout/Layout.tsx`**

Replace:

```tsx
import companyLogo from '../../assets/images/logos/company_logo.png';
```

With:

```tsx
import companyLogo from '../../assets/images/logos/company_logo.png?w=300&format=webp';
```

- [ ] **Step 4: Update `src/components/layout/Header.tsx`**

Replace:

```tsx
import companyLogo from '../../assets/images/logos/company_logo.png';
```

With:

```tsx
import companyLogo from '../../assets/images/logos/company_logo.png?w=300&format=webp';
```

- [ ] **Step 5: Typecheck and verify in browser**

```bash
npx tsc -b --noEmit
npm run dev
```

Open `/`, `/products`, and check the header/footer on any page. Confirm all 4 brand logos (visible on `/products` when a brand is selected, and in the Landing carousel) and the company logo (header + footer) still render crisply.

- [ ] **Step 6: Commit**

```bash
git add src/pages/Products.tsx src/pages/Landing.tsx src/components/layout/Layout.tsx src/components/layout/Header.tsx
git commit -m "perf: optimize logo images via vite-imagetools"
```

---

### Task 5: Optimize About.tsx content images

**Files:**
- Modify: `src/pages/About.tsx:9-22` (import lines only)

**Interfaces:**
- Consumes: `vite-imagetools`
- Produces: nothing consumed by later tasks

Two size tiers based on confirmed rendered context (checked against the actual JSX during planning): circular avatars (`termImg` at `h-50`, `team1`-`team3` in a small stacked-avatar row, `founderImg` at `w-40 h-40`, `keshavImg`/`kiranImg`/`kumarImg`/`kishorImg` at `w-32 h-32`) get a 400px cap; the three machine feature images (`rulingImg`, `packagingImg`, `bindingImg`, shown large in a `space-y-24` Z-pattern showcase) get a 1000px cap. `documentSvg` is untouched (SVG, not raster).

- [ ] **Step 1: Update the image imports**

Replace:

```tsx
import termImg from '@/assets/images/logos/term.webp'
import team1 from '@/assets/images/test/pexels-kampus-8353841.webp';
import team2 from '@/assets/images/test/pexels-katerina-holmes-5905497.webp';
import team3 from '@/assets/images/test/pexels-max-fischer-5211470.webp';

import founderImg from '@/assets/images/team/chandra_khanal.webp';
import kumarImg from '@/assets/images/team/kumar_khanal.webp';
import kiranImg from '@/assets/images/team/kiran_kumar_khanal.webp'
import keshavImg from '@/assets/images/team/keshav.webp'
import kishorImg from '@/assets/images/team/kishor.webp'

import packagingImg from '@/assets/images/machines/packaging_machine.webp';
import rulingImg from '@/assets/images/machines/ruling_machine.png';
import bindingImg from '@/assets/images/machines/binding_machine.png';
```

With:

```tsx
import termImg from '@/assets/images/logos/term.webp?w=400&format=webp'
import team1 from '@/assets/images/test/pexels-kampus-8353841.webp?w=400&format=webp';
import team2 from '@/assets/images/test/pexels-katerina-holmes-5905497.webp?w=400&format=webp';
import team3 from '@/assets/images/test/pexels-max-fischer-5211470.webp?w=400&format=webp';

import founderImg from '@/assets/images/team/chandra_khanal.webp?w=400&format=webp';
import kumarImg from '@/assets/images/team/kumar_khanal.webp?w=400&format=webp';
import kiranImg from '@/assets/images/team/kiran_kumar_khanal.webp?w=400&format=webp'
import keshavImg from '@/assets/images/team/keshav.webp?w=400&format=webp'
import kishorImg from '@/assets/images/team/kishor.webp?w=400&format=webp'

import packagingImg from '@/assets/images/machines/packaging_machine.webp?w=1000&format=webp';
import rulingImg from '@/assets/images/machines/ruling_machine.png?w=1000&format=webp';
import bindingImg from '@/assets/images/machines/binding_machine.png?w=1000&format=webp';
```

(`documentSvg` import on line 7 is untouched.)

- [ ] **Step 2: Typecheck and verify in browser**

```bash
npx tsc -b --noEmit
npm run dev
```

Open `/about`. Confirm the "Trusted by Thousands" avatar row, the founder photo, the 4-person team grid, and the 3 machine feature images all render.

- [ ] **Step 3: Commit**

```bash
git add src/pages/About.tsx
git commit -m "perf: optimize About page images via vite-imagetools"
```

---

### Task 6: Optimize Landing.tsx facility slideshow images

**Files:**
- Modify: `src/pages/Landing.tsx:28-36` (import lines only — this is a different line range than Task 4's logo imports in the same file; do this task after Task 4)

**Interfaces:**
- Consumes: `vite-imagetools`
- Produces: nothing consumed by later tasks

These 9 images render full-bleed (`absolute inset-0 w-full h-full object-cover`) as a background slideshow — the largest tier in this plan, 1600px cap.

- [ ] **Step 1: Update the facility image imports**

Replace:

```tsx
import facility1 from '../assets/images/photos/factory-1.webp';
import facility2 from '../assets/images/photos/factory-2.webp';
import facility3 from '../assets/images/photos/factory-3.webp';
import facility4 from '../assets/images/photos/factory-4.webp';
import facility5 from '../assets/images/photos/factory-5.webp';
import facilityFront from '../assets/images/photos/front.webp';
import warehouse1 from '../assets/images/photos/warehouse-1.webp';
import warehouse2 from '../assets/images/photos/warehouse-2.webp';
import warehouse3 from '../assets/images/photos/warehouse-3.webp';
```

With:

```tsx
import facility1 from '../assets/images/photos/factory-1.webp?w=1600&format=webp';
import facility2 from '../assets/images/photos/factory-2.webp?w=1600&format=webp';
import facility3 from '../assets/images/photos/factory-3.webp?w=1600&format=webp';
import facility4 from '../assets/images/photos/factory-4.webp?w=1600&format=webp';
import facility5 from '../assets/images/photos/factory-5.webp?w=1600&format=webp';
import facilityFront from '../assets/images/photos/front.webp?w=1600&format=webp';
import warehouse1 from '../assets/images/photos/warehouse-1.webp?w=1600&format=webp';
import warehouse2 from '../assets/images/photos/warehouse-2.webp?w=1600&format=webp';
import warehouse3 from '../assets/images/photos/warehouse-3.webp?w=1600&format=webp';
```

- [ ] **Step 2: Typecheck and verify in browser**

```bash
npx tsc -b --noEmit
npm run dev
```

Open `/`. Watch the hero background slideshow through at least 2-3 transitions (it auto-advances every 4 seconds per `facilityImages` in the component) to confirm all 9 images load and render, not just the first one.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Landing.tsx
git commit -m "perf: optimize Landing page facility slideshow images via vite-imagetools"
```

---

### Task 7: Optimize ProductDetail.tsx ruling reference images

**Files:**
- Modify: `src/pages/ProductDetail.tsx:8-13` (import lines only)

**Interfaces:**
- Consumes: `vite-imagetools`
- Produces: nothing consumed by later tasks

These render in two places: a small `aspect-square` grid card, and full-size inside a `max-w-4xl` click-to-zoom modal — the modal is the binding constraint, so these get an 800px cap (covers a comfortable modal view without carrying the small grid card's needs unnecessarily large). `blank.avif` is already AVIF; the same query directive still applies cleanly since imagetools reads the source format from the file regardless of extension.

- [ ] **Step 1: Update the ruling image imports**

Replace:

```tsx
import twoLinedImg from '../assets/images/rulings/2-Lined.png';
import fourLinedImg from '../assets/images/rulings/4-Lined.png';
import graphImg from '../assets/images/rulings/Graph.png';
import gridImg from '../assets/images/rulings/Grid.png';
import spiralImg from '../assets/images/rulings/Spiral.png';
import blankImg from '../assets/images/rulings/blank.avif';
```

With:

```tsx
import twoLinedImg from '../assets/images/rulings/2-Lined.png?w=800&format=webp';
import fourLinedImg from '../assets/images/rulings/4-Lined.png?w=800&format=webp';
import graphImg from '../assets/images/rulings/Graph.png?w=800&format=webp';
import gridImg from '../assets/images/rulings/Grid.png?w=800&format=webp';
import spiralImg from '../assets/images/rulings/Spiral.png?w=800&format=webp';
import blankImg from '../assets/images/rulings/blank.avif?w=800&format=webp';
```

- [ ] **Step 2: Typecheck and verify in browser**

```bash
npx tsc -b --noEmit
npm run dev
```

Open any product page (e.g. `/notebooks/500-no-pathsala-copy-pathsala`), scroll to the "Notebook Rulings" section, confirm the ruling thumbnail grid renders, then click one to confirm the zoom modal renders too.

- [ ] **Step 3: Commit**

```bash
git add src/pages/ProductDetail.tsx
git commit -m "perf: optimize ProductDetail ruling reference images via vite-imagetools"
```

---

### Task 8: Full production build verification

**Files:**
- None (verification only)

**Interfaces:**
- Consumes: everything from Tasks 1-7
- Produces: confirmation that the complete asset diet builds and prerenders correctly together

- [ ] **Step 1: Measure the new asset folder sizes**

```bash
du -sh src/assets/fonts src/assets/images
```

Expected: fonts well under the original 6.4 MB (most unused families deleted, survivors subsetted to WOFF2); `src/assets/images` unchanged on disk (source files are untouched — imagetools generates optimized derivatives at build time into `dist/`, same as the product-cover pipeline already does) but confirm `dist/assets/` after Step 2 shows meaningfully smaller output files than the sources.

- [ ] **Step 2: Run the full production build**

```bash
npm run build
```

Expected: `Catalog OK: 70 products...`, then a clean build, then `vite-react-ssg` prerendering all 75 routes — same success criteria as the end of the prior migration's plan.

- [ ] **Step 3: Serve the build and do a full visual pass**

```bash
npm run preview
```

Open `/`, `/about`, `/products`, one product detail page, `/contact`. Confirm: no layout shift or broken images anywhere, the Nepali footer/Landing text still renders correctly, the header logo and title render correctly, brand logos render on `/products`, the About page team/machine photos render, the Landing slideshow cycles through all images, the ruling gallery and its modal work on a product page. Open devtools Network tab and spot-check that font/image requests are the new smaller `.woff2`/optimized files, not the old originals.

- [ ] **Step 4: Commit if Step 1's measurement is worth recording**

No code changes in this task — nothing to commit unless Step 3 surfaces a fix, in which case fix it, re-verify, and commit that fix with a message describing what was broken and why.

---

## Execution Notes (added after running the plan)

**TypeScript needs ambient module declarations for query-suffixed image imports.** `vite/client`'s built-in asset types only cover bare extensions (`*.png`) with no query string, so `import x from './photo.png?w=300&format=webp'` fails `tsc -b` with `TS2307: Cannot find module`. TypeScript's ambient module wildcards only support a single `*` each (mirroring the standard `declare module '*.css'` shape) — a pattern like `'*.png?*'` with two wildcards silently fails to match. The fix, added in Task 4 and not in the original plan: `src/vite-imagetools.d.ts`, with one `declare module '*?w=<N>&format=webp'` block per distinct query string used across the codebase (5 total: 300, 400, 800, 1000, 1600).

## Self-Review Notes

**Spec coverage:** Design spec §5's asset-diet paragraph → all 8 tasks. Fonts: Tasks 1-3. Images: Tasks 4-7. Full verification: Task 8.

**Placeholder scan:** No TBD/TODO. Every deletion and every subsetting/import change shows the exact before/after content. The one deliberately open-ended step (Task 8 Step 4) is explicitly conditional and explains why — not a placeholder, a real branch depending on Step 3's outcome.

**Type consistency:** All tasks are import-line or CSS/HTML edits — no new functions, types, or interfaces introduced except `scripts/subset-fonts.mjs`'s `jobs` array shape (`{src, text}`), which Task 3 extends using the exact same shape Task 2 defined.

**Ordering note:** Task 6 modifies a different line range of `Landing.tsx` than Task 4 — sequencing Task 4 before Task 6 (as numbered) avoids the two tasks' `old_string` edits colliding on stale line-number assumptions if an editor tool is used positionally; both are written as content-match replacements, so order isn't strictly required for correctness, but doing them in plan order avoids any confusion.
