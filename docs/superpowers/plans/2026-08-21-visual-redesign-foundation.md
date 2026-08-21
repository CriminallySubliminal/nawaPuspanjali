# Visual Redesign — Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up the shared "Modern Industrial" design-system foundation (color/font tokens, a shared Button and Card primitive, the header, and a plain-CSS mobile nav) that every page-level redesign plan depends on, and remove the design-related dead code the site no longer needs.

**Architecture:** This is a static, prerendered React 19 + Vite site (`vite-react-ssg`) with Tailwind CSS v4, which configures its design tokens as CSS custom properties in `src/index.css` (`:root` values plus a `@theme` block) rather than a `tailwind.config.js`. There is no shared Button/Card component in this codebase today — every page hand-rolls its own Tailwind utility strings, which is a large part of why the site currently looks inconsistent. This plan (1) retargets every existing color/font CSS variable so the whole site recolors correctly in one safe, surgical commit before any page JSX changes, (2) introduces two new shared primitives (`Button`, `Card`) using `class-variance-authority` (already a dependency, currently unused) so page-level plans have something to consume instead of re-inventing button/card styling per page, and (3) rebuilds the two shared-layout pieces that are explicitly decided already: the header wordmark/scroll treatment and the mobile nav (GSAP `StaggeredMenu` → plain CSS slide-in panel).

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4 (CSS-based `@theme` config, no JS config file), `class-variance-authority` + `clsx` + `tailwind-merge` (via the existing `cn` helper in `src/lib/utils.ts`), React Router v6.

**On "testing" in this plan:** This project has no test runner configured (no Vitest/Jest/Testing Library in `package.json`) — it's a static marketing/catalog site with no business logic to unit test. Every task's verification step is therefore: `tsc -b` (the project's actual typecheck, run via `npm run build`'s first real step) succeeds, `npm run lint` is clean, and a manual visual check in the dev server (started via the `run` skill/Browser pane, not `npm run dev` in a raw terminal) confirms the change looks right and the browser console has no new errors. This matches how the two prior migrations in this repo (backend removal, asset diet) were verified.

## Global Constraints

These apply to every task below and to every page-level plan that follows this one — copied verbatim from `docs/superpowers/specs/2026-08-21-visual-redesign-design.md`:

- Palette: Ink `#14181d`, Graphite `#4a5560`, Crimson (accent) `#b3122b`, Border `#e2e2e2`, Surface `#f7f7f5`, Paper `#fdfffc`. One accent color only — orange/teal retired — except WhatsApp's own brand green on Contact's WhatsApp CTA (out of scope for this plan).
- Typography: one sans family for everything. This plan chooses **Moderustic** — it's already self-hosted and subsetted in this repo (`src/assets/fonts/Moderustic/Moderustic-VariableFont_wght.woff2`), so reusing it avoids standing up a new font pipeline, matching the spec's explicit rationale for that option. Crimson Text and Caveat are retired entirely. Ananda stays, scoped to exactly one place (the Nepali company name in the footer) — this plan does not touch the footer, so Ananda's only usage is untouched.
- Buttons: crimson reserved for exactly one primary action per page; everything else ink-filled or ink-outlined; sharp 4px corners, not pills.
- Cards: flat 1px border instead of drop shadow, sharp corners, no hover-lift — a border-color change on hover is enough.
- Navigation: static, no backdrop-blur/glass effects, no GSAP. Mobile collapses to a plain CSS slide-in panel, no animation library.
- Motion: strip to minimal, purposeful motion — this plan removes glassmorphism and a GSAP-driven menu; it does not touch the header's other existing framer-motion transitions (slide-down on mount, hover-underline spring), which are restrained enough to leave as-is.

---

## Task 1: Retarget design tokens and retire non-Ananda display fonts

**Files:**
- Modify: `src/index.css`
- Delete: `src/assets/fonts/Crimson_Text/CrimsonText-Regular.woff2`, `CrimsonText-SemiBold.woff2`, `CrimsonText-Bold.woff2`, `CrimsonText-Italic.woff2`, `OFL.txt` (whole `Crimson_Text` folder)
- Delete: `src/assets/fonts/Tourmaline/Tourmaline-Bold.woff2` (whole `Tourmaline` folder)

