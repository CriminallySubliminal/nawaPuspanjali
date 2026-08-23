import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { buttonVariants } from '../components/ui/button-variants';
import { Card } from '../components/ui/Card';
import CountUp from '../components/CountUp';
import UnifiedFeaturesSection from '../components/layout/UnifiedFeaturesSection';
import NepalReachMap from '../components/layout/NepalReachMap';
import HeroNotebookBento from '../components/layout/HeroNotebookBento';
import { About } from './About';
import pathsalaLogo from '../assets/images/logos/pathsala.png?w=300&format=webp';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png?w=300&format=webp';
import ruffLogo from '../assets/images/logos/ruff_copy.png?w=300&format=webp';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png?w=300&format=webp';

/**
 * Landing page.
 */
export function Landing() {
    return (
        <div>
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
                            <p lang="ne" className="mx-auto max-w-xl text-base font-semibold leading-snug text-crimson sm:text-lg lg:mx-0">
                                गुणस्तरीय उत्पादन मर्यादित व्यापार, नव पुष्पाञ्जली कपि उद्योगको आधार
                            </p>
                            <h1 className="mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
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
                            className="mx-auto w-full max-w-md lg:max-w-none"
                        >
                            <HeroNotebookBento />
                        </motion.div>
                    </div>
                </div>
            </section>


            {/* Unified Features & Quality Section */}
            <UnifiedFeaturesSection />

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

            {/* Stats Section */}
            <section className="py-12 md:py-24 bg-white w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-2">
                                    {(() => {
                                        const numericMatch = stat.value.match(/(\d+)(.*)/);
                                        if (numericMatch) {
                                            const [, number, suffix] = numericMatch;
                                            return (
                                                <>
                                                    <CountUp
                                                        to={parseInt(number)}
                                                        duration={2}
                                                        startWhen={true}
                                                    />
                                                    {suffix}
                                                </>
                                            );
                                        }
                                        return stat.value;
                                    })()}
                                </div>
                                <div className="text-sm text-slate-text uppercase tracking-wider">
                                    {stat.label}
                                </div>

                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Distribution Districts Section */}
            <section className="py-12 md:py-24 bg-transparent overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-center"
                    >
                        <span className="mb-4 inline-flex items-center gap-2 rounded-[4px] border border-border bg-surface px-4 py-2 text-sm font-medium text-graphite">
                            <svg className="w-4 h-4 text-crimson" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Our Reach Across Nepal
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">
                            Distributing Nationwide
                        </h2>
                        <p className="text-graphite text-lg max-w-2xl mx-auto">
                            Reaching every district in Nepal with quality notebooks that inspire.
                        </p>
                    </motion.div>
                </div>

                {/* Reach map */}
                <div className="px-4 sm:px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <NepalReachMap />
                    </motion.div>

                    <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-graphite">
                        We are proud to distribute our premium notebooks to every corner of Nepal,
                        reaching students and professionals across all{' '}
                        <strong className="text-ink">77 districts</strong>, from Mechi to Mahakali,
                        Himal to Terai.
                    </p>
                </div>
            </section>

            {/* About Section Continuation */}
            <div id="about">
                <About />
            </div>
        </div>
    );
}


const productLines = [
    {
        name: 'Pathsala',
        tagline: 'Timeless quality for everyday writing',
        href: '/products?brand=pathsala',
        image: pathsalaLogo,
    },
    {
        name: 'Puspanjali',
        tagline: 'Empowering education through quality stationery',
        href: '/products?brand=puspanjali',
        image: puspanjaliPlusLogo,
    },
    {
        name: 'Ruff',
        tagline: 'Where professionalism meets precision',
        href: '/products?brand=campus-ruff',
        image: ruffLogo,
    },
    {
        name: 'Bullet Plus',
        tagline: 'Where professionalism meets precision',
        href: '/products?brand=bullet-plus',
        image: bulletPlusLogo,
    },
];

const stats = [
    { value: '4', label: 'Product Lines' },
    { value: '30+', label: 'Notebook Variants' },
    { value: '100%', label: 'Quality Tested' },
    { value: 'Nepal', label: 'Proudly Made In' },
];

export default Landing;

