import { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getProductBySlug, brands, sizes as allSizeSpecs, rulings as allRulingSpecs, type SizeSpec } from '../data/catalog';
import { getCoverImage } from '../data/covers';
import { EmptyState } from '../components/ui/EmptyState';

import twoLinedImg from '../assets/images/rulings/2-Lined.png?w=800&format=webp';
import fourLinedImg from '../assets/images/rulings/4-Lined.png?w=800&format=webp';
import graphImg from '../assets/images/rulings/Graph.png?w=800&format=webp';
import gridImg from '../assets/images/rulings/Grid.png?w=800&format=webp';
import spiralImg from '../assets/images/rulings/Spiral.png?w=800&format=webp';
import blankImg from '../assets/images/rulings/blank.avif?w=800&format=webp';

function SizeBadgeWithPopover({ size }: { size: SizeSpec }) {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <span className="text-sm font-bold text-charcoal bg-ivory px-3 py-1 rounded-lg border border-warm-gray-dark/20 shadow-sm cursor-help block">
                {size.name}
            </span>
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-charcoal text-ivory text-xs font-bold rounded-none shadow-heavy z-50 whitespace-nowrap"
                    >
                        <div className="flex flex-col items-center gap-0.5">
                            <span className="text-[10px] text-ivory/60 tracking-widest">Dimensions (Width x Height)</span>
                            <span>{size.width} × {size.height} {size.unit}</span>
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-charcoal" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const rulingImages: Record<string, string> = {
    '2-lined': twoLinedImg,
    '4-lined': fourLinedImg,
    'graph': graphImg,
    'spiral': spiralImg,
    'grid': gridImg,
    'plain': blankImg,
};

export function ProductDetail() {
    const { notebookSlug } = useParams<{ notebookSlug: string }>();
    const navigate = useNavigate();
    const rulingsSectionRef = useRef<HTMLElement>(null);
    const [selectedRuling, setSelectedRuling] = useState<{ name: string; image: string } | null>(null);

    const product = notebookSlug ? getProductBySlug(notebookSlug) : undefined;

    if (!product) {
        return (
            <div className="py-24">
                <div className="max-w-7xl mx-auto px-8 lg:px-12">
                    <EmptyState
                        title="Product not found"
                        description="The requested product could not be found."
                        action={{ label: 'Back to Products', onClick: () => navigate('/products') }}
                    />
                </div>
            </div>
        );
    }

    const brand = brands.find(b => b.slug === product.brand);
    const productSizes = allSizeSpecs.filter(s => product.sizes.includes(s.slug));
    const productRulings = allRulingSpecs.filter(r => product.rulings.includes(r.slug));
    const cover = getCoverImage(product.slug);

    const scrollToRulings = () => {
        rulingsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="min-h-screen bg-ivory">
            <section className="py-8 bg-white border-b border-warm-gray">
                <div className="max-w-7xl mx-auto px-8 lg:px-12">
                    <nav className="text-sm text-graphite" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <Link to="/products" className="hover:text-charcoal transition-colors">Products</Link>
                        <span className="mx-3">{'>'}</span>
                        <Link to={`/products?brand=${product.brand}`} className="hover:text-charcoal transition-colors">
                            {brand?.name}
                        </Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">{product.name}</span>
                    </nav>
                </div>
            </section>

            <section className="py-8 md:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 lg:gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
                            className="flex items-start justify-center lg:sticky lg:top-8"
                        >
                            <div className="relative w-full max-w-xs lg:max-w-sm">
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                                    <picture>
                                        {Object.entries(cover.sources).map(([format, srcset]) => (
                                            <source key={format} srcSet={srcset} type={format} />
                                        ))}
                                        <img
                                            src={cover.img.src}
                                            width={cover.img.w}
                                            height={cover.img.h}
                                            alt={`${product.name} cover`}
                                            className="w-full h-full object-contain"
                                        />
                                    </picture>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                            <div className="mb-6">
                                <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
                                    {brand?.name}
                                </span>
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal leading-tight whitespace-nowrap overflow-hidden text-ellipsis">{product.name}</h1>
                            </div>

                            <div className="mb-6">
                                <h2 className="text-xs font-bold mb-4 uppercase tracking-widest text-amber-600">Technical Specifications</h2>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px] pt-0.5">Sizes</span>
                                        <span className="text-sm text-charcoal/40 pt-0.5">:</span>
                                        <div className="flex flex-wrap gap-2">
                                            {productSizes.length > 0 ? productSizes.map(size => (
                                                <SizeBadgeWithPopover key={size.slug} size={size} />
                                            )) : <span className="text-sm text-graphite italic">N/A</span>}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px]">Rulings</span>
                                        <span className="text-sm text-charcoal/40">:</span>
                                        <span className="text-base font-bold text-charcoal">
                                            {productRulings.length > 0 ? productRulings.map(r => r.name).join(', ') : 'N/A'}
                                        </span>
                                        <button
                                            onClick={scrollToRulings}
                                            className="relative ml-1 w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold hover:bg-amber-200 transition-colors cursor-pointer flex-shrink-0"
                                            title="View ruling samples" aria-label="View ruling samples"
                                        >
                                            <span className="relative z-10">i</span>
                                            <span className="absolute inset-0 rounded-full bg-red-800/50 animate-[ripple_2s_ease-out_infinite]" />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px]">Paper</span>
                                        <span className="text-sm text-charcoal/40">:</span>
                                        <span className="text-base font-bold text-charcoal">{brand?.paper} Paper</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide min-w-[130px]">Price</span>
                                        <span className="text-sm text-charcoal/40">:</span>
                                        <span className="text-base font-bold text-amber-700">MRP Rs. {product.mrp}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 mt-35">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-3 bg-charcoal text-white py-3.5 rounded-xl font-bold hover:bg-charcoal-light transition-all shadow-medium"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Inquire About This Product
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {product.description && (
                        <p className="text-base text-slate-text leading-relaxed mt-8 w-full text-justify">
                            {product.description}
                        </p>
                    )}
                </div>
            </section>

            {productRulings.length > 0 && (
                <section ref={rulingsSectionRef} id="rulings-section" className="py-8 md:py-10 overflow-hidden scroll-mt-4">
                    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="text-center mb-8"
                        >
                            <h2 className="text-2xl font-bold text-charcoal mb-2">Notebook Rulings</h2>
                            <p className="text-amber-500 text-base max-w-2xl mx-auto">
                                Available ruling styles for {product.name}
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                            {productRulings.map((ruling, idx) => {
                                const rulingImage = rulingImages[ruling.slug];
                                return (
                                    <motion.div
                                        key={ruling.slug}
                                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: idx * 0.1 }}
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
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            <AnimatePresence>
                {selectedRuling && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/90 backdrop-blur-sm"
                        onClick={() => setSelectedRuling(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedRuling(null)}
                                className="absolute top-4 right-4 p-2 bg-charcoal/10 hover:bg-charcoal/20 rounded-full transition-colors z-10"
                            >
                                <svg className="w-6 h-6 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <div className="aspect-square w-full bg-white">
                                <img src={selectedRuling.image} alt={selectedRuling.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="p-6 bg-white border-t border-warm-gray flex justify-between items-center">
                                <h3 className="text-xl font-bold text-charcoal">{selectedRuling.name}</h3>
                                <div className="text-graphite text-sm font-medium">Full Resolution View</div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default ProductDetail;
