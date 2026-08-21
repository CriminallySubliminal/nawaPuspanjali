# Visual Redesign — Products Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Rebuild `src/pages/Products.tsx`'s filter UI from a horizontal-scroll brand-pill row + glassmorphic type/size panel into a single persistent filter panel (sidebar on desktop, slide-in sheet on mobile), unify the results grid to one consistent layout, and restyle `NotebookCard.tsx` to match the flat-bordered card system.

**Architecture:** Two tasks. Task 1 replaces the filter UI and the results grid together, in one step — they turn out to share a single `grid-cols-[240px_1fr]` layout wrapper in the new design (sidebar in one column, results in the other), so they can't be split into separately-compiling tasks the way Landing's independent sections could be; every other piece of selection state and URL-sync logic (`useSearchParams`, `selectedBrandSlug`/`selectedTypeSlug`/`selectedSizeSlug` state, the `useEffect`s that derive `availableTypes`/`availableSizes`) stays exactly as it is — only the JSX changes, plus the scroll-arrow logic that only the old horizontal-scroll row needed gets deleted as dead code. Task 2 is a self-contained restyle of `NotebookCard.tsx`, independently testable from Task 1.

**Tech Stack:** Same as Foundation/Landing — React 19, TypeScript, Vite, Tailwind CSS v4, framer-motion, React Router v6 (`useSearchParams`).

**On "testing" in this plan:** Same as Foundation/Landing — no test runner in this repo. Verification per task is `tsc -b` + `npm run lint` clean, plus a manual check in the browser confirming filtering still works (URL updates, results update) at both mobile and desktop widths.

## Global Constraints

Copied verbatim from the design spec and what Foundation/Landing actually produced:

- Tokens: `text-ink`/`bg-ink` (`#14181d`), `text-graphite`/`bg-graphite` (`#4a5560`), `text-crimson`/`bg-crimson` (`#b3122b`), `bg-surface` (`#f7f7f5`), `bg-paper` (`#fdfffc`), `border-border` (`#e2e2e2`).
- `Card` (`src/components/ui/Card.tsx`) — flat 1px border, sharp 4px corners, `hover:border-ink`, no shadow, no hover-lift. `NotebookCard` (Task 2) wraps content in `Card` instead of hand-rolled classes.
- `buttonVariants` (`src/components/ui/button-variants.ts`) — `variant: 'primary' | 'filled' | 'outline'`.
- Catalog types, all exported from `src/data/catalog.ts`: `Brand { slug, name, paper, description }`, `NotebookType { slug, name, description }`, `SizeSpec { slug, name, width, height, unit, displayOrder }`, `Product`.
- The mobile filter sheet reuses the same plain-CSS slide-in mechanics as `src/components/layout/MobileNav.tsx` (fixed backdrop + fixed panel with `translate-x` transition) — not a new animation system, and not a shared component with `MobileNav` (different content, different trigger; duplicating ~15 lines of slide-in scaffolding is simpler than generalizing a `Sheet` primitive for a single other consumer).

---

## Task 1: Rebuild the filter UI and results grid together

**Files:**
- Create: `src/components/notebook/FilterPanel.tsx`
- Modify: `src/pages/Products.tsx`

**Interfaces:**
- Consumes: `Brand`, `NotebookType`, `SizeSpec` types from `../../data/catalog` (in `FilterPanel.tsx`); `cn` from `../../lib/utils`; `NotebookCard` (existing import, unchanged signature until Task 2).
- Produces: `FilterPanel` — props `{ brands: Brand[]; selectedBrandSlug: string | null; onSelectBrand: (slug: string) => void; availableTypes: NotebookType[]; selectedTypeSlug: string | null; onSelectType: (slug: string) => void; availableSizes: SizeSpec[]; selectedSizeSlug: string | null; onSelectSize: (slug: string) => void }` — exported from `src/components/notebook/FilterPanel.tsx`, consumed twice by `Products.tsx` (once in the desktop sidebar, once in the mobile sheet) with the same props both times.

- [x] **Step 1: Write `FilterPanel.tsx`**

