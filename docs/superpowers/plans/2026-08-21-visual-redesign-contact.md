# Visual Redesign — Contact Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Restyle `src/pages/Contact.tsx` (768 lines, the largest file in the codebase) in place — same structure (hero, quick-contact cards, WhatsApp banner, form + sidebar, map, FAQ, bottom CTA), flattened to the Modern Industrial system, with WhatsApp's own brand green kept as the one deliberate exception to the one-accent-color rule and the form's "Send Message" button promoted to the page's one primary crimson action.

**Architecture:** Seven independent sibling sections in one file, each its own task for the same reason as About: no section shares a wrapper with its neighbor, so each task is a self-contained, compiling, reviewable diff.

**Tech Stack:** Same as prior plans — React 19, TypeScript, Vite, Tailwind CSS v4, framer-motion, `@emailjs/browser` (untouched — this plan is presentation-only, the email-sending logic is not touched).

**On "testing" in this plan:** Same as prior plans — no test runner. Verification per task is `tsc -b` + `npm run lint` clean, plus a manual browser check of that section at mobile and desktop widths. The EmailJS form submission itself can't be verified without real credentials/a live send — verify the form *renders and the button is focusable/clickable*, not that email actually sends (out of scope, unrelated to this visual change).

## Global Constraints

- Tokens: `text-ink`/`bg-ink` (`#14181d`), `text-graphite`/`bg-graphite` (`#4a5560`), `text-crimson`/`bg-crimson` (`#b3122b`), `bg-surface` (`#f7f7f5`), `bg-paper` (`#fdfffc`), `border-border` (`#e2e2e2`).
- `Card` (`src/components/ui/Card.tsx`), `buttonVariants` (`src/components/ui/button-variants.ts`, `variant: 'primary' | 'filled' | 'outline'`). Crimson (`primary`) is reserved for the form's "Send Message" submit button on this page — per the approved spec, it's the actual on-page conversion event, versus WhatsApp/email which are external hand-offs.
- **WhatsApp green is a deliberate, approved exception** to one-accent-color, but not an exception to *flatness* — every WhatsApp-branded element on this page (banner, quick-action row, bottom-CTA button) keeps `#25D366`/`#128C7E` but still loses its gradient/rounded-2xl/shadow/blur in favor of the same flat, sharp-cornered treatment as everything else.
- `src/components/layout/Layout.tsx` already renders a global `<GridPattern>` behind every page. Contact currently renders a *second*, redundant local `<GridPattern>` — this plan removes the local one (About had the same issue and was already fixed the same way; Landing never had it).
- Same finding as ProductDetail/About: check every `amber-*`/`teal-*`/`blue-*`/`purple-*`/`green-*` class against what Foundation's retarget actually covers (`amber-400`–`amber-700` only) rather than assuming it's already fixed — this page uses several literal Tailwind stock colors (`blue-500`, `purple-500`, `green-500`, etc.) for its per-card icon treatments that are **not** covered by any retarget and must be changed explicitly.

---

## Task 1: Hero — flatten gradient text, drop decorative blurs, remove the duplicate GridPattern

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:** none new.

- [x] **Step 1: Remove the local `GridPattern` and flatten the hero**

Find:

```tsx
    return (
        <div className="min-h-screen bg-ivory relative overflow-hidden">
            {/* Background Grid Pattern */}
            <GridPattern
                width={40}
                height={40}
                x={-1}
                y={-1}
                strokeDasharray={"4 2"}
                className={cn(
                    "fixed inset-0 z-0 opacity-30 text-warm-gray-dark",
                )}
            />

            {/* ─── Hero Section ─── */}
            <section className="relative py-20 lg:py-28 overflow-hidden">
                <div className="container-wide relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="max-w-3xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-6 tracking-tight">
                            Let's{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-400">
                                Connect
                            </span>
                        </h1>
                        <p className="text-xl text-slate-text max-w-2xl mx-auto leading-relaxed">
                            Have questions about our products, want to place a bulk order? We're here to help.
                        </p>
                    </motion.div>
                </div>
                {/* Decorative blurs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-3xl -z-10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-72 h-72 bg-teal-200/15 rounded-full blur-3xl pointer-events-none" />
            </section>
```

Replace with:

```tsx
    return (
        <div className="min-h-screen bg-paper relative overflow-hidden">
            {/* ─── Hero Section ─── */}
            <section className="relative py-20 lg:py-28 overflow-hidden">
                <div className="container-wide relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="max-w-3xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-ink mb-6 tracking-tight">
                            Let's Connect
                        </h1>
                        <p className="text-xl text-graphite max-w-2xl mx-auto leading-relaxed">
                            Have questions about our products, want to place a bulk order? We're here to help.
                        </p>
                    </motion.div>
                </div>
            </section>
```

This removes the redundant local `GridPattern` (Layout.tsx's global one already covers every page), flattens the gradient "Connect" text to solid ink, and drops both decorative blur circles.

- [x] **Step 2: Remove the now-unused `GridPattern` import**

Find:

```tsx
import GridPattern from '@/components/ui/grid-pattern';
```

Delete this line. Check whether `cn` is still used elsewhere in the file before touching that import — it is (several other spots in this large file use `cn`), so leave `import { cn } from '@/lib/utils';` in place.

- [x] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server on the Contact page: confirm the headline reads in solid ink with no gradient, no decorative blur circles, and the background grid texture still shows (from Layout's global one) but isn't doubled up.

- [x] **Step 4: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: flatten hero, drop decorative blurs and duplicate GridPattern

Per the approved visual redesign spec. Hero's gradient "Connect" text
becomes solid ink, both decorative blur circles are dropped, and the
page's redundant local GridPattern is removed -- Layout.tsx already
renders one globally on every page (About had the same duplication,
already fixed the same way).
EOF
)"
```

---

## Task 2: Quick Contact Cards — collapse per-card colors, convert to `Card`

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:**
- Consumes: `Card` from `../components/ui/Card` (new import).

- [x] **Step 1: Flatten the 4-item data array**

Find the array passed to `.map()` inside the "Quick Contact Cards" section (the one with `icon`, `title`, `content`, `color`, `iconBg`, `iconColor` per item — `color` is worth noting is already dead: `ContactCard` never destructures or reads it today). Replace the whole array literal with:

```tsx
                        {[
                            {
                                icon: <LocationIcon />,
                                title: 'Visit Us',
                                content: 'Jyamire, Chitwan, Nepal',
                            },
                            {
                                icon: <EmailIcon />,
                                title: 'Email Us',
                                content: 'pushpanjalicopy@gmail.com',
                                href: 'mailto:pushpanjalicopy@gmail.com',
                            },
                            {
                                icon: <PhoneIcon />,
                                title: 'Call Us',
                                content: '+9779855057383',
                                href: 'tel:+9779855057383',
                            },
                            {
                                icon: <WhatsAppIcon />,
                                title: 'WhatsApp',
                                content: 'Chat with us instantly',
                                href: WHATSAPP_URL,
                                external: true,
                            },
                        ].map((item, i) => (
```

(Drops `color`/`iconBg`/`iconColor` entirely — every card's icon chip becomes the same neutral treatment in Step 2, so there's nothing left to parameterize per item.)

- [x] **Step 2: Rewrite the `ContactCard` component**

Find:

```tsx
interface ContactCardProps {
    icon: React.ReactNode;
    title: string;
    content: string;
    href?: string;
    external?: boolean;
    color: string;
    iconBg: string;
    iconColor: string;
}

function ContactCard({ icon, title, content, href, external, iconBg, iconColor }: ContactCardProps) {
    const inner = (
        <div className={cn(
            "bg-white rounded-2xl p-6 shadow-subtle border border-gray-100/80 hover:shadow-medium transition-all duration-300 group h-full",
            "hover:-translate-y-1"
        )}>
            <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                iconBg, iconColor
            )}>
                {icon}
            </div>
            <h3 className="text-sm font-semibold text-slate-text uppercase tracking-wider mb-1">{title}</h3>
            <p className="text-charcoal font-semibold group-hover:text-amber-600 transition-colors">{content}</p>
        </div>
    );
```

Replace with:

```tsx
interface ContactCardProps {
    icon: React.ReactNode;
    title: string;
    content: string;
    href?: string;
    external?: boolean;
}

function ContactCard({ icon, title, content, href, external }: ContactCardProps) {
    const inner = (
        <Card className="p-6 group h-full">
            <div className="w-12 h-12 rounded-[4px] bg-surface text-ink flex items-center justify-center mb-4">
                {icon}
            </div>
            <h3 className="text-sm font-semibold text-graphite uppercase tracking-wider mb-1">{title}</h3>
            <p className="text-ink font-semibold group-hover:text-crimson transition-colors">{content}</p>
        </Card>
    );
```

- [x] **Step 3: Add the `Card` import**

```tsx
import { Card } from '../components/ui/Card';
```

- [x] **Step 4: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm all 4 quick-contact cards have identical flat-bordered styling (no per-card blue/purple/amber/green), the icon chip is neutral surface/ink, and hovering a card darkens its border with no lift.

- [x] **Step 5: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: collapse per-card accent colors, flatten quick-contact cards

Per the approved visual redesign spec. The 4 quick-contact cards
(Visit/Email/Call/WhatsApp) each had a bespoke blue/purple/amber/green
icon treatment -- collapsed to one neutral surface/ink treatment for
all 4, using the shared Card component (flat border, no shadow, no
hover-lift) instead of hand-rolled rounded-2xl/shadow classes.
EOF
)"
```

---

## Task 3: WhatsApp CTA banner — flatten structure, keep WhatsApp green

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:** none new.

- [x] **Step 1: Flatten the banner**

Find:

```tsx
                    <motion.a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="block relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#25D366] to-[#128C7E] p-8 md:p-10 shadow-lg group cursor-pointer"
                    >
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                                    <WhatsAppIcon className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">
                                        Start a Conversation on WhatsApp
                                    </h3>
                                    <p className="text-white/80 text-sm md:text-base">
                                        Get instant replies for orders, pricing, and inquiries.
                                    </p>
                                </div>
                            </div>
                            <div className="flex-shrink-0">
                                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#128C7E] font-bold shadow-md group-hover:shadow-lg transition-shadow">
                                    Chat Now
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                        {/* Decorative circles */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full" />
                        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white/5 rounded-full" />
                    </motion.a>
```

Replace with:

```tsx
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-[4px] bg-[#25D366] p-8 md:p-10 group cursor-pointer transition-colors hover:bg-[#1fb955]"
                    >
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-[4px] bg-white/15 flex items-center justify-center flex-shrink-0">
                                    <WhatsAppIcon className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">
                                        Start a Conversation on WhatsApp
                                    </h3>
                                    <p className="text-white/80 text-sm md:text-base">
                                        Get instant replies for orders, pricing, and inquiries.
                                    </p>
                                </div>
                            </div>
                            <div className="flex-shrink-0">
                                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-white text-[#128C7E] font-bold">
                                    Chat Now
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </a>
```

(Drops the gradient in favor of solid `#25D366` with a slightly darker hover shade, the whileHover/whileTap scale animation, the `backdrop-blur-sm` icon chip, the three decorative white circles, and both shadows — keeps WhatsApp green, the two-line copy, and the "Chat Now" affordance with its small arrow-slide-on-hover, which is a subtle, purposeful micro-interaction rather than a "decorative flourish.")

- [x] **Step 2: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm the banner is solid WhatsApp green with sharp corners, no decorative circles, no scale animation on hover/tap (just a slightly darker green), and the link still opens WhatsApp.

- [x] **Step 3: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: flatten WhatsApp CTA banner, keep WhatsApp brand green

Per the approved visual redesign spec -- WhatsApp's own brand green
stays as a deliberate exception to the one-accent-color rule, but the
banner itself flattens like everything else: solid color instead of
gradient, sharp corners instead of rounded-2xl, no backdrop-blur, no
decorative circles, no shadow, no hover/tap scale animation.
EOF
)"
```

---

## Task 4: Contact form + sidebar — flatten cards, crimson submit button, WhatsApp-green quick-action row kept

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:**
- Consumes: `buttonVariants` from `../components/ui/button-variants` (new import).

- [x] **Step 1: Flatten the form container and its highlight state**

Find:

```tsx
                            <div className={cn(
                                "bg-white rounded-2xl p-8 md:p-10 shadow-medium border transition-all duration-500",
                                isHighlighted
                                    ? "border-amber-500 ring-4 ring-amber-500/20 scale-[1.01] shadow-heavy"
                                    : "border-gray-100/80"
                            )}>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
```

Replace with:

```tsx
                            <div className={cn(
                                "rounded-[4px] bg-paper p-8 md:p-10 border transition-colors duration-500",
                                isHighlighted ? "border-crimson" : "border-border"
                            )}>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-[4px] bg-surface flex items-center justify-center">
```

- [x] **Step 2: Restyle the form heading, fields, and submit button**

Find:

```tsx
                                    <div>
                                        <h2 className="text-2xl font-bold text-charcoal">Send us a Message</h2>
                                        <p className="text-sm text-slate-text">We'll get back to you within 24 hours</p>
                                    </div>
```

Replace with:

```tsx
                                    <div>
                                        <h2 className="text-2xl font-bold text-ink">Send us a Message</h2>
                                        <p className="text-sm text-graphite">We'll get back to you within 24 hours</p>
                                    </div>
```

Find (the `<select>` for Subject):

```tsx
                                            <select
                                                id="subject"
                                                name="subject"
                                                className="w-full px-4 py-3.5 bg-ivory border border-warm-gray-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition text-charcoal appearance-none cursor-pointer"
                                            >
```

Replace with:

```tsx
                                            <select
                                                id="subject"
                                                name="subject"
                                                className="w-full px-4 py-3.5 bg-paper border border-border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-crimson focus:border-transparent transition text-ink appearance-none cursor-pointer"
                                            >
```

Find (the message `<textarea>`):

```tsx
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            className="w-full px-4 py-3.5 bg-ivory border border-warm-gray-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none text-charcoal"
                                            placeholder="Tell us what you need..."
                                        />
```

Replace with:

```tsx
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            className="w-full px-4 py-3.5 bg-paper border border-border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-crimson focus:border-transparent transition resize-none text-ink"
                                            placeholder="Tell us what you need..."
                                        />
```

Find the submit button:

```tsx
                                    <motion.button
                                        type="submit"
                                        disabled={status === "sending"}
                                        whileHover={{ scale: status === "sending" ? 1 : 1.02 }}
                                        whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
                                        className="w-full px-6 py-4 bg-gradient-to-r from-charcoal to-charcoal-light text-white font-bold rounded-xl shadow-medium hover:shadow-heavy transition-all flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
```

Replace with:

```tsx
                                    <button
                                        type="submit"
                                        disabled={status === "sending"}
                                        className={cn(buttonVariants({ variant: 'primary' }), 'w-full')}
                                    >
```

(`cn` is already imported in this file. Wrapping in `cn` rather than passing `className: 'w-full'` straight into `buttonVariants(...)` is deliberate — `cva` merges extra classes with plain `clsx`, not `tailwind-merge`, so passing a conflicting utility directly into `buttonVariants` can concatenate unpredictably rather than override, as already found once in the ProductDetail plan. `w-full` doesn't actually conflict with anything in `buttonVariants`' base classes here, but `cn(...)` is the safe pattern to reach for by default.) Close the tag with `</button>` instead of `</motion.button>` at the end of this button's JSX — find:

```tsx
                                        {status === "sending" ? "Sending..." : "Send Message"}
                                    </motion.button>
```

and change to:

```tsx
                                        {status === "sending" ? "Sending..." : "Send Message"}
                                    </button>
```

- [x] **Step 3: Restyle the Business Hours sidebar card**

Find:

```tsx
                            <div className="bg-white rounded-2xl p-7 shadow-medium border border-gray-100/80">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                                        <ClockIcon />
                                    </div>
                                    <h3 className="text-lg font-bold text-charcoal">Business Hours</h3>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { day: 'Sunday – Friday', time: '9:00 AM – 6:00 PM', active: true },
                                        { day: 'Saturday', time: 'Closed', active: false },
                                    ].map((schedule) => (
                                        <div
                                            key={schedule.day}
                                            className={cn(
                                                "flex items-center justify-between px-4 py-3 rounded-xl",
                                                schedule.active
                                                    ? "bg-teal-50/50 border border-teal-100"
                                                    : "bg-gray-50 border border-gray-100"
                                            )}
                                        >
                                            <span className="font-medium text-charcoal text-sm">{schedule.day}</span>
                                            <span className={cn(
                                                "text-sm font-semibold",
                                                schedule.active ? "text-teal-600" : "text-gray-400"
                                            )}>
                                                {schedule.time}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
```

Replace with:

```tsx
                            <Card className="p-7">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-[4px] bg-surface flex items-center justify-center">
                                        <ClockIcon />
                                    </div>
                                    <h3 className="text-lg font-bold text-ink">Business Hours</h3>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { day: 'Sunday – Friday', time: '9:00 AM – 6:00 PM', active: true },
                                        { day: 'Saturday', time: 'Closed', active: false },
                                    ].map((schedule) => (
                                        <div
                                            key={schedule.day}
                                            className="flex items-center justify-between px-4 py-3 rounded-[4px] border border-border bg-surface"
                                        >
                                            <span className="font-medium text-ink text-sm">{schedule.day}</span>
                                            <span className={cn(
                                                "text-sm font-semibold",
                                                schedule.active ? "text-ink" : "text-graphite"
                                            )}>
                                                {schedule.time}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
```

(Both schedule rows now share one flat treatment — the distinction between "open" and "closed" is carried by the text weight/color contrast alone, not a teal-vs-gray background split.)

- [x] **Step 4: Restyle the Quick Actions card — keep the WhatsApp row green, flatten the other two**

Find:

```tsx
                            <div className="bg-white rounded-2xl p-7 shadow-medium border border-gray-100/80">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                                        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-charcoal">Quick Actions</h3>
                                </div>
                                <div className="space-y-3">
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 p-3 rounded-xl bg-green-50 hover:bg-green-100 border border-green-100 transition-colors group"
                                    >
                                        <WhatsAppIcon className="w-5 h-5 text-green-600" />
                                        <span className="text-sm font-semibold text-green-800">Chat on WhatsApp</span>
                                        <svg className="w-4 h-4 text-green-500 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </a>
                                    <button
                                        onClick={handleEmailAction}
                                        className="w-full flex items-center gap-3 p-3 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-100 transition-colors group text-left"
                                    >
                                        <EmailIcon className="w-5 h-5 text-purple-600" />
                                        <span className="text-sm font-semibold text-purple-800">Send an Email</span>
                                        <svg className="w-4 h-4 text-purple-500 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                    <Link
                                        to="/brands"
                                        className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-100 transition-colors group"
                                    >
                                        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                        <span className="text-sm font-semibold text-amber-800">Browse Products</span>
                                        <svg className="w-4 h-4 text-amber-500 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
```

Replace with:

```tsx
                            <Card className="p-7">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-[4px] bg-surface flex items-center justify-center">
                                        <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-ink">Quick Actions</h3>
                                </div>
                                <div className="space-y-3">
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 p-3 rounded-[4px] border border-[#25D366]/30 bg-[#25D366]/10 hover:bg-[#25D366]/15 transition-colors group"
                                    >
                                        <WhatsAppIcon className="w-5 h-5 text-[#128C7E]" />
                                        <span className="text-sm font-semibold text-[#128C7E]">Chat on WhatsApp</span>
                                        <svg className="w-4 h-4 text-[#128C7E] ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </a>
                                    <button
                                        onClick={handleEmailAction}
                                        className="w-full flex items-center gap-3 p-3 rounded-[4px] border border-border bg-paper hover:border-ink transition-colors group text-left"
                                    >
                                        <EmailIcon className="w-5 h-5 text-ink" />
                                        <span className="text-sm font-semibold text-ink">Send an Email</span>
                                        <svg className="w-4 h-4 text-graphite ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                    <Link
                                        to="/brands"
                                        className="flex items-center gap-3 p-3 rounded-[4px] border border-border bg-paper hover:border-ink transition-colors group"
                                    >
                                        <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                        <span className="text-sm font-semibold text-ink">Browse Products</span>
                                        <svg className="w-4 h-4 text-graphite ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                            </Card>
```

(The WhatsApp row is the only one of the three that keeps a brand color — a subtle green-tinted border/background instead of the previous saturated `green-50`/`green-100`. Email and Browse Products both flatten to the same neutral ink/graphite/border treatment as everything else.)

- [x] **Step 5: Restyle the "Follow Us" social card**

Find:

```tsx
                            <div className="bg-gradient-to-br from-charcoal to-charcoal-light rounded-2xl p-7 shadow-medium text-white">
                                <h3 className="text-lg font-bold mb-2">Follow Us</h3>
                                <p className="text-white/60 text-sm mb-5">Stay connected for updates and offers</p>
                                <div className="flex gap-3">
                                    {[
                                        { label: 'Facebook', icon: <FacebookIcon />, href: '#' },
                                        { label: 'Instagram', icon: <InstagramIcon />, href: '#' },
                                        { label: 'WhatsApp', icon: <WhatsAppIcon className="w-5 h-5" />, href: WHATSAPP_URL },
                                    ].map((social) => (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                            aria-label={social.label}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
```

Replace with:

```tsx
                            <div className="rounded-[4px] bg-ink p-7 text-paper">
                                <h3 className="text-lg font-bold mb-2">Follow Us</h3>
                                <p className="text-paper/60 text-sm mb-5">Stay connected for updates and offers</p>
                                <div className="flex gap-3">
                                    {[
                                        { label: 'Facebook', icon: <FacebookIcon />, href: '#' },
                                        { label: 'Instagram', icon: <InstagramIcon />, href: '#' },
                                        { label: 'WhatsApp', icon: <WhatsAppIcon className="w-5 h-5" />, href: WHATSAPP_URL },
                                    ].map((social) => (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 rounded-[4px] bg-paper/10 hover:bg-paper/20 flex items-center justify-center transition-colors"
                                            aria-label={social.label}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
```

- [x] **Step 6: Add the `buttonVariants` import**

```tsx
import { buttonVariants } from '../components/ui/button-variants';
```

- [x] **Step 7: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm the form is flat-bordered (crimson border briefly when the highlight-on-scroll state triggers, via the "Send an Email" quick action), the submit button is solid crimson full-width, Business Hours rows are flat and neutral, Quick Actions shows one green-tinted WhatsApp row and two neutral rows, and Follow Us is a solid ink card with sharp-cornered icon buttons.

- [x] **Step 8: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: flatten form + sidebar, crimson submit button

Per the approved visual redesign spec. Form container and both
sidebar cards (Business Hours, Quick Actions, Follow Us) flatten to
the shared Card component / flat-bordered treatment. The "Send
Message" submit button becomes the page's one primary crimson action
-- the actual on-page conversion event, versus WhatsApp/email which
hand off elsewhere. Quick Actions keeps a subtle green tint on its
WhatsApp row only; Email and Browse Products flatten to neutral
ink/graphite like everything else.
EOF
)"
```

---

## Task 5: Map/location section — flatten the gradient border

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:** none new.

- [x] **Step 1: Flatten the map frame**

Find:

```tsx
                        {/* Map Container with styling */}
                        <div className="relative rounded-2xl overflow-hidden shadow-heavy">
                            {/* Decorative gradient border */}
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-amber-600 to-amber-800 p-[2px] rounded-2xl">
                                <div className="w-full h-full bg-white rounded-2xl" />
                            </div>

                            {/* Map iframe */}
                            <div className="relative z-10 rounded-2xl overflow-hidden">
```

Replace with:

```tsx
                        {/* Map Container */}
                        <div className="relative rounded-[4px] overflow-hidden border border-border">
                            <div className="relative z-10 rounded-[4px] overflow-hidden">
```

(The closing tags for the removed decorative-border `<div>` need to go too — find the two extra closing `</div>` tags right after the iframe that matched the removed wrapper, and remove one level of nesting to match. After this edit there should be exactly one wrapping `<div>` around the iframe, not three.)

- [x] **Step 2: Flatten the mobile location card**

Find:

```tsx
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        custom={1}
                        variants={fadeUp}
                        className="mt-6 bg-white rounded-xl shadow-medium p-5 md:hidden"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-charcoal">Jyamire, Chitwan, Nepal</h3>
                            </div>
                            <a
                                href="https://www.google.com/maps?q=27.617296011390057,84.54562497041809"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 bg-charcoal text-white text-sm font-medium rounded-lg hover:bg-charcoal-light transition-colors"
                            >
                                Directions
                            </a>
                        </div>
                    </motion.div>
```

Replace with:

```tsx
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        custom={1}
                        variants={fadeUp}
                        className="mt-6"
                    >
                        <Card className="p-5 md:hidden">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-surface text-ink rounded-[4px] flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-ink">Jyamire, Chitwan, Nepal</h3>
                                </div>
                                <a
                                    href="https://www.google.com/maps?q=27.617296011390057,84.54562497041809"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={buttonVariants({ variant: 'filled' })}
                                >
                                    Directions
                                </a>
                            </div>
                        </Card>
                    </motion.div>
```

- [x] **Step 3: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server at desktop width: confirm the map has a thin flat border, no gradient ring. At mobile width: confirm the location card is flat-bordered with an ink "Directions" button.

- [x] **Step 4: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: flatten map frame and mobile location card

Per the approved visual redesign spec. The map's decorative
gradient-ring border (a nested div trick simulating a gradient
border) becomes a plain flat border. The mobile-only location card
becomes the shared Card component with an ink-filled Directions
button instead of a gradient icon chip and rounded-xl button.
EOF
)"
```

---

## Task 6: FAQ section — flatten cards, drop backdrop-blur

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:** none new (Task 2 already imported `Card`).

**Correction found during execution:** this task's steps below propose wrapping each FAQ item in a `<motion.div>` around a plain `<details>`. That's unnecessary complexity — the *original* code already uses `motion.details` directly (framer-motion supports arbitrary custom elements via `motion.<tag>`), so the actual, simpler fix is to keep `motion.details` as the top-level element and just swap its className and its children's classNames to the flat/token treatment, with no extra wrapper div. The `Card`-vs-`<details>` incompatibility note below still applies (don't use the `Card` component here), but there's no need for a `<motion.div>` wrapper either.

- [x] **Step 1: Flatten the section wrapper and each FAQ item**

Find:

```tsx
            {/* ─── FAQ Section ─── */}
            <section className="relative z-10 py-16 bg-white/50 backdrop-blur-sm">
```

Replace with:

```tsx
            {/* ─── FAQ Section ─── */}
            <section className="relative z-10 py-16 bg-surface">
```

Find:

```tsx
                        {[
                            {
                                q: 'Do you accept bulk or wholesale orders?',
                                a: 'Absolutely! We offer competitive pricing for bulk and wholesale orders. Contact us via WhatsApp or email for a custom quote.',
                            },
                            {
                                q: 'What areas do you deliver to?',
                                a: 'We deliver across Nepal. For locations outside Chitwan, delivery times may vary. Contact us for specific delivery details.',
                            },
                            {
                                q: 'Can I customize notebook covers or rulings?',
                                a: 'Yes! We offer customization for large orders, including cover design, ruling type, and branding. Reach out to discuss your requirements.',
                            },
                            {
                                q: 'How quickly do you respond to inquiries?',
                                a: 'We typically respond within a few hours on WhatsApp and within 24 hours via email. For urgent inquiries, WhatsApp is the fastest way.',
                            },
                        ].map((faq, i) => (
                            <motion.details
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                className="group bg-white rounded-xl border border-gray-100 shadow-subtle overflow-hidden"
                            >
                                <summary className="flex items-center justify-between px-6 py-5 cursor-pointer select-none">
                                    <span className="font-semibold text-charcoal pr-4">{faq.q}</span>
                                    <svg
                                        className="w-5 h-5 text-slate-text flex-shrink-0 group-open:rotate-180 transition-transform duration-300"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </summary>
                                <div className="px-6 pb-5 text-slate-text leading-relaxed">
                                    {faq.a}
                                </div>
                            </motion.details>
                        ))}
```

Replace with:

```tsx
                        {[
                            {
                                q: 'Do you accept bulk or wholesale orders?',
                                a: 'Absolutely! We offer competitive pricing for bulk and wholesale orders. Contact us via WhatsApp or email for a custom quote.',
                            },
                            {
                                q: 'What areas do you deliver to?',
                                a: 'We deliver across Nepal. For locations outside Chitwan, delivery times may vary. Contact us for specific delivery details.',
                            },
                            {
                                q: 'Can I customize notebook covers or rulings?',
                                a: 'Yes! We offer customization for large orders, including cover design, ruling type, and branding. Reach out to discuss your requirements.',
                            },
                            {
                                q: 'How quickly do you respond to inquiries?',
                                a: 'We typically respond within a few hours on WhatsApp and within 24 hours via email. For urgent inquiries, WhatsApp is the fastest way.',
                            },
                        ].map((faq, i) => (
                            <motion.div
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                            >
                                <details className="group overflow-hidden rounded-[4px] border border-border bg-paper transition-colors duration-200 hover:border-ink">
                                    <summary className="flex items-center justify-between px-6 py-5 cursor-pointer select-none">
                                        <span className="font-semibold text-ink pr-4">{faq.q}</span>
                                        <svg
                                            className="w-5 h-5 text-graphite flex-shrink-0 group-open:rotate-180 transition-transform duration-300"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </summary>
                                    <div className="px-6 pb-5 text-graphite leading-relaxed">
                                        {faq.a}
                                    </div>
                                </details>
                            </motion.div>
                        ))}
```

Each item uses a native `<details>`/`<summary>` element with `Card`'s exact flat-border className applied directly, rather than the `Card` component itself — `Card` (`src/components/ui/Card.tsx`) always renders a plain `<div>` with no polymorphic `as` prop, so it can't render a `<details>` element; using it here would silently break the accordion's expand/collapse behavior.

- [x] **Step 2: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.

Open the dev server: confirm the FAQ section background has no blur, each question is a flat-bordered box, and clicking a question still expands/collapses it (native `<details>` behavior) with the chevron rotating.

- [x] **Step 3: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: flatten FAQ accordion, drop section backdrop-blur

Per the approved visual redesign spec. Each FAQ item keeps its native
<details>/<summary> accordion behavior but flattens to a plain
1px-bordered box (Card's exact className, applied directly since Card
itself has no polymorphic "as" prop and can't render a <details>
element). Drops the section's backdrop-blur background.
EOF
)"
```

---

## Task 7: Bottom CTA — flatten the gradient-border box

**Files:**
- Modify: `src/pages/Contact.tsx`

**Interfaces:** none new (Task 4 already imported `buttonVariants`).

- [x] **Step 1: Flatten the closing CTA**

Find:

```tsx
                        <div className="inline-block p-1 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600">
                            <div className="bg-ivory rounded-xl p-10 md:p-14 text-center">
                                <h2 className="text-3xl font-bold text-charcoal mb-4 font-serif">
                                    Ready to Get Started?
                                </h2>
                                <p className="text-slate-text mb-8 max-w-lg mx-auto">
                                    Whether it's a single order or a large partnership, we're just a message away.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        <WhatsAppIcon className="w-5 h-5" />
                                        WhatsApp Us
                                    </a>
                                    <Link
                                        to="/brands"
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-white font-bold rounded-xl shadow-lg hover:bg-charcoal-light hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        Explore Products
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
```

Replace with:

```tsx
                        <div className="rounded-[4px] border border-border bg-paper p-10 md:p-14 text-center">
                            <h2 className="text-3xl font-bold text-ink mb-4">
                                Ready to Get Started?
                            </h2>
                            <p className="text-graphite mb-8 max-w-lg mx-auto">
                                Whether it's a single order or a large partnership, we're just a message away.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-bold rounded-[4px] transition-colors hover:bg-[#1fb955]"
                                >
                                    <WhatsAppIcon className="w-5 h-5" />
                                    WhatsApp Us
                                </a>
                                <Link to="/brands" className={buttonVariants({ variant: 'filled' })}>
                                    Explore Products
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
```

(Drops the gradient-border-box pattern, `font-serif` heading, both buttons' shadow/hover-lift. "Explore Products" is ink-filled — not crimson, since this page's one primary crimson slot already belongs to the form's "Send Message" button — and WhatsApp keeps its green with the same darker-on-hover treatment used in Task 3's banner.)

- [x] **Step 2: Verify**

Run: `npx tsc -b --noEmit` — expect no errors.
Run: `npm run build` — expect success.
Run: `npx eslint src/pages/Contact.tsx` — expect no new errors.

Open the dev server and read through the whole Contact page top to bottom at mobile and desktop widths: hero, quick-contact cards, WhatsApp banner, form + sidebar, map, FAQ, closing CTA — confirm no leftover gradients, backdrop-blur, heavy shadows, or stock blue/purple/amber/teal/green colors anywhere except the WhatsApp-branded elements, and that exactly one button on the page (the form's "Send Message") is crimson.

- [x] **Step 3: Commit**

```bash
git add src/pages/Contact.tsx
git commit -m "$(cat <<'EOF'
Contact: flatten closing CTA, drop gradient-border box

Per the approved visual redesign spec. Same gradient-border-box
pattern already flattened on Landing and About gets the same
treatment here: plain flat-bordered box, font-serif dropped,
"Explore Products" ink-filled (not crimson -- that slot belongs to
the form's Send Message button), WhatsApp Us keeps its brand green.

This closes out the Contact page plan -- the last of the five
page-level plans in the visual redesign.
EOF
)"
```

---

## Post-plan state

After this plan lands: Contact matches the Modern Industrial system throughout, with WhatsApp green as the one documented, deliberate exception to the site's single-accent-color rule. This is the last of the five page-level plans (Landing, Products, ProductDetail, About, Contact) building on the Foundation plan — the visual redesign spec is now fully implemented.
