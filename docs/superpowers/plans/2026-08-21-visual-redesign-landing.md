# Visual Redesign — Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Rebuild `src/pages/Landing.tsx` (and its two sub-components, `UnifiedFeaturesSection.tsx` and the product-lines carousel) to match the approved visual redesign spec's Landing section, consuming the Foundation plan's tokens and `Button`/`Card` primitives.

**Architecture:** Six independent changes to one page and its two dedicated sub-components — hero, logo-marquee section, the bento feature grid, the product-lines section, and the districts section. None of these five sections depend on each other's markup, so each is its own task with its own commit. Two files become dead code as a result (`Carousel.tsx`+`Carousel.css`, `glowing-cards.tsx`) and are deleted in the tasks that make them dead, exactly as flagged in the Foundation plan's "Post-plan state" note.

**Tech Stack:** Same as Foundation — React 19, TypeScript, Vite, Tailwind CSS v4, framer-motion (kept for the hero's slideshow crossfade and scroll-reveal fades — this plan does not touch those, only structure/color/layout).

**On "testing" in this plan:** Same as Foundation — no test runner in this repo. Verification per task is `tsc -b` + `npm run lint` clean, plus a manual check in the browser (rebuild + `vite preview`, per how Foundation was verified) confirming the section renders correctly at both mobile and desktop widths.

## Global Constraints

Copied verbatim from the design spec, plus what Foundation actually produced (verify these still hold — don't assume, they're restated here because this plan was written after Foundation shipped):

- Tokens available: `text-ink` / `bg-ink` (`#14181d`), `text-ink-light` / `bg-ink-light` (`#262c34`), `text-graphite` / `bg-graphite` (`#4a5560`), `text-crimson` / `bg-crimson` (`#b3122b`), `bg-crimson-dark` (hover), `bg-surface` (`#f7f7f5`), `bg-paper` (`#fdfffc`), `border-border` (`#e2e2e2`).
- `Button` (`src/components/ui/Button.tsx`) — for native `<button>` elements — and `buttonVariants` (`src/components/ui/button-variants.ts`) — a `cva` function returning a className string, for `<Link>` elements styled as buttons — both take `variant: 'primary' | 'filled' | 'outline'`. Crimson (`primary`) is reserved for exactly one primary action per page.
- `Card` (`src/components/ui/Card.tsx`) — flat 1px border, sharp 4px corners, `hover:border-ink`, no shadow, no hover-lift.
- Ananda font stays scoped to the footer only — the Landing pull-quote using it is cut, not re-fonted (this plan's Task 2).
- Motion: minimal, purposeful. The hero's photo crossfade and the page's existing scroll-triggered fade-ins are restrained enough to keep as-is; this plan only removes the glow orbs, the mouse-follow card glow, and the two scrolling marquees called out below.

---

## Task 1: Rebuild the hero — minimal, type-led

**Files:**
- Modify: `src/pages/Landing.tsx`

**Interfaces:**
- Consumes: `buttonVariants` from `../components/ui/button-variants` (new import); existing `currentSlide` state and `facilityImages` array (unchanged, still auto-advances every 4000ms via the existing `useEffect`).
- Produces: no new exports — `Landing` keeps its existing signature.

- [x] **Step 1: Replace the entire hero `<section>`**

In `src/pages/Landing.tsx`, replace everything from the opening comment `{/* ===== TEMPORARY HERO SECTION (Testing) ===== */}` through the closing `{/* ===== END TEMPORARY HERO SECTION ===== */}` comment (the full hero section, both duplicate "TEMPORARY" comment lines, the desktop full-bleed background block, the content grid with mobile/desktop branching, and the accent-glow blocks) with:

```tsx
            {/* ===== Hero ===== */}
            <section className="relative w-full bg-paper py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[3fr_2fr]">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center lg:text-left"
                        >
                            <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
                                Premium Notebooks.
                                <br />
                                Crafted with Purpose.
                            </h1>
                            <div className="mx-auto mt-6 h-0.5 w-16 bg-crimson lg:mx-0" />
                            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-graphite md:text-xl">
                                From classrooms to boardrooms, quality stationery that inspires
                                creativity and supports your every written word.
                            </p>
                            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                                <Link to="/products" className={buttonVariants({ variant: 'primary' })}>
                                    Explore Products
                                </Link>
                                <Link to="/#about" className={buttonVariants({ variant: 'outline' })}>
                                    Learn About Us
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[4px] border border-border lg:max-w-none"
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={`hero-${currentSlide}`}
                                    src={facilityImages[currentSlide].src}
                                    alt={facilityImages[currentSlide].label}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            </AnimatePresence>
                            <div className="absolute bottom-4 left-4 bg-ink/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-paper">
                                {facilityImages[currentSlide].label}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
```

This drops the gradient-text headline, the dual desktop-background/mobile-card branching, the animated glow-orb blurs, and the backdrop-blur label pill — replacing the label with a solid `bg-ink/80` chip. The facility slideshow keeps its exact existing cycling behavior (same `facilityImages` array, same `currentSlide` state, same 4-second interval already defined earlier in the component) — only its container shrunk from full-bleed background to a bordered inset image.

- [x] **Step 2: Add the `buttonVariants` import**

Near the top of `src/pages/Landing.tsx`, alongside the existing `import Carousel from '../components/ui/Carousel';` line, add:

```tsx
import { buttonVariants } from '../components/ui/button-variants';
```

(Leave the `Carousel` import in place for now — Task 4 removes it.)

- [x] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server (desktop width): confirm the headline reads in solid ink (no gradient), a short crimson rule sits under it, "Explore Products" is a solid crimson button and "Learn About Us" is an ink-outlined button, and the facility photo appears as a bordered inset on the right that crossfades between images every ~4 seconds. Resize to mobile: confirm the layout stacks (text above photo) and stays readable.

- [x] **Step 4: Commit**

```bash
git add src/pages/Landing.tsx
git commit -m "$(cat <<'EOF'
Rebuild Landing hero: minimal type-led, ink headline, inset photo

Per the approved visual redesign spec (Landing hero option C). Drops
the gradient-text headline, glow orbs, and full-bleed photo background
in favor of a plain-paper hero where the facility-photo slideshow
becomes a small supporting inset instead of the dominant visual. The
slideshow itself keeps its existing auto-cycling behavior unchanged.
EOF
)"
```

---

## Task 2: Restyle the logo marquee section, cut the Ananda pull-quote

**Files:**
- Modify: `src/pages/Landing.tsx`

**Interfaces:**
- Consumes: existing `Marquee` import (unwrapped `react-fast-marquee` default) and `logos` array — both unchanged.
- Produces: no new exports.

- [x] **Step 1: Remove the pull-quote block, keep and restyle the marquee**

Find the `{/* ===== LOGO MARQUEE SECTION ===== */}` section. Replace the whole section (from that comment through the closing `</section>`, which currently contains the decorative quote-mark background div, the Ananda-font italic pull-quote block, and the `<Marquee>`) with:

```tsx
            {/* ===== LOGO MARQUEE SECTION ===== */}
            <section className="w-full bg-paper py-12 md:py-20">
                <Marquee speed={30} className="py-2">
                    {logos.map((logo, index) => (
                        <div key={index} className="mx-8 w-32 md:mx-20 md:w-54">
                            <img src={logo.img} alt={logo.name} />
                        </div>
                    ))}
                </Marquee>
            </section>
```

This removes the decorative giant quote-mark watermark and the Nepali philosophy pull-quote (Ananda's only other usage besides the footer — cut per the spec, not re-fonted), and gives the marquee an explicit, slower `speed={30}` (the library's default is 50) instead of the previous glass/gradient-heavy framing.

- [x] **Step 2: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm the 4 brand logos scroll past at a visibly slower, steady pace, with no leftover quote-mark decoration or Nepali text above them.

- [x] **Step 3: Commit**

```bash
git add src/pages/Landing.tsx
git commit -m "$(cat <<'EOF'
Cut Landing's Ananda pull-quote, slow the logo marquee

The pull-quote was a second use of the Ananda font beyond the one
place it's permitted (the footer company name) and was redundant with
the hero and About's "Rooted in Heritage" copy. The brand-logo marquee
stays, restyled with an explicit slower speed and no glass framing.
EOF
)"
```

---

## Task 3: Rebuild the bento feature grid — strip glow, recolor to ink/graphite/surface

**Files:**
- Modify: `src/components/layout/UnifiedFeaturesSection.tsx`
- Delete: `src/components/lightswind/glowing-cards.tsx`

**Interfaces:**
- Consumes: `Card` from `../ui/Card` (new import); `lucide-react` icons (existing: `Leaf`, `Recycle`, `GraduationCap`, `Sun`, `Sprout` — unchanged).
- Produces: no new exports — `UnifiedFeaturesSection`'s default export signature is unchanged, still consumed by `Landing.tsx` with no prop changes.

- [x] **Step 1: Replace the imports**

In `src/components/layout/UnifiedFeaturesSection.tsx`, replace:

```tsx
import { GlowingCards, GlowingCard } from '../lightswind/glowing-cards';
```

with:

```tsx
import { Card } from '../ui/Card';
```

- [x] **Step 2: Replace the `<GlowingCards>` wrapper and all 7 `<GlowingCard>` children**

Replace the whole block from `<GlowingCards` through its matching `</GlowingCards>` with:

```tsx
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-6 auto-rows-[minmax(140px,auto)] md:auto-rows-[minmax(200px,auto)]">
                    {/* --- Row 1: Original Features --- */}

                    {/* Feature 1: Quality Assured */}
                    <Card className="p-6 md:p-8">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[4px] bg-surface md:mb-6 md:h-14 md:w-14">
                            <svg className="h-5 w-5 text-ink md:h-7 md:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-ink md:mb-3 md:text-xl">
                            Quality Assured
                        </h3>
                        <p className="text-xs leading-relaxed text-graphite md:text-sm">
                            Every notebook undergoes rigorous quality checks. From paper weight to binding strength, we ensure consistency.
                        </p>
                    </Card>

                    {/* Feature 2: Wide Selection */}
                    <Card className="p-6 md:p-8">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[4px] bg-surface md:mb-6 md:h-14 md:w-14">
                            <svg className="h-5 w-5 text-ink md:h-7 md:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-ink md:mb-3 md:text-xl">
                            Wide Selection
                        </h3>
                        <p className="text-xs leading-relaxed text-graphite md:text-sm">
                            Multiple brands, sizes, and specifications to match your exact requirements. Academic, professional, or everyday use.
                        </p>
                    </Card>

                    {/* Feature 3: Made in Nepal */}
                    <Card className="col-span-1 p-6 sm:col-span-2 md:col-span-1 md:p-8">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[4px] bg-surface md:mb-6 md:h-14 md:w-14">
                            <svg className="h-5 w-5 text-ink md:h-7 md:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-ink md:mb-3 md:text-xl">
                            Made in Nepal
                        </h3>
                        <p className="text-xs leading-relaxed text-graphite md:text-sm">
                            Proudly manufactured in Nepal, supporting local industry and craftsmanship while serving customers nationwide.
                        </p>
                    </Card>

                    {/* --- Row 2 & 3: Quality Section Items --- */}

                    {/* Quality 1: Eco-Conscious (Large 2x2) */}
                    <Card className="relative hidden overflow-hidden p-6 sm:p-8 md:col-span-2 md:row-span-2 md:block md:p-14">
                        <div className="relative z-10 flex h-full flex-col justify-between">
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[4px] bg-surface text-ink">
                                <Leaf className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-ink md:mb-4 md:text-3xl">Eco-Conscious Sourcing</h3>
                                <p className="max-w-md text-sm leading-relaxed text-graphite md:text-lg">
                                    We source our paper from certified sustainable forests. Every notebook you buy contributes to a greener, healthier planet for future generations.
                                </p>
                            </div>
                        </div>
                        <Sprout className="absolute -bottom-10 -right-10 h-64 w-64 text-surface" />
                    </Card>

                    {/* Quality 2: Recyclable (Tall 1x2) */}
                    <Card className="hidden flex-col p-6 sm:p-8 md:row-span-2 md:flex md:h-full md:p-10">
                        <div className="mb-auto flex h-14 w-14 items-center justify-center rounded-[4px] bg-surface text-ink">
                            <Recycle className="h-7 w-7" />
                        </div>
                        <div className="mt-4 md:mt-8">
                            <h3 className="mb-1 text-lg font-bold text-ink md:mb-2 md:text-2xl">100% Recyclable</h3>
                            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-graphite md:mb-4">Sustainability First</p>
                            <p className="text-sm text-graphite md:text-base">
                                Closing the loop on waste. Our materials are chosen to be fully recyclable.
                            </p>
                        </div>
                    </Card>

                    {/* --- Row 4: Final Quality Items --- */}

                    {/* Quality 3: Premium Finish (Wide 2x1) */}
                    <Card className="hidden flex-col items-center gap-4 p-6 sm:p-8 md:col-span-2 md:flex md:flex-row md:gap-8 md:p-12">
                        <div className="flex-1">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="rounded-[4px] bg-surface p-2 text-ink">
                                    <GraduationCap className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-bold text-ink md:text-2xl">Premium Finish</h3>
                            </div>
                            <p className="text-sm leading-relaxed text-graphite md:text-base">
                                Experience the smoothness of high-GSM paper designed for bleed-resistance. Perfect for fountain pens, gel pens, and pencils alike.
                            </p>
                        </div>
                        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-[4px] border border-border md:h-full md:w-1/3">
                            <span className="font-mono text-xs uppercase tracking-widest text-graphite">Smooth Texture</span>
                        </div>
                    </Card>

                    {/* Quality 4: Whiter & Brighter (Standard 1x1) */}
                    <Card className="hidden p-6 sm:p-8 md:block md:p-10">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-[4px] bg-surface text-ink">
                            <Sun className="h-7 w-7" />
                        </div>
                        <h3 className="mb-1 text-lg font-bold text-ink md:mb-2 md:text-2xl">Whiter & Brighter</h3>
                        <p className="text-sm text-graphite md:text-base">
                            High brightness for high contrast. Your notes stay legible and vivid.
                        </p>
                    </Card>
                </div>
```

This preserves the exact same asymmetric mosaic sizing (2×2 feature card, tall card, wide card, three standard cards, the same `hidden md:...` breakpoints that hide the 4 "quality" cards below the fold on mobile) — only the color treatment changes: every card is now `Card` (flat paper background, 1px border, `hover:border-ink`, no shadow), every icon chip is a neutral `bg-surface` square instead of a per-feature bespoke color, and the two previously dark-filled "hero" cards (Eco-Conscious, Premium Finish) are now paper-background like every other card — the asymmetric *size* carries the visual rhythm, not a color split.

- [x] **Step 3: Delete the now-dead `glowing-cards.tsx`**

Run: `grep -rn "glowing-cards\|GlowingCards\|GlowingCard" src/` — expected: no matches (confirms Step 2 removed the only usage).

```bash
rm src/components/lightswind/glowing-cards.tsx
```

- [x] **Step 4: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success (confirms nothing else imported `glowing-cards.tsx`).

Open the dev server at desktop width: confirm all 7 cards render in the same asymmetric grid layout as before, all with flat borders on a paper background (no glow, no per-card color), and that hovering a card changes its border to ink with no lift/shadow. Check mobile width: confirm only the 3 standard cards show (the 4 `hidden md:...` cards stay hidden below `md`), matching the original responsive behavior.

- [x] **Step 5: Commit**

```bash
git add src/components/layout/UnifiedFeaturesSection.tsx
git add -u src/components/lightswind/glowing-cards.tsx
git commit -m "$(cat <<'EOF'
Rebuild bento feature grid: keep asymmetric layout, drop glow + colors

Per the approved visual redesign spec: the 7-card mosaic (2x2 feature,
tall card, wide card, 3 standard cards) is unchanged, but every card
is now the shared flat-bordered Card component instead of
GlowingCard's mouse-follow glow effect, and every per-card bespoke
color (amber/teal/indigo/charcoal-fill/brand-light-fill) is gone in
favor of ink/graphite/surface only. glowing-cards.tsx is deleted --
its only purpose, the glow mechanism, no longer exists anywhere.
EOF
)"
```

---

## Task 4: Replace the product-lines carousel with a static grid

**Files:**
- Modify: `src/pages/Landing.tsx`
- Delete: `src/components/ui/Carousel.tsx`, `src/components/ui/Carousel.css`

**Interfaces:**
- Consumes: `Card` from `../components/ui/Card` (new import); existing `productLines` array (modified — see Step 2).
- Produces: no new exports.

- [x] **Step 1: Replace the carousel section**

Find the `{/* Product Lines Preview */}` section. It currently opens with `<section className="py-12 md:py-24 bg-ivory w-full hidden md:block">` — note the `hidden md:block`, which is why this section is invisible on mobile today. Replace the entire section (through its closing `</section>`) with:

```tsx
            {/* Product Lines Preview */}
            <section className="w-full bg-paper py-12 md:py-24">
                <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between"
                    >
                        <div>
                            <h2 className="mb-4 text-3xl font-bold text-ink md:text-4xl">
                                Our Product Lines
                            </h2>
                            <p className="max-w-xl text-lg text-graphite">
                                Four distinct brands designed to meet specific needs
                            </p>
                        </div>
                        <Link
                            to="/products"
                            className="mt-6 inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-crimson md:mt-0"
                        >
                            View all products
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                        {productLines.map((line) => (
                            <Link key={line.name} to={line.href}>
                                <Card className="flex h-full flex-col items-center gap-4 p-6 text-center">
                                    <img src={line.image} alt={line.name} className="h-16 w-auto object-contain" />
                                    <div>
                                        <h3 className="font-bold text-ink">{line.name}</h3>
                                        <p className="mt-1 text-sm text-graphite">{line.tagline}</p>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
```

This section now renders at every breakpoint (the `hidden md:block` restriction is gone) as a 2-column grid on mobile and a 4-column grid from `lg` up, replacing the drag/autoplay/3D-rotate carousel with a plain grid of flat-bordered cards.

- [x] **Step 2: Drop the unused `color` field from `productLines`**

Find the `productLines` array (near the bottom of the file). Each entry has a `color:` property (e.g. `color: '#b45309'`) that only the old carousel consumed for its `borderTop` styling — the new grid doesn't read it. Remove the `color:` line from all 4 entries, leaving `name`, `tagline`, `href`, and `image`.

- [x] **Step 3: Remove the now-unused `Carousel` import**

Delete the line:

```tsx
import Carousel from '../components/ui/Carousel';
```

Add, alongside the `buttonVariants` import from Task 1:

```tsx
import { Card } from '../components/ui/Card';
```

- [x] **Step 4: Delete the now-dead `Carousel.tsx` and its stylesheet**

Run: `grep -rn "components/ui/Carousel\b" src/` — expected: no matches.

```bash
rm src/components/ui/Carousel.tsx src/components/ui/Carousel.css
```

- [x] **Step 5: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server at mobile width: confirm the "Our Product Lines" section now appears (it was previously invisible below `md`), showing a 2-column grid of the 4 brand cards. At desktop width: confirm a 4-column grid, each card flat-bordered with a hover border-color change, no drag/autoplay behavior.

- [x] **Step 6: Commit**

```bash
git add src/pages/Landing.tsx
git add -u src/components/ui/Carousel.tsx src/components/ui/Carousel.css
git commit -m "$(cat <<'EOF'
Replace product-lines carousel with a static grid

Per the approved visual redesign spec: drops the draggable/3D-rotate/
autoplay carousel for a plain flat-bordered grid, matching the
product-card visual language. Also fixes an existing bug -- the
carousel section was hidden md:block, so mobile users never saw this
section at all; the static grid renders identically on every
breakpoint. Carousel.tsx and its stylesheet are deleted -- nothing
else in the codebase imports them.
EOF
)"
```

---

## Task 5: Cut the districts marquees, show the static summary on every breakpoint

**Files:**
- Modify: `src/pages/Landing.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: no new exports.

**Correction found during execution:** this task originally planned to leave the now-unused `distributionDistricts` array in place as out-of-scope cleanup. That doesn't work — this project's `tsconfig` has `noUnusedLocals` enabled, so an unused top-level `const` array fails the build (`TS6133`), not just lint. The array must be deleted in this same task for the build to stay green; Step 1 below includes that deletion.

- [x] **Step 1: Remove the two scrolling marquees, unhide the static summary card**

Find the `{/* Districts Display - Responsive Container */}` div. It currently contains a `{/* Mobile Compact Description */}` block wrapped in `md:hidden`, and a `{/* Desktop Marquee Layout (hidden on mobile) */}` block wrapped in `hidden md:block` containing the two gradient-edge `<Marquee>` rows. Replace the whole `<div className="relative">...</div>` (from `{/* Districts Display - Responsive Container */}` through its matching closing `</div>`) with:

```tsx
                {/* Districts Summary */}
                <div className="px-4 sm:px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-[4px] border border-border bg-paper p-8 text-center shadow-none"
                    >
                        <div className="flex h-16 w-16 items-center justify-center rounded-[4px] bg-surface text-ink">
                            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="mb-2 text-xl font-bold text-ink">Nationwide Coverage</h3>
                            <p className="leading-relaxed text-graphite">
                                We are proud to distribute our premium notebooks to every corner of Nepal, reaching students and professionals across all <strong className="text-ink">77 districts</strong>.
                            </p>
                        </div>
                        <div className="h-px w-full bg-border" />
                        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                            <span className="flex items-center gap-2 text-sm font-medium text-graphite">
                                <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                                Mechi to Mahakali
                            </span>
                            <span className="flex items-center gap-2 text-sm font-medium text-graphite">
                                <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                                Himal to Terai
                            </span>
                        </div>
                    </motion.div>
                </div>
```

This is the same static card that previously only rendered on mobile (`md:hidden`), now shown at every breakpoint, restyled flat (ink/graphite/crimson/border instead of amber/brand-deep gradients), replacing both scrolling `<Marquee>` rows entirely.

- [x] **Step 2: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server at desktop width: confirm the "Distributing Nationwide" section now shows the static "Nationwide Coverage" card (no scrolling district-name pills) — this is a change from before, where desktop showed the marquees and only mobile showed this card. Check mobile width: confirm the same card, matching its pre-existing mobile appearance but restyled flat.

- [x] **Step 3: Commit**

```bash
git add src/pages/Landing.tsx
git commit -m "$(cat <<'EOF'
Cut the districts marquees, show the static summary everywhere

Per the approved visual redesign spec: the two scrolling rows of ~30
district names are dropped. The static "Nationwide Coverage" card
that already existed for mobile now renders at every breakpoint
instead, restyled flat (ink/graphite/crimson replace the amber/teal
gradients). The distributionDistricts data array is left in place --
it's unused now but removing it is out of scope for this change.
EOF
)"
```

---

## Task 6: Remove stale "temporary hero" comments and do a full-page pass

**Files:**
- Modify: `src/pages/Landing.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: nothing new — cleanup only.

- [x] **Step 1: Confirm no leftover "TEMPORARY" markers**

Run: `grep -n "TEMPORARY" src/pages/Landing.tsx` — expected: no matches (Task 1 already replaced the whole hero section those comments were wrapping, so this should already be clean; this step exists to confirm rather than to make a change).

If it finds a match, remove that stray comment line — it would mean a leftover fragment from the old hero wasn't fully replaced in Task 1.

- [x] **Step 2: Full-page visual pass**

Run: `npm run build`, then open the dev server and walk the whole Landing page top to bottom at both mobile and desktop widths. Confirm:
- Hero → logo marquee → bento feature grid → product-lines grid → stats section → districts summary → embedded About section, in that order, with no leftover amber/teal/gradient/backdrop-blur styling anywhere above the embedded `<About />` (the embedded About's own styling is out of scope — that's the About page-level plan).
- The Stats section (`CountUp` numbers) needs no code changes — it already uses `text-charcoal`/`text-slate-text`, which the Foundation plan's token retarget already recolored to ink/graphite. Confirm visually that the 4 stat numbers and labels read in ink/graphite, not the old navy/gray.
- No console errors, no broken images, no leftover references to deleted files.

- [x] **Step 3: Commit (only if Step 1 found something to fix)**

```bash
git add src/pages/Landing.tsx
git commit -m "Clean up stray hero comment left over from the redesign"
```

If Step 1 found nothing, skip this commit — there's nothing to commit.

---

## Post-plan state

After this plan lands: Landing matches the approved spec in full. `Carousel.tsx`/`Carousel.css` and `glowing-cards.tsx` are deleted (both were only ever used here). The embedded `<About />` at the bottom of Landing still renders the pre-redesign About page — that's expected and gets addressed by the About page-level plan, which will automatically improve this embedded section too since it's the same component.
