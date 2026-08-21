# Visual Redesign — Design

Date: 2026-08-21
Status: **Approved**

## Context

The user asked for a full visual redesign ("modern, sleek, elegant, relevant to its purpose") because the current site "looks too vibe-coded" — five competing font families, a WebGL image gallery, glowing hover cards, and per-section bespoke accent colors (amber/teal/purple/blue/green) that read as generated rather than designed.

This repo already went through two completed migrations, both unrelated to this redesign: (1) removing the Django/Postgres/Cloudinary backend in favor of a static, prerendered (`vite-react-ssg`) site with a code-authored catalog (`src/data/catalog.ts`, 70 products, 4 brands, 10 types), and (2) an asset diet (fonts 6.4MB→192KB via subsetting, images optimized via `vite-imagetools`). Full history: `docs/superpowers/specs/2026-08-21-static-site-architecture-design.md`, `docs/superpowers/plans/2026-08-21-static-site-architecture.md`, `docs/superpowers/plans/2026-08-21-asset-diet.md`. The site is fully static — no backend, no API/fetch calls — and this redesign is visual/structural only; it doesn't touch that architecture.

---

## Visual System

**1. Visual direction: "Modern Industrial."** Chosen from 3 options (Editorial/Paper-Craft, Premium Heritage, Modern Industrial) shown via the brainstorming visual companion. Cool neutrals, one sharp accent color, sans-serif throughout, tight grid. Confident and precise — reads as a serious manufacturer, not an artisanal craft brand or a SaaS startup. Least decorative of the three options shown; quality argued through structure, not warmth or ornamentation.

**2. Motion philosophy: strip to minimal, purposeful motion.** Explicitly chosen over "keep existing animation library, just reskin colors" and "decide per-component." Drop the WebGL image gallery, glowing hover cards, and most scroll-triggered fade choreography. Keep a small number of restrained transitions (page fade-in, subtle hover states, a simplified mobile menu, a once-per-view stat count-up). This was chosen specifically because it matches direction C's "precise, not decorative" brief, and because it's the last big remaining complexity/performance win after the backend removal and asset diet.

**3. Palette — evolves the current accent, does not replace it.** Chosen over "cool slate + steel blue" (breaks from red) and "near-monochrome, red as a spark" (most restrained). Real approved values:

| Token | Value | Note |
|---|---|---|
| Ink | `#14181d` | was `#011627` (navy-charcoal) — nudged neutral, reads as "precise charcoal" not "navy" |
| Graphite | `#4a5560` | secondary text |
| Crimson (accent) | `#b3122b` | evolved from the current `#e71d36`, darkened ~15% — same hue family, less neon, reads confident not alarm-red |
| Border | `#e2e2e2` | |
| Surface | `#f7f7f5` | |
| Paper (background) | `#fdfffc` | unchanged from current |

Orange (`#ff9f1c`) and teal (`#2ec4b6`) accents are **retired** — one accent color, used sparingly, not three competing for attention. One deliberate, narrow exception: WhatsApp's own brand green on Contact's WhatsApp CTA (see Pages → Contact below) — a recognizable third-party brand mark, not a second site accent.

**4. Typography — one family instead of five.**
- One grotesk sans carries everything: headlines, body, labels, nav. Candidates to choose between during implementation: Inter, Manrope, or a tighter re-cut of the existing Moderustic (already self-hosted and subsetted — reusing it avoids a new font pipeline). **Not yet decided which — this is an implementation detail, not a brainstorming-level decision; whoever implements should just pick one and note why.**
- Crimson Text (serif) — **retired**. Every `font-serif` usage across all 5 pages (headings, pull-quotes, CTA boxes) converts to the single sans.
- Caveat (handwriting, Google Fonts) — **retired**. Every `font-handwriting` usage converts to the single sans.
- Ananda (legacy Nepali display font) — **kept in exactly one place**: the Nepali company name in the footer (`कपी तथा स्टेशनरी उद्योग प्रा=लि=` and `gj k'ikf~hnL`), as a deliberate heritage marker, not a UI font. A second usage was found on Landing (an italic Nepali "philosophy" pull-quote above the logo marquee) — that section is cut rather than re-fonted; see Pages → Landing below. Do not expand Ananda's usage anywhere else.
- Tourmaline (wordmark font) — **retired**. Its role (the "Nawa Puspanjali" wordmark in the header) is replaced by the main sans at a heavy weight. The actual brand logo *images* (Pathsala, Puspanjali, Bullet Plus, Campus Ruff, company logo — all real image assets, not typography) carry brand distinctiveness instead and are unaffected by any of this.

**5. Navigation.** Static — no backdrop-blur/glass effects, no GSAP stagger menu on desktop. Mobile collapses to a plain slide-in panel using a simple CSS transition, no animation library. The same plain slide-in pattern (not a new animation system) is reused for the Products page's mobile filter sheet — see Pages → Products below.

**6. Buttons.** Crimson reserved for exactly one primary action per page (e.g. "Inquire" on a product page). Everything else is ink-filled or ink-outlined. Sharp 4px corners, not pills.