**Interfaces:**
- Consumes: nothing (first task).
- Produces: CSS custom properties every later task and every page-level plan relies on by name — `--color-ink`, `--color-ink-light`, `--color-graphite`, `--color-crimson`, `--color-crimson-dark`, `--color-surface`, `--color-paper` (new canonical names, for new/rebuilt code), plus every pre-existing legacy variable (`--charcoal`, `--amber-500`, `--graphite`, `--slate-text`, `--ivory`, `--warm-gray`, `--warm-gray-dark`, `--teal-*`, `--indigo-*`, `--color-brand-*`) retargeted to resolve to the same new values, so every page's current Tailwind classes (`text-charcoal`, `bg-amber-500`, `border-warm-gray-dark`, etc.) render correctly with zero JSX changes. `--font-sans` now resolves to Moderustic only; `--font-serif`, `--font-handwriting`, `--font-tourmaline` no longer exist.

- [ ] **Step 1: Replace the `:root` neutral/text/accent variable block**

In `src/index.css`, replace lines 69–98 (the `:root { ... }` block from `/* Neutral base */` through the `--indigo-700` line, stopping before `--radius`) with:

```css
:root {
  /* Neutral base — retargeted to the approved Modern Industrial palette */
  --ivory: #fdfffc;
  --warm-gray: #e2e2e2;
  --warm-gray-dark: #e2e2e2;
  --slate-100: #f7f7f5;
  --slate-200: #e2e2e2;

  /* Text hierarchy */
  --charcoal: #14181d;
  --charcoal-light: #262c34;
  --graphite: #4a5560;
  --slate-text: #4a5560;

  /* Primary accent — one accent color only, "Crimson" (was mapped to Rose #e71d36) */
  --amber-400: #b3122b;
  --amber-500: #b3122b;
  --amber-600: #8f0e22;
  --amber-700: #8f0e22;

  /* Secondary/tertiary accents — retired, folded into ink/graphite */
  --teal-400: #4a5560;
  --teal-500: #4a5560;
  --teal-600: #4a5560;
  --teal-700: #14181d;
  --indigo-500: #b3122b;
  --indigo-600: #8f0e22;
  --indigo-700: #8f0e22;
```

