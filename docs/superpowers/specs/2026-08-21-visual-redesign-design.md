# Visual Redesign — Design (IN PROGRESS — session handoff)

Date: 2026-08-21
Status: **Partially approved, brainstorming not yet complete.** This document exists specifically so a fresh session can resume without re-deriving anything below the "DECIDED" line.

## For the next session: start here

The user asked for a full visual redesign ("modern, sleek, elegant, relevant to its purpose") because the current site "looks too vibe-coded." We are mid-brainstorm (superpowers:brainstorming skill, still before the "write final spec doc + self-review + user reviews spec + writing-plans" steps). **Do not restart brainstorming from scratch — read the DECIDED section below as settled, then continue presenting the OPEN QUESTIONS section to the user for approval, then finalize this doc for real (rename status to Approved, run the self-review checklist, ask the user to review, then invoke superpowers:writing-plans).**

The user's exact handoff request: *"the context window for this session is almost full, i'd like to continue in a fresh session. make everything ready for me to continue right from here but in a different session without drifting off on important context and points."*

**Prior context the next session should know (from earlier work this project, not this redesign):** this repo already went through two completed migrations this project — (1) removing the Django/Postgres/Cloudinary backend in favor of a static, prerendered (`vite-react-ssg`) site with a code-authored catalog (`src/data/catalog.ts`, 70 products, 4 brands, 10 types), and (2) an asset diet (fonts 6.4MB→192KB via subsetting, images optimized via `vite-imagetools`). Both are done, committed, and pushed to `master` on `CriminallySubliminal/nawaPuspanjali`. Full history: `docs/superpowers/specs/2026-08-21-static-site-architecture-design.md`, `docs/superpowers/plans/2026-08-21-static-site-architecture.md`, `docs/superpowers/plans/2026-08-21-asset-diet.md`. The user has given explicit, standing consent this session to work directly on `master` (no branch/worktree) and to execute plans inline (not subagent-driven) — both because they're the sole developer on this repo and want speed. There's no reason to re-ask either.

---

## DECIDED (explicitly approved by the user — do not re-litigate)

**1. Visual direction: "Modern Industrial."** Chosen from 3 options (Editorial/Paper-Craft, Premium Heritage, Modern Industrial) shown via the brainstorming visual companion. Cool neutrals, one sharp accent color, sans-serif throughout, tight grid. Confident and precise — reads as a serious manufacturer, not an artisanal craft brand or a SaaS startup. Least decorative of the three options shown; quality argued through structure, not warmth or ornamentation.

**2. Motion philosophy: strip to minimal, purposeful motion.** Explicitly chosen over "keep existing animation library, just reskin colors" and "decide per-component." Drop the WebGL image gallery, glowing hover cards, and most scroll-triggered fade choreography. Keep a small number of restrained transitions (page fade-in, subtle hover states, a simplified mobile menu). This was chosen specifically because it matches direction C's "precise, not decorative" brief, and because it's the last big remaining complexity/performance win after the backend removal and asset diet.

**3. Palette — evolves the current accent, does not replace it.** Chosen over "cool slate + steel blue" (breaks from red) and "near-monochrome, red as a spark" (most restrained). Real approved values:

| Token | Value | Note |
|---|---|---|
| Ink | `#14181d` | was `#011627` (navy-charcoal) — nudged neutral, reads as "precise charcoal" not "navy" |
| Graphite | `#4a5560` | secondary text |
| Crimson (accent) | `#b3122b` | evolved from the current `#e71d36`, darkened ~15% — same hue family, less neon, reads confident not alarm-red |
| Border | `#e2e2e2` | |
| Surface | `#f7f7f5` | |
| Paper (background) | `#fdfffc` | unchanged from current |

Orange (`#ff9f1c`) and teal (`#2ec4b6`) accents are **retired** — one accent color, used sparingly, not three competing for attention.

**4. Typography — two families instead of five.**
- One grotesk sans carries everything: headlines, body, labels, nav. Candidates to choose between during implementation: Inter, Manrope, or a tighter re-cut of the existing Moderustic (already self-hosted and subsetted — reusing it avoids a new font pipeline). **Not yet decided which — this is an implementation detail, not a brainstorming-level decision; whoever implements should just pick one and note why.**
- Crimson Text (serif) — **retired**.
- Caveat (handwriting, Google Fonts) — **retired**.
- Ananda (legacy Nepali display font) — **kept in exactly one place**: the Nepali company name in the footer (`कपी तथा स्टेशनरी उद्योग प्रा=लि=` and `gj k'ikf~hnL`), as a deliberate heritage marker, not a UI font. Do not expand its usage.
- Tourmaline (wordmark font) — **retired**. Its role (the "Nawa Puspanjali" wordmark in the header) is replaced by the main sans at a heavy weight. The actual brand logo *images* (Pathsala, Puspanjali, Bullet Plus, Campus Ruff, company logo — all real image assets, not typography) carry brand distinctiveness instead and are unaffected by any of this.

**5. Navigation.** Static — no backdrop-blur/glass effects, no GSAP stagger menu on desktop. Mobile collapses to a plain slide-in panel using a simple CSS transition, no animation library.

**6. Buttons.** Crimson reserved for exactly one primary action per page (e.g. "Inquire" on a product page). Everything else is ink-filled or ink-outlined. Sharp 4px corners, not pills.

