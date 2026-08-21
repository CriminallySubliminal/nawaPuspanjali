# Visual Redesign — About Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Rebuild `src/pages/About.tsx` — the heaviest page in the redesign — per the approved spec: real facility photography replaces the fake placeholder visuals, the generic stock-photo team trio is cut, the animated org-chart connector becomes a plain static divider, the machinery showcase and leadership cards get the flat/sharp treatment, and every remaining `font-serif`/`font-handwriting`/gradient-text usage converts to the single sans and solid ink.

**Architecture:** Five independent sibling sections in one file — Hero, "Rooted in Heritage", "Uncompromising Quality", the machinery showcase, the leadership section, and the closing CTA. Each is its own task since none share a wrapper element with its neighbors (unlike Products' filter+results coupling) — each task's diff is a self-contained `<section>...</section>` replacement that compiles and is reviewable on its own.

**Tech Stack:** Same as prior plans — React 19, TypeScript, Vite, Tailwind CSS v4, framer-motion.

**On "testing" in this plan:** Same as prior plans — no test runner. Verification per task is `tsc -b` + `npm run lint` clean, plus a manual browser check of that section at mobile and desktop widths.

## Global Constraints

- Tokens: `text-ink`/`bg-ink` (`#14181d`), `text-graphite`/`bg-graphite` (`#4a5560`), `text-crimson`/`bg-crimson` (`#b3122b`), `bg-surface` (`#f7f7f5`), `bg-paper` (`#fdfffc`), `border-border` (`#e2e2e2`).
- `Card` (`src/components/ui/Card.tsx`), `buttonVariants` (`src/components/ui/button-variants.ts`, `variant: 'primary' | 'filled' | 'outline'`).
- **Same finding as ProductDetail applies here**: some colors on this page are literal Tailwind stock classes (e.g. `bg-amber-100`) that Foundation's token retarget does not cover — check each one against the retargeted set (`amber-400` through `amber-700` only) rather than assuming every `amber-*`/`teal-*` class was already fixed.
- Real facility/warehouse photography already exists and is used by Landing's hero slideshow (`src/assets/images/photos/factory-{1..5}.webp`, `front.webp`, `warehouse-{1..3}.webp`, all imported with a `?w=1600&format=webp` query). This plan imports a few of those same source files into `About.tsx` too (same query params, so the build reuses the already-generated asset) rather than shooting new photography.
- `font-serif`, `font-handwriting` are retired sitewide (Crimson Text and Caveat are deleted from the codebase entirely as of the Foundation plan) — every remaining usage of either class on this page must be removed, not just recolored, or the build will apply the fallback font silently rather than erroring, which is easy to miss. Grep for both before calling this plan done.

---

## Task 1: Hero and "Rooted in Heritage" — flatten hero text, cut the stock-photo trio, real photo replaces the decorative SVG

**Files:**
- Modify: `src/pages/About.tsx`

**Interfaces:**
- Consumes: none new for the hero. `facility2` image import (new) for "Rooted in Heritage."
- Produces: no new exports.

- [x] **Step 1: Flatten the hero headline**

Find:

```tsx
                    <div className='flex gap-5 items-center justify-center mb-4'>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-charcoal mb-8 tracking-tight leading-tight">
                            Crafting Nepal's <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-400">
                                Writing Legacy
                            </span>
                        </h1>
                        <img src={termImg} alt="" className='h-50' />
                    </div>
```

Replace with:

```tsx
                    <div className='flex gap-5 items-center justify-center mb-4'>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-ink mb-8 tracking-tight leading-tight">
                            Crafting Nepal's <br className="hidden md:block" />
                            Writing Legacy
                        </h1>
                        <img src={termImg} alt="" className='h-50' />
                    </div>
```

(`termImg` is a real logo/seal asset, not a placeholder — left as-is. Only the gradient text is flattened to solid ink, matching every other headline in the redesign.)

- [x] **Step 2: Cut the stock-photo team trio, replace the decorative SVG box with a real photo**

Find the whole "Section 1: Our Story" block, from `{/* Section 1: Our Story (Text Left, Visual Right) */}` through its closing `</section>`. Replace it with:

```tsx
            {/* Section 1: Our Story (Text Left, Visual Right) */}
            <section className="py-12 lg:py-20 relative z-10">
                <div className="container-wide">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">
                                Rooted in Heritage
                            </h2>
                            <div className="space-y-6 text-lg text-graphite leading-relaxed">
                                <span className="font-bold text-ink">Nawa Puspanjali Copy Tatha Stationery Udhyog Pvt. Ltd. </span>
                                <span>
                                    began with a simple yet powerful vision: to provide Nepal with
                                    world-class stationery that honors our crafting traditions while embracing
                                    modern innovation.
                                </span>
                                <p>
                                    Located in the heart of Chitwan, our facility is not just a factory, it's
                                    a hub where precision technology meets the careful eye of skilled artisans.
                                    Every notebook that leaves our hands carries the essence of Nepalese dedication.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >
                            <div className="relative aspect-square lg:aspect-[4/3] overflow-hidden rounded-[4px] border border-border">
                                <img
                                    src={facility2}
                                    alt="Manufacturing floor at the Nawa Puspanjali facility"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
```

This drops the "Trusted by Thousands" stock-photo avatar stack entirely (redundant with the real Leadership section below, per the approved spec) and replaces the decorative `documentSvg` box with a real facility photo.

**Correction found during execution:** this task originally deferred removing the now-dead `documentSvg`/`team1`/`team2`/`team3` imports to Task 5's sweep. That doesn't work — same as the Landing plan's `distributionDistricts` issue, this project's `noUnusedLocals` tsconfig setting fails the build (`TS6133`) on unused top-level imports immediately, not just at lint time. Remove all four imports in this task, not Task 5.

- [x] **Step 3: Add the `facility2` import**

Near the top of `src/pages/About.tsx`, alongside the other image imports, add:

```tsx
import facility2 from '../assets/images/photos/factory-2.webp?w=1600&format=webp';
```

- [x] **Step 4: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server on the About page: confirm the hero headline is solid ink (no gradient), and "Rooted in Heritage" shows a real facility photo instead of the placeholder SVG box, with the stock-photo trio and "Trusted by Thousands" caption gone entirely.

- [x] **Step 5: Commit**

```bash
git add src/pages/About.tsx
git commit -m "$(cat <<'EOF'
About: flatten hero text, cut stock photos, real photo in heritage section

Per the approved visual redesign spec. Hero's gradient headline
becomes solid ink. "Rooted in Heritage" drops the generic Pexels
stock-photo avatar trio ("Trusted by Thousands" -- redundant with the
real Leadership section below) and replaces its decorative SVG-in-a-box
placeholder with a real facility photo, reusing existing photography
already used on Landing's hero slideshow.
EOF
)"
```

---

## Task 2: "Uncompromising Quality" — real photos replace the fake placeholder grid

**Files:**
- Modify: `src/pages/About.tsx`

**Interfaces:**
- Consumes: `facility3`, `warehouse1` image imports (new).
- Produces: no new exports.

- [x] **Step 1: Replace the placeholder 2x2 grid**

Find the whole "Section 3: Quality" block, from `{/* Section 3: Quality (Visual Left, Text Right) */}` through its closing `</section>`. Replace it with:

```tsx
            {/* Section: Quality (Visual Left, Text Right) */}
            <section className="py-12 md:py-20 lg:py-24 relative z-10 bg-surface">
                <div className="container-wide">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className="order-2 lg:order-1 grid grid-cols-2 gap-4"
                        >
                            <div className="aspect-[3/4] overflow-hidden rounded-[4px] border border-border">
                                <img
                                    src={facility3}
                                    alt="Quality control on the production line"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="aspect-[3/4] mt-8 overflow-hidden rounded-[4px] border border-border">
                                <img
                                    src={warehouse1}
                                    alt="Finished stock ready for distribution"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className="order-1 lg:order-2"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">
                                Uncompromising Quality
                            </h2>
                            <div className="space-y-6 text-lg text-graphite leading-relaxed">
                                <p>
                                    Quality isn't just a buzzword for us; it's the foundation of everything we do.
                                    We carefully select premium papers that are a joy to write on—smooth,
                                    bleed-resistant, and durable.
                                </p>
                                <p>
                                    From the binding that lays flat to the covers that withstand daily wear,
                                    our obsessive attention to detail ensures that your Puspanjali notebook
                                    is a reliable companion for your ideas, notes, and sketches.
                                </p>
                            </div>
                            <ul className="mt-8 space-y-4">
                                {['Premium 70-100 GSM Paper', 'Durable Binding Technologies', 'Precision Cut Edges'].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-ink font-medium">
                                        <div className="w-6 h-6 rounded-[4px] bg-surface flex items-center justify-center text-ink">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
```

This replaces the fake dot-pattern "Premium Paper" swatch and the two generic colored icon boxes (one of which was already commented out in the source) with two real photos in a simple flat-bordered split, and gives the section a subtle `bg-surface` background to separate it from the sections above/below (replacing the previous `bg-white/50 backdrop-blur-sm`, dropping the last backdrop-blur on this page).

- [x] **Step 2: Add the image imports**

```tsx
import facility3 from '../assets/images/photos/factory-3.webp?w=1600&format=webp';
import warehouse1 from '../assets/images/photos/warehouse-1.webp?w=1600&format=webp';
```

- [x] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm "Uncompromising Quality" shows two real photos side by side (staggered vertically), no dot-pattern texture, no colored icon placeholders, no backdrop-blur.

- [x] **Step 4: Commit**

```bash
git add src/pages/About.tsx
git commit -m "$(cat <<'EOF'
About: real photos replace the fake placeholder grid in Quality section

Per the approved visual redesign spec. The Quality section's literal
placeholder divs (a fake paper-texture dot pattern and generic
icon-in-colored-box standing in for photos never shot -- one quadrant
of the original 2x2 grid was already commented out, unused) are
replaced with two real facility photos. Also drops the last
backdrop-blur usage on this page.
EOF
)"
```

---

## Task 3: Machinery showcase — drop decorative blur/gradient/shadow, sans font

**Files:**
- Modify: `src/pages/About.tsx`

**Interfaces:**
- Consumes: none new (all 3 machine photo imports already exist in this file).
- Produces: no new exports.

- [x] **Step 1: Restyle the machine image frame and decorative accents**

Find:

```tsx
                                <motion.div
                                    initial={{ opacity: 0, x: machine.alignment === "left" ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8 }}
                                    className={cn(
                                        "relative group",
                                        machine.alignment === "right" ? "lg:order-2" : ""
                                    )}
                                >
                                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-white shadow-2xl border border-amber-100/30">
                                        <img
                                            src={machine.image}
                                            alt={machine.title}
                                            className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/5 to-transparent pointer-events-none" />
                                    </div>
                                    {/* Decorative accents */}
                                    <div className={cn(
                                        "absolute -z-10 w-48 h-48 bg-amber-400/5 rounded-full blur-3xl",
                                        machine.alignment === "left" ? "-top-10 -left-10" : "-bottom-10 -right-10"
                                    )} />
                                </motion.div>
```

Replace with:

```tsx
                                <motion.div
                                    initial={{ opacity: 0, x: machine.alignment === "left" ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8 }}
                                    className={machine.alignment === "right" ? "lg:order-2" : ""}
                                >
                                    <div className="relative aspect-video overflow-hidden rounded-[4px] border border-border bg-paper">
                                        <img
                                            src={machine.image}
                                            alt={machine.title}
                                            className="absolute inset-0 w-full h-full object-contain p-4"
                                        />
                                    </div>
                                </motion.div>
```

(Drops the rounded-2xl/shadow-2xl frame, the hover-zoom on the image, the gradient overlay, and the decorative blurred circle — all replaced with the same flat bordered-frame treatment used for photos everywhere else in the redesign. `cn` stays imported and used elsewhere in this file — the outer machine-row wrapper and `GridPattern`'s className both still call it — so no import cleanup is needed from this step.)

- [x] **Step 2: Restyle the text side**

Find:

```tsx
                                    <span className="text-amber-600 font-bold tracking-widest uppercase text-xs mb-3 block">
                                        {machine.subtitle}
                                    </span>
                                    <h3 className="text-3xl font-bold text-charcoal mb-6 font-serif">
                                        {machine.title}
                                    </h3>
                                    <p className="text-lg text-slate-text leading-relaxed mb-6">
                                        {machine.description}
                                    </p>
                                    <div className="flex items-center gap-2 text-charcoal font-medium">
                                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                        <span>Industry Standard Quality</span>
                                    </div>
```

Replace with:

```tsx
                                    <span className="text-crimson font-bold tracking-widest uppercase text-xs mb-3 block">
                                        {machine.subtitle}
                                    </span>
                                    <h3 className="text-3xl font-bold text-ink mb-6">
                                        {machine.title}
                                    </h3>
                                    <p className="text-lg text-graphite leading-relaxed mb-6">
                                        {machine.description}
                                    </p>
                                    <div className="flex items-center gap-2 text-ink font-medium">
                                        <div className="w-2 h-2 rounded-full bg-crimson"></div>
                                        <span>Industry Standard Quality</span>
                                    </div>
```

- [x] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm all 3 machine photos show in flat-bordered frames with no shadow, no gradient wash, no hover-zoom, and no blurred decorative circles; headings read in the sans font (no serif), and the small accent dot is crimson.

- [x] **Step 4: Commit**

```bash
git add src/pages/About.tsx
git commit -m "$(cat <<'EOF'
About: flatten machinery showcase, drop decorative blur/gradient/shadow

Per the approved visual redesign spec. The 3 real machine photos keep
their zigzag layout but lose the rounded-2xl/shadow-2xl frame,
hover-zoom, gradient wash, and blurred decorative circles -- replaced
with the same flat bordered-frame treatment used for every other
photo in the redesign. font-serif heading converts to the single sans.
EOF
)"
```

---

## Task 4: Leadership section — static divider replaces the animated connector, flatten founder/director cards

**Files:**
- Modify: `src/pages/About.tsx`

**Interfaces:**
- Consumes: `Card` from `../components/ui/Card` (new import).
- Produces: no new exports.

- [x] **Step 1: Flatten the founder block**

Find:

```tsx
                                <div className="w-40 h-40 mx-auto rounded-full bg-amber-100 border-4 border-white shadow-xl overflow-hidden mb-6 relative group">
                                    <img
                                        src={founderImg}
                                        alt="Chandra Prasad Khanal"
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold text-charcoal font-serif">Chandra Prasad Khanal</h3>
                                <p className="text-amber-600 font-medium mb-4 tracking-widest uppercase text-xs">Founder & Chairman</p>
                                <blockquote className="italic text-slate-text text-xl font-serif relative px-8">
                                    <span className="text-4xl text-amber-200 absolute top-0 left-0">"</span>
                                    Our legacy is built on the simple promise of quality. We don't just make notebooks; we craft the canvas for Nepal's future.
                                    <span className="text-4xl text-amber-200 absolute bottom-0 right-0">"</span>
                                </blockquote>
```

Replace with:

```tsx
                                <div className="w-40 h-40 mx-auto rounded-full bg-surface border border-border overflow-hidden mb-6">
                                    <img
                                        src={founderImg}
                                        alt="Chandra Prasad Khanal"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold text-ink">Chandra Prasad Khanal</h3>
                                <p className="text-crimson font-medium mb-4 tracking-widest uppercase text-xs">Founder & Chairman</p>
                                <blockquote className="text-graphite text-xl relative px-8">
                                    <span className="text-4xl text-border absolute top-0 left-0">"</span>
                                    Our legacy is built on the simple promise of quality. We don't just make notebooks; we craft the canvas for Nepal's future.
                                    <span className="text-4xl text-border absolute bottom-0 right-0">"</span>
                                </blockquote>
```

(Drops the thick white ring/shadow/hover-zoom on the founder photo and the italic serif quote styling — Moderustic has no italic cut declared in its `@font-face`, so `italic` on this page was rendering as browser-synthesized oblique text; dropping it avoids that. The photo keeps its circular crop — a headshot avatar reads as a neutral, functional shape, not the kind of decorative pill the "sharp corners" rule targets.)

- [x] **Step 2: Replace the animated connector with a static divider**

Find the whole `{/* Connector Line (Animated) */}` block, from that comment through its closing `</div>` (the block containing the vertical line, horizontal line, and 4 staggered bottom lines). Replace it with:

```tsx
                        <div className="mx-auto h-16 w-px bg-border" />
```

- [x] **Step 3: Flatten the director cards**

Find:

```tsx
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center group p-6 rounded-2xl hover:bg-white hover:shadow-subtle transition-all duration-300"
                                >
                                    <div className="w-32 h-32 mx-auto rounded-full bg-gray-100 border-4 border-white shadow-lg overflow-hidden mb-4 relative">
                                        {partner.image ? (
                                            <img
                                                src={partner.image}
                                                alt={partner.name}
                                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400">
                                                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                                            </div>
                                        )}
                                    </div>
                                    <h4 className="text-xl font-bold text-charcoal mb-1 font-serif group-hover:text-amber-600 transition-colors">{partner.name}</h4>
                                    <p className="text-sm text-amber-600 font-medium mb-3">{partner.role}</p>
                                    <p className="text-sm text-slate-text italic font-serif">
                                        "{partner.quote}"
                                    </p>
                                </motion.div>
```

Replace with:

```tsx
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="text-center p-6">
                                        <div className="w-32 h-32 mx-auto rounded-full bg-surface border border-border overflow-hidden mb-4">
                                            {partner.image ? (
                                                <img
                                                    src={partner.image}
                                                    alt={partner.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-graphite">
                                                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                                                </div>
                                            )}
                                        </div>
                                        <h4 className="text-xl font-bold text-ink mb-1">{partner.name}</h4>
                                        <p className="text-sm text-crimson font-medium mb-3">{partner.role}</p>
                                        <p className="text-sm text-graphite">
                                            "{partner.quote}"
                                        </p>
                                    </Card>
                                </motion.div>
```

(Each director card is now a `Card` — flat border, sharp corners, `hover:border-ink` — instead of a borderless block that only gained a shadow on hover. Drops the photo hover-zoom, the serif/italic quote styling, and the color-shift-on-hover name text.)

- [x] **Step 4: Add the `Card` import**

```tsx
import { Card } from '../components/ui/Card';
```

- [x] **Step 5: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm the founder's photo has a thin flat ring (not a thick white shadow ring) and the quote is upright (not italic); confirm a plain short vertical line sits between the founder and the 4 director cards (no drawn/staggered animation); confirm each director card has a visible flat border, sharp corners, and darkens its border on hover with no lift.

- [x] **Step 6: Commit**

```bash
git add src/pages/About.tsx
git commit -m "$(cat <<'EOF'
About: static divider replaces animated org-chart connector, flatten cards

Per the approved visual redesign spec. The staggered SVG line-drawing
animation between the founder and the 4 directors is replaced with a
plain static vertical divider -- same visual hierarchy, no drawn
animation, per "minimal, purposeful motion." Founder and director
photo rings flatten from thick-white-shadow to thin-flat-border;
director cards become the shared Card component; all font-serif/
italic quote styling is dropped (Moderustic has no italic cut, so
italic text was rendering as browser-synthesized oblique).
EOF
)"
```

---

## Task 5: CTA section, and a final dead-import/dead-class sweep across the whole page

**Files:**
- Modify: `src/pages/About.tsx`

**Interfaces:**
- Consumes: `buttonVariants` from `../components/ui/button-variants` (new import).
- Produces: no new exports.

- [x] **Step 1: Flatten the CTA section**

Find:

```tsx
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-block p-1 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600"
                        >
                            <div className="bg-ivory rounded-xl custom-border p-6 sm:p-8 md:p-16 text-center">
                                <h2 className="text-3xl font-bold text-charcoal mb-6 font-serif">Start Your Journey with Us</h2>
                                <p className="text-slate-text mb-8 max-w-lg mx-auto">
                                    Discover the difference a premium notebook makes to your productivity and creativity.
                                </p>
                                <Link
                                    to="/brands"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-white font-bold rounded-xl shadow-lg hover:bg-charcoal-light hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                                >
                                    Explore Our Collection
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </motion.div>
```

Replace with:

```tsx
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="rounded-[4px] border border-border bg-paper p-6 sm:p-8 md:p-16 text-center"
                        >
                            <h2 className="text-3xl font-bold text-ink mb-6">Start Your Journey with Us</h2>
                            <p className="text-graphite mb-8 max-w-lg mx-auto">
                                Discover the difference a premium notebook makes to your productivity and creativity.
                            </p>
                            <Link to="/brands" className={buttonVariants({ variant: 'primary' })}>
                                Explore Our Collection
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </motion.div>
```

(Replaces the gradient-border-box pattern with a plain flat-bordered box, and promotes "Explore Our Collection" to the page's one primary crimson action.)

- [x] **Step 2: Add the `buttonVariants` import**

```tsx
import { buttonVariants } from '../components/ui/button-variants';
```

- [x] **Step 3: Sweep for leftover retired-font classes and stock colors**

(Task 1 already removed the `documentSvg`/`team1`/`team2`/`team3` imports, once it turned out that had to happen immediately rather than being deferred here — see that task's correction note.)

Run: `grep -n "font-serif\|font-handwriting\|italic" src/pages/About.tsx` — expect no matches. If anything remains, it's a spot this plan's tasks didn't fully cover — remove the class there too before continuing (every `font-serif`/`font-handwriting` usage must go, since both fonts are deleted from the codebase entirely; leaving the class would silently fall back to the next font in the stack rather than erroring).

Run: `grep -n "bg-amber-100\|border-4 border-white\|shadow-xl\|shadow-lg\|shadow-2xl" src/pages/About.tsx` — expect no matches (these were the literal-stock-color and heavy-shadow patterns this plan targeted across all 5 tasks).

- [x] **Step 4: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.
Run: `npx eslint src/pages/About.tsx` — expect no new errors.

Open the dev server and read through the whole page top to bottom at mobile and desktop widths: hero, heritage, quality, machinery, leadership, CTA — confirm no leftover gradients, stock-photo trio, placeholder boxes, animated connector, or serif/italic text anywhere, and that the bottom CTA button is crimson.

- [x] **Step 5: Commit**

```bash
git add src/pages/About.tsx
git commit -m "$(cat <<'EOF'
About: flatten CTA section, sweep for dead imports and retired-font classes

Per the approved visual redesign spec. The gradient-border CTA box
flattens to a plain bordered box with a crimson primary button,
matching the pattern used at the bottom of Landing and Contact.
Removes the now-unused documentSvg import and confirms no font-serif/
font-handwriting/italic usage remains anywhere on the page.
EOF
)"
```

---

## Post-plan state

After this plan lands: About matches the Modern Industrial system throughout — real photography instead of fake placeholders and stock photos, flat borders and sharp corners everywhere, one crimson primary action, and zero remaining serif/handwriting/gradient usage. Since `Landing.tsx` embeds `<About />` directly for its `/#about` anchor section, Landing's embedded About content improves automatically too — no separate change needed there. Contact is the last remaining page-level plan.