**7. Product cards.** Flat 1px border instead of drop shadow, sharp corners, no hover-lift animation — a border-color change on hover is enough. The same flat-border/hover-border-color treatment is reused for the Landing bento cards (see Components below).

---

## Components

Every currently-used component whose fate was open going into this session — resolved:

**`Carousel.tsx` (Landing's product-lines carousel) → replaced with a static grid.** The `productLines` section (Pathsala / Puspanjali / Ruff / Bullet Plus) becomes a flat-bordered, sharp-cornered 4-up grid matching the product-card visual language — no drag, no autoplay, no 3D rotation. This also fixes an existing bug: the carousel section is currently `hidden md:block`, so mobile users never see it at all today; the static grid renders identically on both. `src/components/ui/Carousel.tsx` and its `Carousel.css` become dead code once this ships.

**`glowing-cards.tsx` (the "Quality You Can Feel & Trust" bento grid in `UnifiedFeaturesSection.tsx`) → layout kept, glow mechanism dropped.** The asymmetric mosaic sizing (one 2×2 feature card, one tall card, one wide card, three standard cards) stays — it's the one section that gives Landing some visual rhythm — but every card recolors to ink/graphite/crimson/surface only (dropping the current per-card amber/teal/indigo accents), and the mouse-follow glow overlay is replaced with a flat border + hover border-color change, same treatment as product cards. Once the glow mechanism is gone, `src/components/lightswind/glowing-cards.tsx` (`GlowingCards`/`GlowingCard`) has no remaining purpose and becomes dead code — the bento grid becomes plain markup on the same CSS grid.

**`react-fast-marquee` — brand-logo strip (Landing, below hero) → kept, restrained.** Same 4 brand logos, no glassmorphism/gradient dressing around it, quieter scroll speed than today.

**`react-fast-marquee` — district-name strip ("Distributing Nationwide" section, Landing) → cut.** The scrolling two-row strip of ~30 district names is dropped. Landing already has a static, mobile-only summary card ("Nationwide Coverage… all 77 districts") making the same point without motion — that card stays, restyled flat, and now renders on desktop too (not just mobile). Net effect: `react-fast-marquee` itself stays a dependency (still used for the brand-logo strip above).

**`CountUp.tsx` (stat counters) → kept as-is, no structural change.** A numeral counting up once when scrolled into view is consistent with "minimal, purposeful motion" and is a common, low-cost pattern for a manufacturer site to show scale. Only its digits get restyled to the new type system.

**Ananda pull-quote (Landing, italic Nepali "philosophy" quote above the logo marquee) → cut.** This was a second use of the Ananda font beyond the one place it's permitted (the footer company name, per Visual System §4) — decorative giant-quote-mark framing that's redundant with the hero copy and About's "Rooted in Heritage" section. The section is removed rather than re-fonted.

**`StaggeredMenu.tsx` (GSAP mobile nav) → already decided (Visual System §5): replaced by a plain CSS slide-in panel.** Listed here only for completeness of the deletion list below.

### Confirmed dead code to delete

- `src/components/ui/CircularGallery.tsx` (683 lines, WebGL via `ogl`) — zero importers already, found by grep before this session
- `src/components/lightswind/angled-slider.tsx` — zero importers already, found by grep before this session
- The `ogl` npm dependency — only consumer is `CircularGallery.tsx`
- `src/components/StaggeredMenu.tsx`, once the plain CSS slide-in panel replaces it — re-check `gsap`/`@gsap/react` for other usages before removing those dependencies
- `src/components/ui/Carousel.tsx` + `Carousel.css`, once the Landing product-lines grid replaces it
- `src/components/lightswind/glowing-cards.tsx`, once the bento grid's glow mechanism is removed

---

## Pages

**Landing (`src/pages/Landing.tsx`, ~580 lines)**
- **Hero — minimal, type-led.** Chosen over a reskinned full-bleed split (text + full-bleed photo background) and a type-only hero with photos moved to a filmstrip band, both shown via the visual companion. The headline carries the hero on the plain paper background, with a single thin crimson rule as the only color accent beneath the subheadline, and one primary crimson CTA ("Explore Products"). The current gradient-text headline, dual-button pair with soft-bordered outline styling, and the animated glow orbs behind the hero are all dropped. The facility-photo slideshow — kept from the asset-diet work, unrelated to this redesign — moves from a full-bleed background image to a small supporting inset photo; it keeps its existing auto-cycling behavior (9 facility/warehouse images, same interval), just reframed at a smaller scale instead of dominating the section.
- **Logo marquee section**: kept, restrained, per Components above; the italic Ananda pull-quote above it is cut, per Components above.
- **`UnifiedFeaturesSection` (bento grid)**: layout kept, glow + off-palette colors stripped, per Components above.
- **Product Lines section**: carousel replaced with a static 4-up grid, per Components above — now visible on mobile too.
- **Stats section**: kept as-is structurally; `CountUp` digits restyled to the new type system.
- **Distribution Districts section**: marquee cut; the static summary card is kept, restyled flat, and shown on desktop too (not just mobile), per Components above.
- **Embedded `<About />`**: stays architecturally as-is (renders About's content again for the `/#about` anchor link) — inherits whatever About.tsx becomes below.

**Products (`src/pages/Products.tsx`)**
- **Filter bar — sidebar filter panel.** Chosen over a flat tab-strip restyle of the current horizontal-scroll layout and a single compact dropdown toolbar, both shown via the visual companion. Brand/Type/Size move out of the current horizontal-scroll pill row + glassmorphic stacked-rows panel and into one persistent filter panel: a left sidebar on desktop, a slide-in filter sheet on mobile (the same plain-CSS slide-in pattern as the mobile nav, not a new animation system). All three filter groups live together in that one panel as flat, sharp-cornered controls — ink-filled when selected, outlined when not, no scale/glow/backdrop-blur. The current large centered brand-logo display below the brand-pill row is dropped; the selected brand shows as plain text instead.
- **Results grid**: with filtering now driven by the sidebar/sheet rather than a horizontal brand-pill scroller, the mobile results view moves from the current horizontal-scroll-snap strip to a plain 2-column grid — one consistent results layout across breakpoints instead of two different interaction patterns, and consistent with the flat product-card system.

**ProductDetail (`src/pages/ProductDetail.tsx`)**
- Structurally sound as-is — no either/or decisions needed here, just the mechanical palette/type/corner-radius pass: sharp corners and flat 1px borders instead of `rounded-2xl`/`shadow-heavy`, amber accents replaced with ink/crimson (crimson reserved for the single "Inquire About This Product" CTA, which already matches the one-primary-button rule).
- Two small motion cleanups: the size-badge info icon's infinite pulsing ripple animation is dropped (an always-looping decorative loop is exactly what "minimal, purposeful motion" targets — the hover tooltip itself is kept, just without the loop). The ruling zoom modal keeps its existing functionality, restyled with a sharp-cornered frame and a solid ink overlay instead of the current backdrop-blur chrome.

**About (`src/pages/About.tsx`, ~490 lines)** — the heaviest page, most redesign work:
- **Placeholder visuals**: the "Rooted in Heritage" section's decorative SVG-in-a-box, and the Quality section's literal placeholder divs (a fake paper-texture dot pattern and generic icon-in-colored-box standing in for photos never shot) are replaced with real facility/warehouse photography already in use on Landing's hero slideshow.
- **Stock-photo team trio** ("Trusted by Thousands", 3 generic Pexels photos): cut entirely — redundant with the real Leadership section below, and unnamed stock photos work against the "serious manufacturer" goal.
- **Leadership section's animated org-chart connector** (staggered SVG lines drawn between the founder and the 4 directors on scroll): replaced with a plain static divider — same visual hierarchy (founder above, directors in a row below), no drawn animation.
- **Machinery showcase** (3 real machine photos, alternating zigzag layout): kept structurally, restyled — decorative blur circles and gradient overlays dropped, `font-serif` headings convert to the single sans per Visual System §4.
- Everything else (hero, "Rooted in Heritage" copy, the Leadership grid itself, bottom CTA) follows the Visual System mechanically: sans-serif throughout (Crimson Text and Caveat instances converted), ink/crimson/graphite palette, sharp 4px corners, flat borders.

**Contact (`src/pages/Contact.tsx`, 768 lines, largest file in the codebase)**
- Restyle-in-place, not a rebuild — the page's structure (hero, quick-contact cards, WhatsApp banner, form + sidebar, map, FAQ, bottom CTA) is sound and functional (real EmailJS form, real WhatsApp deep link, real OpenStreetMap embed) and stays as-is.
- **WhatsApp CTA (banner + repeated buttons)**: keeps WhatsApp's own brand green (`#25D366`/`#128C7E`) as a deliberate, pragmatic exception to the one-accent-color rule, per Visual System §3 — the same logic as a recognizable payment or social-platform brand mark, signaling "this specific external action" rather than competing as a second site accent.
- **Everything else**: the four quick-contact cards' per-item accent colors (blue/purple/amber/green icon backgrounds) collapse to ink/graphite. Per the one-primary-crimson-action rule (Visual System §6), the form's "Send Message" submit button is the page's primary CTA — it's the actual on-page conversion event, versus WhatsApp and email which are external hand-offs — so it stays crimson; every other button/link on the page (quick-contact cards, sidebar quick actions, bottom-CTA "Explore Products") is ink-filled or ink-outlined. The map's decorative gradient border, the glassmorphic form-highlight state, and the gradient-border CTA box at the bottom all flatten to sharp 1px borders. The FAQ accordion keeps its `<details>`-based functionality, restyled flat.

---

## Process note

Direction, motion philosophy, and palette were approved in an earlier session (visual companion screens for the 3-direction and 3-palette comparisons). This session resolved every item that was still open: component fates (via terminal, since they were scope/keep-cut calls) and the two genuinely visual layout questions — Landing's hero and the Products filter bar — via the visual companion (wireframe comparisons, gitignored under `.superpowers/brainstorm/`).