**7. Product cards.** Flat 1px border instead of drop shadow, sharp corners, no hover-lift animation — a border-color change on hover is enough.

**8. Confirmed dead code, delete regardless of any other redesign decision** (found by grep during this session, zero importers anywhere in `src/`):
- `src/components/ui/CircularGallery.tsx` (683 lines, WebGL via `ogl`)
- `src/components/lightswind/angled-slider.tsx`
- The `ogl` npm dependency (its only consumer is `CircularGallery.tsx`)

---

## OPEN QUESTIONS — next session must resolve these with the user before finalizing

The brainstorming skill's "present design in sections, get approval after each" is not finished. The visual system (color/type/nav/buttons/cards, above) is approved. **Component-by-component fate** and **page-by-page treatment** are not yet presented. Recommended next step: present these as 1-2 more visual-companion or terminal rounds (they're mostly scope/structure decisions — terminal is probably fine, reserve the browser for anything genuinely visual like a new hero layout).

**Components whose fate is still open** (all currently used, confirmed via grep — none are dead code, unlike the two above):
- `src/components/ui/Carousel.tsx` — draggable carousel, used on Landing for the `productLines` section (4 items: one per brand). Does this survive "minimal purposeful motion," get simplified to a plain grid, or get replaced?
- `src/components/lightswind/glowing-cards.tsx` (`GlowingCards`/`GlowingCard`) — used in `UnifiedFeaturesSection.tsx`. The glow-on-hover effect is exactly the kind of decorative flourish "strip to minimal" suggests cutting, but this hasn't been explicitly confirmed with the user.
- `react-fast-marquee` (the auto-scrolling brand-logo strip on Landing) — arguably borderline "decorative," worth a direct yes/no rather than assuming.
- `src/components/CountUp.tsx` (animated stat counters, e.g. "70+ products") — likely fine to keep (subtle, purposeful, common on manufacturer sites to show scale), but not yet explicitly confirmed.
- `src/components/StaggeredMenu.tsx` (GSAP mobile nav) — **the fate here IS already decided** (see DECIDED §5: replaced by a plain CSS slide-in panel). Listed here only so the next session doesn't re-ask; the file should be deleted and `gsap`/`@gsap/react` dependencies re-checked for other usages before removal.

**Pages not yet given specific redesign treatment** (all currently exist, all need concrete layout decisions before this can go to a plan):
- **Landing** (`src/pages/Landing.tsx`, ~580 lines) — hero, stats/CountUp section, product-lines section (Carousel), quality/trust section (`UnifiedFeaturesSection`, glowing-cards), embedded `<About />` preview, facility photo slideshow (kept from the asset-diet work, unrelated to visual redesign), brand-logo marquee, footer (shared via `Layout.tsx`).
- **Products** (`src/pages/Products.tsx`) — brand tabs, type/size filter UI, product grid. Current filter UI (horizontal scrolling brand pills, backdrop-blur filter panel) likely needs restyling to match flat/sharp-cornered system.
- **ProductDetail** (`src/pages/ProductDetail.tsx`) — spec layout (sizes/rulings/paper/price), ruling reference gallery + zoom modal.
- **About** (`src/pages/About.tsx`, ~490 lines) — the most content-heavy page: hero, "Rooted in Heritage" story, trust badges, team grid, machines/quality showcase, values. Needs the most redesign work of any single page.
- **Contact** (`src/pages/Contact.tsx`, 768 lines — the largest file in the whole codebase) — not yet even reviewed in this brainstorming session. Read it before proposing anything.

## Immediate next action for the resuming session

1. Read this file in full (you're doing that now).
2. Do **not** re-ask about direction, motion philosophy, or palette — those are DECIDED.
3. Read `src/pages/Contact.tsx` (not yet reviewed) and skim the other 4 pages' current JSX again for layout specifics (component names/structure may be paraphrased above, not verbatim).
4. Present the component-fate and page-by-page questions above to the user (batch sensibly — e.g. one question per component-fate group, one per page or per page-cluster), using the visual companion for genuinely visual choices (new hero layout, new Products filter bar) and the terminal for scope/keep-or-cut decisions.
5. Once approved, rewrite this document's Status to "Approved," fold the OPEN QUESTIONS section's answers into a proper Components/Pages section structured like the DECIDED section, run the self-review checklist (placeholders, internal consistency, scope, ambiguity), commit, ask the user to review the committed file, then invoke `superpowers:writing-plans`.

## Visual companion session (for reference, not required to reuse)

A visual-companion browser session ran during this brainstorm at `.superpowers/brainstorm/51208-1787295974/` (gitignored). It may have auto-exited (4-hour idle timeout) by the time you resume. To start a fresh one: `<superpowers-brainstorming-skill-dir>/scripts/start-server.sh --project-dir "C:\Users\Lenovo\Desktop\NawaPuspanjali_site\nawaPuspanjali-frontend" --open` (on Windows this blocks in foreground — run with `run_in_background: true` on the Bash tool, then read `$STATE_DIR/server-info` for the URL). Three screens were shown and approved this session: the 3-direction comparison, the 3-palette comparison, and the final concrete system sheet — all three are still sitting in that directory if useful as a visual reference, though everything they showed is now captured as real values in DECIDED above.
