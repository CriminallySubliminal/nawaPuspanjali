# Visual Redesign — ProductDetail Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Bring `src/pages/ProductDetail.tsx` in line with the Modern Industrial system — flat borders and sharp corners instead of large rounded corners and shadows, the "Inquire" CTA promoted to the page's one primary crimson action, and two small motion cleanups (an infinite pulsing ripple dropped, the ruling zoom modal's backdrop-blur chrome flattened).

**Architecture:** Per the approved design spec, this page needs no either/or decisions — it's a single mechanical pass across one file, since every region (cover image, spec list, ruling gallery, zoom modal) gets the same kind of treatment (round → sharp, shadow → border, stock Tailwind colors → tokens). One task, several steps, one verification at the end.

**Tech Stack:** Same as Foundation/Landing/Products — React 19, TypeScript, Vite, Tailwind CSS v4, framer-motion, React Router v6.

**On "testing" in this plan:** Same as prior plans — no test runner in this repo. Verification is `tsc -b` + `npm run lint` clean, plus a manual check in the browser (product detail page, ruling zoom modal, hover states) at both mobile and desktop widths.

## Global Constraints

- Tokens: `text-ink`/`bg-ink` (`#14181d`), `text-graphite`/`bg-graphite` (`#4a5560`), `text-crimson`/`bg-crimson` (`#b3122b`), `bg-surface` (`#f7f7f5`), `bg-paper` (`#fdfffc`), `border-border` (`#e2e2e2`).
- `Card` (`src/components/ui/Card.tsx`) — flat 1px border, sharp 4px corners, `hover:border-ink`, no shadow, no hover-lift.
- `buttonVariants` (`src/components/ui/button-variants.ts`) — `variant: 'primary' | 'filled' | 'outline'`. Crimson (`primary`) is reserved for exactly one primary action per page — on this page, that's "Inquire About This Product" (the design spec names this exact button as the canonical example).
- **Important finding for this task:** several colors on this page use literal Tailwind stock classes (`bg-amber-100`, `text-amber-700`, `text-amber-800`) that are **not** covered by the Foundation token retarget — Foundation only retargeted `amber-400` through `amber-700` as *custom* CSS variables, and `amber-100`/`amber-800` were never part of that custom set, so they still resolve to Tailwind's real stock pale-yellow/dark-amber colors today. These need explicit fixing in this plan, unlike most other pages where the Foundation retarget already fixed inherited colors for free.

---

## Task 1: Flatten ProductDetail — sharp corners, flat borders, tokens, motion cleanup

**Files:**
- Modify: `src/pages/ProductDetail.tsx`

**Interfaces:**
- Consumes: `buttonVariants` from `../components/ui/button-variants` (new import); `Card` from `../components/ui/Card` (new import).
- Produces: no new exports — `ProductDetail` keeps its existing signature.

- [x] **Step 1: Breadcrumb section and cover image**

Find:

```tsx
        <div className="min-h-screen bg-ivory">
            <section className="py-8 bg-white border-b border-warm-gray">
```

Replace with:

```tsx
        <div className="min-h-screen bg-paper">
            <section className="py-8 bg-paper border-b border-border">
```

Find the cover-image container:

```tsx
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
```

Replace with:

```tsx
                                <div className="aspect-[3/4] overflow-hidden rounded-[4px] border border-border">
```

- [x] **Step 2: Brand badge and size badge — fix the un-retargeted stock Tailwind colors**

Find:

```tsx
                                <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
                                    {brand?.name}
                                </span>
```

Replace with:

```tsx
                                <span className="inline-block bg-surface text-ink text-xs font-bold px-4 py-1.5 rounded-[4px] uppercase tracking-widest mb-4">
                                    {brand?.name}
                                </span>
```

In `SizeBadgeWithPopover`, find:

```tsx
            <span className="text-sm font-bold text-charcoal bg-ivory px-3 py-1 rounded-lg border border-warm-gray-dark/20 shadow-sm cursor-help block">
```

Replace with:

```tsx
            <span className="text-sm font-bold text-ink bg-paper px-3 py-1 rounded-[4px] border border-border cursor-help block">
```

(The popover tooltip itself — `bg-charcoal text-ivory ... rounded-none` — already resolves to ink/paper via the Foundation retarget and is already sharp-cornered; leave it as-is.)

- [x] **Step 3: Ruling info button — drop the infinite pulse, fix stock colors**

Find:

```tsx
                                        <button
                                            onClick={scrollToRulings}
                                            className="relative ml-1 w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold hover:bg-amber-200 transition-colors cursor-pointer flex-shrink-0"
                                            title="View ruling samples" aria-label="View ruling samples"
                                        >
                                            <span className="relative z-10">i</span>
                                            <span className="absolute inset-0 rounded-full bg-red-800/50 animate-[ripple_2s_ease-out_infinite]" />
                                        </button>
```

Replace with:

```tsx
                                        <button
                                            onClick={scrollToRulings}
                                            className="ml-1 w-6 h-6 rounded-[4px] bg-surface text-ink flex items-center justify-center text-xs font-bold hover:bg-border transition-colors cursor-pointer flex-shrink-0"
                                            title="View ruling samples" aria-label="View ruling samples"
                                        >
                                            i
                                        </button>
```

This drops the always-looping decorative ripple entirely — the hover tooltip and click-to-scroll behavior are unchanged, just without the infinite animation, per "minimal, purposeful motion."

- [x] **Step 4: Price color and the "Inquire" CTA**

Find:

```tsx
                                        <span className="text-base font-bold text-amber-700">MRP Rs. {product.mrp}</span>
```

Replace with:

```tsx
                                        <span className="text-base font-bold text-crimson">MRP Rs. {product.mrp}</span>
```

Find the CTA button:

```tsx
                            <div className="flex flex-col gap-3 mt-35">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-3 bg-charcoal text-white py-3.5 rounded-xl font-bold hover:bg-charcoal-light transition-all shadow-medium"
                                >
```

Replace with:

```tsx
                            <div className="flex flex-col gap-3 mt-35">
                                <Link to="/contact" className={buttonVariants({ variant: 'primary' })}>
```

This drops the custom `py-3.5` in favor of `buttonVariants`' standard `py-3` — matching every other button in the redesign (Landing's hero/product-lines CTAs, Products' filter toggle) rather than special-casing this one button's padding. Note: don't try to override padding via a second `className` prop passed into `buttonVariants(...)` either — `cva` merges extra classes with plain `clsx`, not `tailwind-merge` (confirmed by reading `node_modules/class-variance-authority/dist/index.mjs`), so an appended `py-3.5` would just concatenate alongside the base `py-3` with the winner decided by CSS source order, not intent. If a button ever needs a one-off size, wrap it in `cn(buttonVariants({variant}), 'py-3.5')` instead (which `Button.tsx` already does internally) — but that's not needed here.

Add the import near the top of the file, alongside the other component imports:

```tsx
import { buttonVariants } from '../components/ui/button-variants';
```

- [x] **Step 5: Ruling gallery cards**

Find:

```tsx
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
```

Replace with:

```tsx
                                        className="rounded-[4px] border border-border bg-paper p-3 overflow-hidden transition-colors duration-200 hover:border-ink"
                                    >
                                        <div
                                            className="aspect-square w-full overflow-hidden rounded-[4px] bg-surface cursor-pointer"
                                            onClick={() => setSelectedRuling({ name: ruling.name, image: rulingImage })}
                                        >
                                            <img
                                                src={rulingImage}
                                                alt={`${ruling.name} ruling`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="py-3 text-center">
                                            <h3 className="text-sm font-bold text-ink">{ruling.name}</h3>
                                        </div>
```

(This drops the image zoom-on-hover scale effect and the shadow-on-hover, replacing both with the same flat border-color-change hover treatment as every other card in the redesign. The outer `motion.div`'s `className` attribute is the only thing changing here — its `key`/`initial`/`whileInView`/`transition` props above it are untouched.)

- [x] **Step 6: Zoom modal**

Find:

```tsx
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/90 backdrop-blur-sm"
```

Replace with:

```tsx
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/90"
```

Find:

```tsx
                            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
```

Replace with:

```tsx
                            className="relative max-w-4xl w-full bg-paper rounded-[4px] overflow-hidden border border-border"
```

Find:

```tsx
                                className="absolute top-4 right-4 p-2 bg-charcoal/10 hover:bg-charcoal/20 rounded-full transition-colors z-10"
```

Replace with:

```tsx
                                className="absolute top-4 right-4 p-2 bg-ink/10 hover:bg-ink/20 rounded-[4px] transition-colors z-10"
```

Find:

```tsx
                            <div className="p-6 bg-white border-t border-warm-gray flex justify-between items-center">
```

Replace with:

```tsx
                            <div className="p-6 bg-paper border-t border-border flex justify-between items-center">
```

This replaces the backdrop-blur chrome with a solid ink overlay (per the design spec's explicit call for this page: "restyled with a sharp-cornered frame and a solid ink overlay instead of the current backdrop-blur chrome") and flattens the modal's corners/shadow to match every other surface in the redesign.

- [x] **Step 7: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.
Run: `npx eslint src/pages/ProductDetail.tsx` — expect no new errors (this file wasn't in Foundation's original pre-existing-error list, so any error here would be newly introduced — fix it before continuing).

Open the dev server on a product detail page (e.g. `/notebooks/<any-slug>`):
- Confirm the cover image has a thin border and sharp corners, not a large rounded corner.
- Confirm the brand badge and size badges read in ink/surface tones, not pale yellow.
- Confirm the ruling info "i" button no longer has a pulsing ring animation, and its hover tooltip/scroll-to-rulings behavior still works.
- Confirm "Inquire About This Product" is now a solid crimson button.
- Confirm the ruling gallery cards are flat-bordered with no shadow, and clicking one still opens the zoom modal.
- Confirm the zoom modal has a solid dark ink backdrop (no blur), sharp-cornered white/paper panel, and its close button and outside-click-to-close still work.

- [x] **Step 8: Commit**

```bash
git add src/pages/ProductDetail.tsx
git commit -m "$(cat <<'EOF'
Flatten ProductDetail: sharp corners, flat borders, crimson CTA

Per the approved visual redesign spec -- this page needed no
either/or decisions, just the mechanical pass: rounded-2xl/3xl and
shadows become flat 1px borders with rounded-[4px] corners, the
"Inquire About This Product" button becomes the page's one primary
crimson action, and several colors that Foundation's token retarget
didn't cover (literal Tailwind bg-amber-100/text-amber-700/
text-amber-800, not the site's custom amber-* tokens) are fixed to
ink/surface/crimson directly. Also drops the ruling info button's
infinite pulsing ripple and the ruling-card image zoom-on-hover, and
replaces the zoom modal's backdrop-blur chrome with a solid ink
overlay, per "minimal, purposeful motion."
EOF
)"
```

---

## Post-plan state

After this plan lands: ProductDetail matches the flat/sharp/token system used everywhere else in the redesign, with one crimson primary action. This was the lightest of the five page plans — no structural changes, no new components. About and Contact are the two remaining page-level plans.
