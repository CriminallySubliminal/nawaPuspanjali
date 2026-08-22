import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Card } from '../components/ui/Card';
import { buttonVariants } from '../components/ui/button-variants';

import termImg from '@/assets/images/logos/term.webp?w=400&format=webp'

import founderImg from '@/assets/images/team/chandra_khanal.webp?w=400&format=webp';
import kumarImg from '@/assets/images/team/kumar_khanal.webp?w=400&format=webp';
import kiranImg from '@/assets/images/team/kiran_kumar_khanal.webp?w=400&format=webp'
import keshavImg from '@/assets/images/team/keshav.webp?w=400&format=webp'
import kishorImg from '@/assets/images/team/kishor.webp?w=400&format=webp'

import facility2 from '../assets/images/photos/factory-2.webp?w=1600&format=webp';
import facility3 from '../assets/images/photos/factory-3.webp?w=1600&format=webp';
import warehouse1 from '../assets/images/photos/warehouse-1.webp?w=1600&format=webp';

import packagingImg from '@/assets/images/machines/packaging_machine.webp?w=1000&format=webp';
import rulingImg from '@/assets/images/machines/ruling_machine.png?w=1000&format=webp';
import bindingImg from '@/assets/images/machines/binding_machine.png?w=1000&format=webp';


/**
 * About page with company story and values in a Z-pattern layout.
 */
export function About() {
    return (
        <div className="min-h-screen bg-ivory relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-24 overflow-hidden">
                <div className="container-wide relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl mx-auto"
                    >

                    <div className='flex gap-5 items-center justify-center mb-4'>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-ink mb-8 tracking-tight leading-tight">
                            Crafting Nepal's <br className="hidden md:block" />
                            Writing Legacy
                        </h1>
                        <img src={termImg} alt="" className='h-50' />
                    </div>
                    </motion.div>
                </div>
                {/* Decorative background blur */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-3xl -z-10 pointer-events-none" />
            </section>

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

            {/* Section: Industry-Standard Machinery */}
            <section className="py-12 md:py-20 lg:py-24 relative z-10 bg-ivory">
                <div className="container-wide">
                    <div className="mb-16 text-center max-w-3xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-charcoal mb-4"
                        >
                            State-of-the-Art Technology
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-slate-text"
                        >
                            We leverage industry-leading machinery to ensure precision, efficiency, and consistent quality in every product.
                        </motion.p>
                    </div>

                    <div className="space-y-24">
                        {[
                            {
                                title: "Automatic Reel-to-Sheet Ruling Machine",
                                subtitle: "Flexo Printing Excellence",
                                description: "Our Automatic reel-to-sheet Ruling/Flexo Printing Machine consists of a shaft-based motorized reel stand with a digital web guide, a 2-color printing tower, a pile delivery station with a motorized vibrating jogger, and a control panel with an HMI. It is suitable for rule or flexo printing on paper in 2 colors, delivering sheets in cut length directly from the paper reel.",
                                image: rulingImg,
                                alignment: "left"
                            },
                            {
                                title: "Automatic Shrink Wrapper",
                                subtitle: "Seamless Packaging Solutions",
                                description: "A fully automatic unmanned packaging machine with automatic film feeding, punching, and manual adjustment guide systems. Highly efficient and widely adapted for mass shrink packaging across various industries including printing, food, and electronics. A single machine is versatile enough for products of different heights and widths.",
                                image: packagingImg,
                                alignment: "right"
                            },
                            {
                                title: "Nova B104E",
                                subtitle: "Premium Binding Precision",
                                description: "The Nova B104E is our specialized machinery for high-quality binding. It ensures durability and a perfect finish for all our notebooks, providing that signature flat-lay opening and long-lasting structural integrity.",
                                image: bindingImg,
                                alignment: "left"
                            }
                        ].map((machine, index) => (
                            <div key={index} className={cn(
                                "grid lg:grid-cols-2 gap-12 items-center",
                                machine.alignment === "right" ? "lg:flex-row-reverse" : ""
                            )}>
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

                                <motion.div
                                    initial={{ opacity: 0, x: machine.alignment === "left" ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8 }}
                                    className={cn(
                                        machine.alignment === "right" ? "lg:order-1" : ""
                                    )}
                                >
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
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 4: Vision & Leadership */}
            <section className="py-12 md:py-20 lg:py-32 relative z-10">
                <div className="container-wide">
                    <div className="mb-16 md:text-center max-w-3xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-charcoal mb-4"
                        >
                            Visionary Leadership
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-slate-text"
                        >
                            Guided by the wisdom of our founder and driven by the passion of the next generation.
                        </motion.p>
                    </div>

                    <div className="space-y-16">
                        {/* Level 1: The Founder */}
                        <div className="flex justify-center">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-center max-w-lg"
                            >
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
                            </motion.div>
                        </div>

                        {/* Connector: static hierarchy tree linking founder to the 4 directors */}
                        <div className="hidden lg:block">
                            {/* Stem down from the founder, with a node marking his connection point */}
                            <div className="relative mx-auto h-10 w-px bg-graphite/30">
                                <span className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ink" />
                            </div>

                            {/* Horizontal bar + 4 drops, aligned to the same grid as the director cards below */}
                            <div className="grid grid-cols-4 gap-8">
                                {[0, 1, 2, 3].map((i) => (
                                    <div key={i} className="relative h-8">
                                        <div
                                            className={`absolute top-0 h-px bg-graphite/30 ${i === 0 ? 'left-1/2 right-0' : i === 3 ? 'left-0 right-1/2' : 'inset-x-0'
                                                }`}
                                        />
                                        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-graphite/30" />
                                        <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ink" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Level 2: The Partners */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
                            {[
                                { name: "Keshav Khanal", role: "Managing Director", quote: "Innovation is respecting tradition while embracing the future.", image: keshavImg },
                                { name: "Kiran Kumar Khanal", role: "Director of Operations", quote: "Efficiency meets excellence in every page we produce.", image: kiranImg },
                                { name: "Kumar Khanal", role: "Director of Quality", quote: "Perfection is not an accident; it is the result of high intention.", image: kumarImg },
                                { name: "Kishor Khanal", role: "Director of Marketing", quote: "Connecting our stories with yours, one notebook at a time.", image: kishorImg }
                            ].map((partner: { name: string; role: string; quote: string; image?: string }, index) => (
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
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 md:py-20 lg:py-32 relative z-10">
                <div className="container-wide">
                    <div className="text-center">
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
                    </div>
                </div>
            </section>
        </div>
    );
}



export default About;