```tsx
import { cn } from '../../lib/utils';
import type { Brand, NotebookType, SizeSpec } from '../../data/catalog';

interface FilterPanelProps {
    brands: Brand[];
    selectedBrandSlug: string | null;
    onSelectBrand: (slug: string) => void;
    availableTypes: NotebookType[];
    selectedTypeSlug: string | null;
    onSelectType: (slug: string) => void;
    availableSizes: SizeSpec[];
    selectedSizeSlug: string | null;
    onSelectSize: (slug: string) => void;
}

function filterOptionClass(selected: boolean) {
    return cn(
        'rounded-[4px] border px-3 py-1.5 text-left text-sm font-semibold transition-colors',
        selected ? 'border-ink bg-ink text-paper' : 'border-border bg-paper text-ink hover:border-ink'
    );
}

export function FilterPanel({
    brands,
    selectedBrandSlug,
    onSelectBrand,
    availableTypes,
    selectedTypeSlug,
    onSelectType,
    availableSizes,
    selectedSizeSlug,
    onSelectSize,
}: FilterPanelProps) {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-graphite">Brand</h3>
                <div className="flex flex-col gap-2">
                    {brands.map((brand) => (
                        <button
                            key={brand.slug}
                            type="button"
                            onClick={() => onSelectBrand(brand.slug)}
                            className={filterOptionClass(selectedBrandSlug === brand.slug)}
                        >
                            {brand.name}
                        </button>
                    ))}
                </div>
            </div>

            {availableTypes.length > 0 && (
                <div>
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-graphite">Type</h3>
                    <div className="flex flex-wrap gap-2">
                        {availableTypes.map((type) => (
                            <button
                                key={type.slug}
                                type="button"
                                onClick={() => onSelectType(type.slug)}
                                className={filterOptionClass(selectedTypeSlug === type.slug)}
                            >
                                {type.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {availableSizes.length > 0 && (
                <div>
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-graphite">Size</h3>
                    <div className="flex flex-wrap gap-2">
                        {availableSizes.map((size) => (
                            <button
                                key={size.slug}
                                type="button"
                                onClick={() => onSelectSize(size.slug)}
                                className={filterOptionClass(selectedSizeSlug === size.slug)}
                            >
                                {size.name}
                                <span className="ml-1 font-normal opacity-60">
                                    ({size.width}x{size.height} {size.unit})
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default FilterPanel;
```

- [x] **Step 2: Add state and imports to `Products.tsx`**

Near the top of `src/pages/Products.tsx`, alongside the existing `useState` calls for `selectedBrandSlug`/`selectedTypeSlug`/`selectedSizeSlug`, add:

```tsx
    const [filterSheetOpen, setFilterSheetOpen] = useState(false);
```

Add imports:

```tsx
import { FilterPanel } from '../components/notebook/FilterPanel';
import { buttonVariants } from '../components/ui/button-variants';
```

- [x] **Step 3: Replace the filter section and the results grid together**

Find the block starting at `<div className="flex flex-col gap-10">` (the container currently holding the scroll-arrow brand row, the selected-brand logo, and the glassmorphic filter panel) and continue through the sibling `<div className="mt-8">...</div>` block right after it (the results grid: `AnimatePresence`, the desktop-only grid, the mobile horizontal-scroll-snap strip, and the empty state) — these two sibling `<div>`s together are everything between the page's `<h1>` breadcrumb section and the closing tags of the outer `<section>`. Replace both, together, with:

```tsx
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
                        <aside className="hidden lg:block">
                            <FilterPanel
                                brands={brands}
                                selectedBrandSlug={selectedBrandSlug}
                                onSelectBrand={(slug) => setSearchParams({ brand: slug }, { replace: true })}
                                availableTypes={availableTypes}
                                selectedTypeSlug={selectedTypeSlug}
                                onSelectType={(slug) => {
                                    setSelectedTypeSlug(slug);
                                    setSelectedSizeSlug(null);
                                }}
                                availableSizes={availableSizes}
                                selectedSizeSlug={selectedSizeSlug}
                                onSelectSize={setSelectedSizeSlug}
                            />
                        </aside>

                        <div className="lg:hidden">
                            <button
                                type="button"
                                onClick={() => setFilterSheetOpen(true)}
                                className={buttonVariants({ variant: 'outline' })}
                            >
                                Filters
                            </button>

                            <div
                                className={`fixed inset-0 z-[55] bg-ink/40 transition-opacity duration-300 ${filterSheetOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                                    }`}
                                onClick={() => setFilterSheetOpen(false)}
                                aria-hidden="true"
                            />
                            <aside
                                className={`fixed right-0 top-0 z-[56] h-full w-full max-w-xs transform overflow-y-auto bg-paper p-6 pt-8 shadow-heavy transition-transform duration-300 ${filterSheetOpen ? 'translate-x-0' : 'translate-x-full'
                                    }`}
                                aria-hidden={!filterSheetOpen}
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-ink">Filters</h2>
                                    <button
                                        type="button"
                                        onClick={() => setFilterSheetOpen(false)}
                                        aria-label="Close filters"
                                        className="flex h-8 w-8 items-center justify-center text-ink"
                                    >
                                        <span className="text-2xl leading-none">&times;</span>
                                    </button>
                                </div>
                                <FilterPanel
                                    brands={brands}
                                    selectedBrandSlug={selectedBrandSlug}
                                    onSelectBrand={(slug) => {
                                        setSearchParams({ brand: slug }, { replace: true });
                                        setFilterSheetOpen(false);
                                    }}
                                    availableTypes={availableTypes}
                                    selectedTypeSlug={selectedTypeSlug}
                                    onSelectType={(slug) => {
                                        setSelectedTypeSlug(slug);
                                        setSelectedSizeSlug(null);
                                    }}
                                    availableSizes={availableSizes}
                                    selectedSizeSlug={selectedSizeSlug}
                                    onSelectSize={setSelectedSizeSlug}
                                />
                            </aside>
                        </div>

                        <div>
                            {selectedBrand && (
                                <h2 className="mb-6 text-2xl font-bold text-ink">{selectedBrand.name}</h2>
                            )}

                            <AnimatePresence mode="popLayout">
                                {filteredResults.length > 0 ? (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
                                    >
                                        {filteredResults.map((product) => (
                                            <NotebookCard key={product.id} notebook={product} />
                                        ))}
                                    </motion.div>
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
```

This is a single self-contained replacement: a `[240px_1fr]` grid with the desktop sidebar and mobile sheet in the first slot, and the selected-brand heading plus results grid in the second. The results now render as one consistent 2/3/4-column grid at every breakpoint instead of a separate desktop grid and mobile horizontal-scroll-snap strip with `NotebookCard`'s `variant="compact"` — every card now renders as the default variant. The large centered brand-logo image is gone, replaced by the plain-text `<h2>`.

- [x] **Step 4: Update the page's outer heading section**

Find the breadcrumb/heading `<section>` near the top of the component (`<section className="bg-white border-b border-warm-gray py-8">`). Update its classes to the new tokens:

```tsx
            <section className="border-b border-border bg-paper py-8">
```

And inside it, the `<h1>`:

```tsx
                    <h1 className="text-3xl md:text-4xl font-bold text-ink">Our Product Lines</h1>
```

(Leave the breadcrumb `<nav>` itself as-is — its `text-graphite`/`text-charcoal` classes already resolve to the correct colors via the Foundation token retarget.)

- [x] **Step 5: Remove the now-dead scroll-arrow state, logic, and imports**

Delete these, all now unused since the horizontal-scroll brand row and the mobile native `<select>` dropdowns are both gone:
- `const scrollContainerRef = useRef<HTMLDivElement>(null);`
- `const [showLeftArrow, setShowLeftArrow] = useState(false);`
- `const [showRightArrow, setShowRightArrow] = useState(false);`
- The `checkScroll` function
- The `useEffect` that calls `checkScroll()` and adds/removes the `resize` listener
- The `scroll` function (the one taking `direction: 'left' | 'right'`)
- The `logoMap` constant near the bottom of the file (was only used for the dropped large centered brand logo) and the now-unused `pathsalaLogo`/`puspanjaliPlusLogo`/`ruffLogo`/`bulletPlusLogo` image imports

Run: `grep -n "ChevronLeft\|ChevronRight\|ChevronDown" src/pages/Products.tsx` — expect **no matches** now (the horizontal-scroll arrows used `ChevronLeft`/`ChevronRight`, the mobile `<select>` dropdowns used `ChevronDown`, and Step 3 removed both patterns). Once confirmed, delete the `lucide-react` import line entirely.

Check whether `useRef` is still used anywhere else in the file — it isn't (the scroll-arrow ref was its only use) — so update the React import from:

```tsx
import { useState, useEffect, useMemo, useRef } from 'react';
```

to:

```tsx
import { useState, useEffect, useMemo } from 'react';
```

- [x] **Step 6: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server at desktop width: confirm a left sidebar with Brand/Type/Size filter groups (flat, sharp-cornered, ink-filled when selected), and clicking a brand/type/size updates the URL query params and the results grid. At mobile width: confirm the sidebar is hidden, a "Filters" button opens a slide-in sheet containing the same three filter groups, and the results render as a 2-column grid (not a horizontal scroll strip).

