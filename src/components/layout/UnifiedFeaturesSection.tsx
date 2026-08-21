"use client";

import { motion } from 'framer-motion';
import { Leaf, Recycle, GraduationCap, Sun, Sprout } from 'lucide-react';
import { Card } from '../ui/Card';

export default function UnifiedFeaturesSection() {
    return (
        <section className="bg-transparent relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(#444 1px, transparent 1px)`,
                    backgroundSize: '32px 32px'
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 md:mb-16 text-center max-w-4xl mx-auto"
                >
                    {/* <span className="text-brand-deep font-bold tracking-wider uppercase text-sm mb-4 inline-block">
                        Why Puspanjali
                    </span> */}
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6">
                        Quality You Can <br />
                        <span className="italic font-serif text-slate-text">Feel & Trust</span>
                    </h2>
                    <p className="text-lg text-graphite max-w-2xl mx-auto leading-relaxed">
                        Built on principles of quality, reliability, and thoughtful design.
                        Experience the difference in every sheet.
                    </p>
                </motion.div>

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
            </div>
        </section>
    );
}