(Leave `--radius: 0.625rem;` and everything from there down in the `:root` block untouched — the shadcn radius scale isn't used by the new Button/Card primitives this plan adds, and auditing its other consumers is out of scope.)

- [ ] **Step 2: Retarget the shadcn `--border` variable**

Still in the `:root` block, find `--border: oklch(0.922 0 0);` (in the shadcn-semantic variable group, further down the same `:root` block) and change it to:

```css
  --border: #e2e2e2;
```

This is the single flat border color used by `@layer base { * { @apply border-border ...} }`, so this one edit gives every element in the site the correct default border color.

- [ ] **Step 3: Retarget the `@theme` block's legacy color aliases and add the new canonical tokens**

Replace the `@theme { ... }` block's color section (from `--color-ivory` through `--color-forest-green`) with:

```css
@theme {
  /* Legacy aliases — retargeted so existing Tailwind classes across every
     page (text-charcoal, bg-amber-500, text-graphite, border-warm-gray-dark,
     etc.) resolve to the new palette immediately. Page-level redesign plans
     migrate call sites to the canonical names below over time; these aliases
     stay until no page references them. */
  --color-ivory: var(--ivory);
  --color-warm-gray: var(--warm-gray);
  --color-warm-gray-dark: var(--warm-gray-dark);

  --color-charcoal: var(--charcoal);
  --color-charcoal-light: var(--charcoal-light);
  --color-graphite: var(--graphite);
  --color-slate-text: var(--slate-text);

  --color-amber-400: var(--amber-400);
  --color-amber-500: var(--amber-500);
  --color-amber-600: var(--amber-600);
  --color-amber-700: var(--amber-700);

  --color-teal-400: var(--teal-400);
  --color-teal-500: var(--teal-500);
  --color-teal-600: var(--teal-600);
  --color-teal-700: var(--teal-700);

  --color-indigo-500: var(--indigo-500);
  --color-indigo-600: var(--indigo-600);
  --color-indigo-700: var(--indigo-700);

  --color-brand-darkest: #14181d;
  --color-brand-deep: #b3122b;
  --color-brand-mid: #b3122b;
  --color-brand-light: #4a5560;
  --color-brand-lightest: #fdfffc;

  --color-paper-white: #fdfffc;
  --color-paper-cream: #fdfffc;
  --color-ink-blue: #14181d;
  --color-forest-green: #4a5560;

  /* Canonical Modern Industrial tokens — use these names in all new or
     rebuilt code (Button, Card, and every page-level redesign task).
     Graphite doesn't need a separate entry here: --color-graphite is
     already declared above with the correct value, so text-graphite/
     bg-graphite are the canonical graphite utilities too. */
  --color-ink: #14181d;
  --color-ink-light: #262c34;
  --color-crimson: #b3122b;
  --color-crimson-dark: #8f0e22;
  --color-surface: #f7f7f5;
  --color-paper: #fdfffc;

  --font-sans: 'Moderustic', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-ananda: 'Ananda', sans-serif;
}
```

- [ ] **Step 4: Delete the retired `@font-face` declarations and the Caveat import**

In `src/index.css`, delete:
- Line 2: `@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&display=swap');`
- The `Tourmaline` `@font-face` block (lines 15–20)
- All four `Crimson Text` `@font-face` blocks (lines 33–59, the Regular/SemiBold/Bold/Italic declarations)

Keep the `Moderustic` and `Ananda` `@font-face` blocks exactly as they are.

- [ ] **Step 5: Delete the now-unused font files**

```bash
rm -rf "src/assets/fonts/Crimson_Text"
rm -rf "src/assets/fonts/Tourmaline"
```

- [ ] **Step 6: Verify the build and visually check colors**

Run: `npm run build`
Expected: succeeds with no CSS `url()` resolution errors (confirms no leftover `@font-face` reference to the deleted font files) and no TypeScript errors.

Then open the dev server (via the `run` skill) and check the Home page: text that was navy-charcoal should now read as the new near-black ink, and any element that was the old bright red/rose (`#e71d36`) should read as the new darker crimson (`#b3122b`). Check the browser console for 404s on font files — there should be none for Crimson Text/Tourmaline/Caveat, since nothing references them anymore.

- [ ] **Step 7: Commit**

```bash
git add src/index.css
git add -u src/assets/fonts/Crimson_Text src/assets/fonts/Tourmaline
git commit -m "$(cat <<'EOF'
Retarget design tokens to Modern Industrial palette, retire 3 fonts

Recolors the whole site (ink/crimson/graphite replace navy/rose/teal/
orange) via CSS custom property retargeting, with zero JSX changes.
Crimson Text, Caveat, and Tourmaline are retired per the approved
visual redesign spec; Moderustic carries the whole site as the one
sans family; Ananda is untouched (still footer-only).
EOF
)"
```

---

## Task 2: Create the shared `Button` component

**Files:**
- Create: `src/components/ui/Button.tsx`

**Interfaces:**
- Consumes: `cn` from `src/lib/utils.ts` (existing); `--color-crimson`, `--color-crimson-dark`, `--color-ink`, `--color-ink-light`, `--color-paper` from Task 1.
- Produces: `buttonVariants(props: { variant?: 'primary' | 'filled' | 'outline' }) => string` and `Button` (a styled `<button>`), both exported from `src/components/ui/Button.tsx`, for every page-level plan to consume — `variant="primary"` is the one-crimson-action-per-page button, `"filled"` and `"outline"` are the ink options.

- [ ] **Step 1: Write the component**

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3 text-sm font-bold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-crimson text-paper hover:bg-crimson-dark',
        filled: 'bg-ink text-paper hover:bg-ink-light',
        outline: 'border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export default Button;
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc -b --noEmit`
Expected: no errors. (Nothing renders this component yet — page-level plans wire it up. Visual verification happens there.)

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/Button.tsx
git commit -m "$(cat <<'EOF'
Add shared Button component (primary/filled/outline, sharp 4px corners)

No existing page consumes this yet — page-level redesign plans replace
their hand-rolled button className strings with this component.
EOF
)"
```

---

## Task 3: Create the shared `Card` component

**Files:**
- Create: `src/components/ui/Card.tsx`

**Interfaces:**
- Consumes: `cn` from `src/lib/utils.ts`; `--color-border` (`border-border`, already an existing utility), `--color-paper`, `--color-ink` from Task 1.
- Produces: `Card` — a `<div>` with flat 1px border, sharp 4px corners, no shadow, hover border-color change — exported from `src/components/ui/Card.tsx`, for `NotebookCard` and the Landing bento cards (both handled in their respective page-level plans) to compose.

- [ ] **Step 1: Write the component**

```tsx
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[4px] border border-border bg-paper transition-colors duration-200 hover:border-ink',
        className
      )}
      {...props}
    />
  );
}

export default Card;
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc -b --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/Card.tsx
git commit -m "$(cat <<'EOF'
Add shared Card component (flat border, sharp corners, no hover-lift)
EOF
)"
```

---

## Task 4: Rebuild the header — retire the Tourmaline wordmark, remove glassmorphism

**Files:**
- Modify: `src/components/layout/Header.tsx`

**Interfaces:**
- Consumes: `--font-sans`, `text-ink`, `text-graphite`, `bg-paper`, `text-crimson`, `bg-crimson` (Task 1). Does not consume `Button`/`Card` (nav links are plain text links, not button-styled).
- Produces: no new exports — `Header` keeps its existing signature and is still consumed by `Layout.tsx` unchanged.

- [ ] **Step 1: Replace the wordmark block**

In `src/components/layout/Header.tsx`, find:

```tsx
                        <div className="hidden sm:block">
                            <span className="block text-xl lg:text-xl font-tourmaline font-semibold text-charcoal tracking-tight leading-tight">Nawa Puspanjali</span>
                            <span className="block text-[10px] lg:text-xs text-teal-500 bg-transparent uppercase tracking-wider font-semibold">Copy Tatha Stationery Udhyog Pvt. Ltd.</span>
                        </div>
```

Replace with:

```tsx
                        <div className="hidden sm:block">
                            <span className="block text-xl lg:text-xl font-sans font-extrabold text-ink tracking-tight leading-tight">Nawa Puspanjali</span>
                            <span className="block text-[10px] lg:text-xs text-graphite bg-transparent uppercase tracking-wider font-semibold">Copy Tatha Stationery Udhyog Pvt. Ltd.</span>
                        </div>
```

- [ ] **Step 2: Remove the glassmorphism scroll state**

Find:

```tsx
            className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${isScrolled
                ? 'glass shadow-medium py-3'
                : 'bg-transparent py-5'
                }`}