- [x] **Step 7: Commit**

```bash
git add src/pages/Products.tsx src/components/notebook/FilterPanel.tsx
git commit -m "$(cat <<'EOF'
Rebuild Products filter UI: sidebar (desktop) + slide-in sheet (mobile)

Per the approved visual redesign spec (Products filter-bar option B).
Brand/Type/Size move out of the horizontal-scroll pill row and
glassmorphic panel into one persistent FilterPanel, shown as a left
sidebar on desktop and a plain-CSS slide-in sheet on mobile (same
mechanics as the mobile nav). The results grid is now one consistent
2/3/4-column layout at every breakpoint instead of a separate desktop
grid and mobile horizontal-scroll-snap strip. The large centered
brand-logo display is dropped in favor of a plain text heading. All
underlying selection state and URL-sync logic is unchanged -- only
the presentation and the now-dead scroll-arrow code changed.
EOF
)"
```

---

## Task 2: Restyle `NotebookCard` to the flat-bordered `Card` system

**Files:**
- Modify: `src/components/notebook/NotebookCard.tsx`

**Interfaces:**
- Consumes: `Card` from `../ui/Card` (new import).
- Produces: no signature change — `NotebookCard` keeps its existing `{ notebook, index, variant }` props (the `variant="compact"` prop still exists in the type for now since it's optional and unused rather than a breaking API change, but nothing calls it with `variant="compact"` anymore after Task 1).

- [x] **Step 1: Rewrite the card markup**

Replace the whole `<Link>` block's className logic and structure. Find:

```tsx
            <Link
                to={`/notebooks/${notebook.slug}`}
                className={`block bg-white rounded-lg overflow-hidden border border-warm-gray-dark/20 shadow-subtle hover:shadow-heavy transition-all duration-300 transform group-hover:-translate-y-1 h-full flex flex-col ${isCompact ? 'p-1' : ''}`}
            >
```

Replace with:

```tsx
            <Link to={`/notebooks/${notebook.slug}`} className="block h-full">
                <Card className={`flex h-full flex-col overflow-hidden p-0 ${isCompact ? 'p-1' : ''}`}>
```

(This changes the wrapping element from a styled `<Link>` to a `<Link>` wrapping a `Card` — `Card` renders a `<div>`, so change the block's final closing `</Link>` to `</Card>\n            </Link>` to match.)

Within that block, find the "View Details" footer row:

```tsx
                    {!isCompact && (
                        <div className="pt-3 border-t-2 border-warm-gray flex justify-between items-center text-xs font-bold text-charcoal mt-auto">
                            <span>View Details</span>
                            <div className="w-6 h-6 rounded-full bg-charcoal text-white flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300 scale-90">
```

Replace with:

```tsx
                    {!isCompact && (
                        <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs font-bold text-ink">
                            <span>View Details</span>
                            <div className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-ink text-paper transition-colors duration-200">
```

(Drops the rotate-on-hover animation on the arrow icon and the `-translate-y-1` hover-lift on the whole card, both inconsistent with "no hover-lift... a border-color change on hover is enough" — `Card` already provides `hover:border-ink`.)

- [x] **Step 2: Add the import**

```tsx
import { Card } from '../ui/Card';
```

- [x] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server at the Products page: confirm each card has a flat 1px border (no shadow), sharp corners, and on hover the border darkens to ink with no vertical lift and no rotating arrow.

- [x] **Step 4: Commit**

```bash
git add src/components/notebook/NotebookCard.tsx
git commit -m "$(cat <<'EOF'
Restyle NotebookCard: flat border via Card, drop shadow and hover-lift

Per the approved visual redesign spec (Product cards: flat 1px border
instead of drop shadow, sharp corners, no hover-lift -- a border-color
change on hover is enough). NotebookCard now wraps its content in the
shared Card component instead of hand-rolled shadow/rounded-lg
classes, and the "View Details" arrow no longer rotates on hover.
EOF
)"
```

---

## Post-plan state

After this plan lands: Products has one filter UI (sidebar/sheet) instead of two different interaction patterns, one results-grid layout instead of two, and `NotebookCard` matches the same flat-bordered system as every other card in the redesign (product-lines grid, bento feature grid). `ProductDetail.tsx` still uses the pre-redesign palette/spacing — that's the next page-level plan.
