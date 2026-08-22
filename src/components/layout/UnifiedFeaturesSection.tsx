"use client";

import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { brands, products } from '../../data/catalog';
import { getCoverImage } from '../../data/covers';
import warehouseImg from '../../assets/images/photos/warehouse-2.webp?w=1600&format=webp';
import facilityImg from '../../assets/images/photos/front.webp?w=800&format=webp';

/** One representative cover per brand, so the stack actually shows the range. */
const coverStack = brands.flatMap((brand) => {
    const product = products.find((p) => p.brand === brand.slug);
    return product ? [{ name: brand.name, cover: getCoverImage(product.slug) }] : [];
});

/** Real copybook ruling: a rule every 28px, matching the text's line-height. */
const ruledPaper = {
    backgroundImage:
        'repeating-linear-gradient(to bottom, transparent 0, transparent 27px, var(--color-border) 27px, var(--color-border) 28px)',
    backgroundPosition: '0 6px',
};

export default function UnifiedFeaturesSection() {
    return (
        <section className="w-full bg-surface py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 md:mb-16 text-center max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-tight mb-6">
                        Quality You Can <br />
                        <span className="text-graphite">Feel &amp; Trust</span>
                    </h2>
                    <p className="text-lg text-graphite max-w-2xl mx-auto leading-relaxed">
                        Built on principles of quality, reliability, and thoughtful design.
                        Experience the difference in every sheet.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-6 auto-rows-[minmax(140px,auto)] md:auto-rows-[minmax(210px,auto)]">
                    {/* --- Row 1 --- */}

                    {/* Quality Assured — the spec sheet every batch is checked against */}
                    <Card className="flex flex-col p-6 md:p-8">
                        <dl className="mb-5 md:mb-6">
                            {[
                                ['Paper', '70–100 GSM'],
                                ['Binding', 'Flat-lay tested'],
                                ['Edges', 'Precision cut'],
                            ].map(([spec, value]) => (
                                <div
                                    key={spec}
                                    className="flex items-baseline justify-between border-b border-border py-1.5 last:border-b-0"
                                >
                                    <dt className="text-[10px] font-semibold uppercase tracking-widest text-graphite">
                                        {spec}
                                    </dt>
                                    <dd className="text-xs font-semibold text-ink">{value}</dd>
                                </div>
                            ))}
                        </dl>
                        <h3 className="mb-1 text-base font-semibold text-ink md:mb-3 md:text-xl">
                            Quality Assured
                        </h3>
                        <p className="text-xs leading-relaxed text-graphite md:text-sm">
                            Every notebook undergoes rigorous quality checks. From paper weight to binding strength, we ensure consistency.
                        </p>
                    </Card>

                    {/* Wide Selection — one real cover per brand */}
                    <Card className="flex flex-col p-6 md:p-8">
                        <div className="mb-5 flex md:mb-6" aria-hidden="true">
                            {coverStack.map(({ name, cover }, i) => (
                                <div
                                    key={name}
                                    className="h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-[2px] border border-border bg-paper"
                                    style={{ marginLeft: i === 0 ? 0 : '-1.5rem', zIndex: i }}
                                >
                                    <img
                                        src={cover.img.src}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-ink md:mb-3 md:text-xl">
                            Wide Selection
                        </h3>
                        <p className="text-xs leading-relaxed text-graphite md:text-sm">
                            Multiple brands, sizes, and specifications to match your exact requirements. Academic, professional, or everyday use.
                        </p>
                    </Card>

                    {/* Made in Nepal — the actual building */}
                    <Card className="col-span-1 flex flex-col p-6 sm:col-span-2 md:col-span-1 md:p-8">
                        <div className="mb-5 h-24 overflow-hidden rounded-[2px] border border-border md:mb-6">
                            <img
                                src={facilityImg}
                                alt="The Nawa Puspanjali facility in Jyamire, Chitwan"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-ink md:mb-3 md:text-xl">
                            Made in Nepal
                        </h3>
                        <p className="text-xs leading-relaxed text-graphite md:text-sm">
                            Proudly manufactured in Nepal, supporting local industry and craftsmanship while serving customers nationwide.
                        </p>
                    </Card>

                    {/* --- Rows 2 & 3 --- */}

                    {/* Eco-Conscious (2x2) — real paper stock, shot in our own warehouse */}
                    <Card className="hidden overflow-hidden p-0 md:col-span-2 md:row-span-2 md:flex md:flex-col">
                        <div className="min-h-0 flex-1 overflow-hidden border-b border-border">
                            <img
                                src={warehouseImg}
                                alt="Paper stock held at the Nawa Puspanjali warehouse"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="p-8 md:p-10">
                            <h3 className="mb-2 text-xl font-bold text-ink md:mb-3 md:text-3xl">Eco-Conscious Sourcing</h3>
                            <p className="max-w-md text-sm leading-relaxed text-graphite md:text-base">
                                We source our paper from certified sustainable forests. Every notebook you buy contributes to a greener, healthier planet for future generations.
                            </p>
                        </div>
                    </Card>

                    {/* Recyclable (1x2) — the number carries the card */}
                    <Card className="hidden flex-col justify-between p-6 sm:p-8 md:row-span-2 md:flex md:h-full md:p-10">
                        <div className="flex flex-col gap-1.5" aria-hidden="true">
                            {[100, 88, 76, 64].map((width) => (
                                <span
                                    key={width}
                                    className="block h-px bg-border"
                                    style={{ width: `${width}%` }}
                                />
                            ))}
                        </div>
                        <div className="mt-8">
                            <p className="text-5xl font-semibold leading-none tracking-tight text-ink md:text-6xl">100%</p>
                            <h3 className="mt-3 text-lg font-bold text-ink md:text-2xl">Recyclable</h3>
                            <p className="mb-2 mt-1 text-xs font-bold uppercase tracking-widest text-graphite md:mb-4">
                                Sustainability First
                            </p>
                            <p className="text-sm text-graphite md:text-base">
                                Closing the loop on waste. Our materials are chosen to be fully recyclable.
                            </p>
                        </div>
                    </Card>

                    {/* --- Row 4 --- */}

                    {/* Premium Finish (2x1) — the signature: our actual ruled surface */}
                    <Card className="hidden flex-col items-stretch gap-6 p-6 sm:p-8 md:col-span-2 md:flex md:flex-row md:items-center md:gap-8 md:p-10">
                        <div className="flex-1">
                            <h3 className="mb-3 text-lg font-bold text-ink md:text-2xl">Premium Finish</h3>
                            <p className="text-sm leading-relaxed text-graphite md:text-base">
                                Experience the smoothness of high-GSM paper designed for bleed-resistance. Perfect for fountain pens, gel pens, and pencils alike.
                            </p>
                        </div>
                        <div
                            className="relative h-full min-h-[8.75rem] w-full overflow-hidden rounded-[2px] border border-border bg-paper md:w-[45%]"
                            style={ruledPaper}
                            aria-hidden="true"
                        >
                            {/* the margin rule, exactly where a copybook puts it */}
                            <span className="absolute inset-y-0 left-10 w-px bg-crimson/50" />
                            {/* pt puts the baseline ~2px above each rule, so the text rests on the line */}
                            <p className="pl-[3.25rem] pr-4 pt-[13px] text-[13px] leading-[28px] text-ink">
                                No bleed-through.
                                <br />
                                No show-through.
                                <br />
                                <span className="text-graphite">Just clean lines.</span>
                            </p>
                        </div>
                    </Card>

                    {/* Whiter & Brighter (1x1) — show the difference instead of claiming it */}
                    <Card className="hidden flex-col p-6 sm:p-8 md:flex md:p-8">
                        <div className="mb-5 grid grid-cols-2 gap-2 md:mb-6" aria-hidden="true">
                            {[
                                { label: 'Standard', tone: '#e8e5dd' },
                                { label: 'Ours', tone: '#fdfffc' },
                            ].map(({ label, tone }) => (
                                <div key={label}>
                                    <div
                                        className="h-16 w-full rounded-[2px] border border-border"
                                        style={{ backgroundColor: tone }}
                                    />
                                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-graphite">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <h3 className="mb-1 text-lg font-bold text-ink md:mb-2 md:text-xl">Whiter &amp; Brighter</h3>
                        <p className="text-sm text-graphite">
                            High brightness for high contrast. Your notes stay legible and vivid.
                        </p>
                    </Card>
                </div>
            </div>
        </section>
    );
}