```

Replace with:

```tsx
            className={`fixed top-0 left-0 right-0 z-50 w-full bg-paper transition-[padding,box-shadow] duration-300 ${isScrolled
                ? 'shadow-subtle py-3'
                : 'py-5'
                }`}
```

(The header is now always a solid paper background rather than transparent-then-blurred — it sits above a fixed-height spacer in `Layout.tsx`, not over hero content, so there's no readability reason to keep it transparent, and this removes the last `backdrop-filter` usage from primary navigation per the "static, no glass" rule.)

- [ ] **Step 3: Recolor the active-link underline glow**

Find, inside the `NavLink` sub-component:

```tsx
                <span className={`transition-colors duration-500 ${isActive ? 'text-brand-deep' : 'text-charcoal-light hover:text-charcoal'}`}>
                    {label}
                </span>

                <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-deep rounded-full shadow-[0_0_8px_rgba(231,29,54,0.4)]"
```

Replace with:

```tsx
                <span className={`transition-colors duration-500 ${isActive ? 'text-crimson' : 'text-ink-light hover:text-ink'}`}>
                    {label}
                </span>

                <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-crimson rounded-full shadow-[0_0_8px_rgba(179,18,43,0.4)]"
```

- [ ] **Step 4: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.

Open the dev server, check the Home page header: wordmark reads in the sans font at heavy weight (no serif-ish Tourmaline lettering), the header has a solid paper background at all scroll positions with a subtle shadow appearing only once scrolled, and the active/hovered nav link's underline glow is the new darker crimson, not the old bright red.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "$(cat <<'EOF'
Rebuild header: sans wordmark replaces Tourmaline, drop glassmorphism

Per the approved visual redesign spec: the header's "Nawa Puspanjali"
wordmark now uses the site's one sans family at a heavy weight instead
of the retired Tourmaline font, and the header is a static solid
background at all scroll positions instead of transparent-then-blurred.
EOF
)"
```

---

## Task 5: Replace the GSAP `StaggeredMenu` with a plain CSS slide-in mobile nav

**Files:**
- Create: `src/components/layout/MobileNav.tsx`
- Modify: `src/components/layout/Layout.tsx`

**Interfaces:**
- Consumes: `react-router-dom`'s `Link`/`useLocation` (existing); `bg-ink`, `bg-paper`, `border-border`, `text-crimson`, `shadow-heavy` (Task 1).
- Produces: `MobileNav` — accepts `items: { label: string; link: string; ariaLabel: string }[]` — exported from `src/components/layout/MobileNav.tsx`, consumed by `Layout.tsx` in place of `StaggeredMenu`.

- [ ] **Step 1: Write `MobileNav.tsx`**

```tsx
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface MobileNavItem {
  label: string;
  link: string;
  ariaLabel: string;
}

interface MobileNavProps {
  items: MobileNavItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        className="fixed right-6 top-5 z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5"
      >
        <span className="h-0.5 w-6 bg-ink" />
        <span className="h-0.5 w-6 bg-ink" />
      </button>

      <div
        className={`fixed inset-0 z-[55] bg-ink/40 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-nav-panel"
        className={`fixed right-0 top-0 z-[56] flex h-full w-full max-w-xs transform flex-col gap-2 bg-paper p-8 pt-24 shadow-heavy transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center text-ink"
        >
          <span className="text-2xl leading-none">&times;</span>
        </button>

        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.link}>
                <Link
                  to={item.link}
                  aria-label={item.ariaLabel}
                  className="block border-b border-border py-4 text-lg font-bold text-ink transition-colors hover:text-crimson"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}

export default MobileNav;
```

(This drops the old menu's `displaySocials`/`socialItems` — the footer already carries social links, and a second copy in the mobile menu is exactly the kind of redundant decoration the "minimal, purposeful motion" pass is meant to trim.)

- [ ] **Step 2: Swap the import and usage in `Layout.tsx`**

Find:

```tsx
import StaggeredMenu from '../StaggeredMenu';
```

Replace with:

```tsx
import MobileNav from './MobileNav';
```

Find:

```tsx
            <div className="lg:hidden">
                <StaggeredMenu
                    isFixed={true}
                    position="right"
                    displayLogo={false} // Header logo is already visible
                    menuButtonColor="#011627"
                    openMenuButtonColor="#011627"
                    accentColor="#e71d36"
                    colors={['#fdfffc', '#011627', '#e71d36']}
                    items={[
                        { label: 'Home', link: '/', ariaLabel: 'Go to home' },
                        { label: 'Products', link: '/products', ariaLabel: 'Go to products' },
                        { label: 'About', link: '/#about', ariaLabel: 'Go to about' },
                        { label: 'Contact', link: '/contact', ariaLabel: 'Go to contact' }
                    ]}
                    displaySocials={true}
                    socialItems={[
                        { label: 'Facebook', link: '#' },
                        { label: 'Instagram', link: '#' }
                    ]}
                />
            </div>
```

Replace with:

```tsx
            <MobileNav
                items={[
                    { label: 'Home', link: '/', ariaLabel: 'Go to home' },
                    { label: 'Products', link: '/products', ariaLabel: 'Go to products' },
                    { label: 'About', link: '/#about', ariaLabel: 'Go to about' },
                    { label: 'Contact', link: '/contact', ariaLabel: 'Go to contact' }
                ]}
            />
```

- [ ] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.

Open the dev server, resize the Browser pane to the mobile preset, and check: the hamburger button opens a right-side panel that slides in over a dimmed backdrop, each link navigates and closes the panel, the close (×) button and Escape key both close it, and clicking the backdrop closes it. Confirm there's no console error from the removed `gsap`/`StaggeredMenu` import.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/MobileNav.tsx src/components/layout/Layout.tsx
git commit -m "$(cat <<'EOF'
Replace GSAP StaggeredMenu with a plain CSS slide-in mobile nav

Per the approved visual redesign spec (Nav: static, no GSAP stagger
menu — mobile collapses to a plain slide-in panel using a simple CSS
transition). StaggeredMenu.tsx itself is deleted in the next task,
once nothing references it.
EOF
)"
```

---

## Task 6: Delete confirmed dead code

**Files:**
- Delete: `src/components/ui/CircularGallery.tsx`
- Delete: `src/components/lightswind/angled-slider.tsx`
- Delete: `src/components/StaggeredMenu.tsx`
- Modify: `package.json` (remove `ogl`, `gsap`, `@gsap/react`)

**Interfaces:**
- Consumes: nothing (deletion-only task; depends on Task 5 having already removed the last `StaggeredMenu` usage).
- Produces: nothing — this task only removes code and dependencies.

- [ ] **Step 1: Confirm zero remaining importers**

Run: `grep -rn "CircularGallery\|angled-slider\|AngledSlider" src/` — expected: no matches outside the files being deleted themselves.
Run: `grep -rn "StaggeredMenu" src/` — expected: no matches (Task 5 already removed the only usage).
Run: `grep -rln "from 'gsap'\|from \"gsap\"\|@gsap/react" src/` — expected: no matches (both prior consumers, `CircularGallery.tsx` and `StaggeredMenu.tsx`, are about to be deleted in this same task).
Run: `grep -rln "from 'ogl'\|from \"ogl\"" src/` — expected: only `src/components/ui/CircularGallery.tsx`.

If any of these greps return an unexpected match, stop and investigate before deleting — do not delete a file or dependency that still has a live consumer.

- [ ] **Step 2: Delete the dead files**

```bash
rm src/components/ui/CircularGallery.tsx
rm src/components/lightswind/angled-slider.tsx
rm src/components/StaggeredMenu.tsx
```

- [ ] **Step 3: Remove the now-unused dependencies**

```bash
npm uninstall ogl gsap @gsap/react
```

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds — no missing-module errors, confirming nothing else depended on these files or packages.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
Delete dead WebGL/slider/menu code and their dependencies

CircularGallery.tsx (WebGL image gallery, via ogl) and
lightswind/angled-slider.tsx had zero importers already.
StaggeredMenu.tsx became dead code in the previous commit once
MobileNav replaced its only usage. Removes the ogl, gsap, and
@gsap/react dependencies now that nothing imports them.
EOF
)"
```

---

## Post-plan state

After this plan lands: the whole site is correctly colored (ink/graphite/crimson replace navy/teal/rose/orange everywhere, via the Task 1 token retarget) even though no page's structural JSX (gradients, backdrop-blur, shadows, pill corners, per-section bespoke colors) has changed yet; the header and mobile nav match the approved spec exactly; `Button` and `Card` exist for page-level plans to consume; and the WebGL gallery, angled slider, staggered GSAP menu, and their three dependencies are gone. `src/components/ui/Carousel.tsx` and `src/components/lightswind/glowing-cards.tsx` are **not** deleted here — they're still imported by the not-yet-redesigned Landing page and become dead code only once the Landing page-level plan replaces their usages.

Five page-level plans follow this one, each consuming `Button`/`Card`/the retargeted tokens: Landing, Products, ProductDetail, About, Contact — per the Pages section of the design spec.
