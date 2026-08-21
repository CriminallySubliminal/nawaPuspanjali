import { useState, useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products, brands, types, sizes as allSizeSpecs } from '../data/catalog';
import { EmptyState } from '../components/ui/EmptyState';
import { NotebookCard } from '../components/notebook/NotebookCard';
import pathsalaLogo from '../assets/images/logos/pathsala.png?w=300&format=webp';
import puspanjaliPlusLogo from '../assets/images/logos/puspanjali.png?w=300&format=webp';
import ruffLogo from '../assets/images/logos/ruff_copy.png?w=300&format=webp';
import bulletPlusLogo from '../assets/images/logos/bullet_plus.png?w=300&format=webp';

/**
 * Unified Products page - Consolidated browsing experience for notebooks.
 * Allows filtering by Brand, Type, and Size.
 */
export function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const brandParam = searchParams.get('brand');
    const typeParam = searchParams.get('notebook_type');
    const sizeParam = searchParams.get('size');

    const [selectedBrandSlug, setSelectedBrandSlug] = useState<string | null>(null);
    const [selectedTypeSlug, setSelectedTypeSlug] = useState<string | null>(null);
    const [selectedSizeSlug, setSelectedSizeSlug] = useState<string | null>(null);

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
            setTimeout(checkScroll, 350);
        }
    };

    // Synchronize selection state with URL parameters
    useEffect(() => {
        const urlBrand = brandParam ? brands.find(b => b.slug === brandParam) : null;
        if (urlBrand) {
            setSelectedBrandSlug(urlBrand.slug);
        } else if (brands.length > 0) {
            const firstBrand = brands[0];
            setSelectedBrandSlug(firstBrand.slug);
            setSearchParams(prev => {
                prev.set('brand', firstBrand.slug);
                return prev;
            }, { replace: true });
        }

        if (typeParam && types.some(t => t.slug === typeParam)) {
            setSelectedTypeSlug(typeParam);
        }
        if (sizeParam && allSizeSpecs.some(s => s.slug === sizeParam)) {
            setSelectedSizeSlug(sizeParam);
        }
    }, [brandParam, typeParam, sizeParam, setSearchParams]);

    const filteredResults = useMemo(() => {
        return products.filter(p => {
            const matchesBrand = !selectedBrandSlug || p.brand === selectedBrandSlug;
            const matchesType = !selectedTypeSlug || p.type === selectedTypeSlug;
            const matchesSize = !selectedSizeSlug || p.sizes.includes(selectedSizeSlug);
            return matchesBrand && matchesType && matchesSize;
        });
    }, [selectedBrandSlug, selectedTypeSlug, selectedSizeSlug]);

    const availableTypes = useMemo(() => {
        if (!selectedBrandSlug) return types;
        const slugsInBrand = new Set(products.filter(p => p.brand === selectedBrandSlug).map(p => p.type));
        return types.filter(t => slugsInBrand.has(t.slug));
    }, [selectedBrandSlug]);

    const availableSizes = useMemo(() => {
        const slugsInScope = new Set(
            products
                .filter(p => (!selectedBrandSlug || p.brand === selectedBrandSlug) && (!selectedTypeSlug || p.type === selectedTypeSlug))
                .flatMap(p => p.sizes)
        );
        return allSizeSpecs.filter(s => slugsInScope.has(s.slug));
    }, [selectedBrandSlug, selectedTypeSlug]);

    useEffect(() => {
        if (availableTypes.length > 0) {
            if (!availableTypes.some(t => t.slug === selectedTypeSlug)) {
                setSelectedTypeSlug(availableTypes[0].slug);
            }
        } else {
            setSelectedTypeSlug(null);
        }
    }, [availableTypes, selectedTypeSlug]);

    useEffect(() => {
        if (availableSizes.length > 0) {
            if (!availableSizes.some(s => s.slug === selectedSizeSlug)) {
                setSelectedSizeSlug(availableSizes[0].slug);
            }
        } else {
            setSelectedSizeSlug(null);
        }
    }, [availableSizes, selectedSizeSlug]);

    const selectedBrand = brands.find(b => b.slug === selectedBrandSlug);

    return (
        <div className="min-h-screen bg-ivory pb-24">
            <section className="bg-white border-b border-warm-gray py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center md:text-left">
                    <nav className="text-sm text-graphite mb-4" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">Products</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-charcoal">Our Product Lines</h1>
                </div>
            </section>

            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                    <div className="flex flex-col gap-10">
                        <div className="relative group">
                            <AnimatePresence>
                                {showLeftArrow && (
                                    <motion.button
                                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                                        onClick={() => scroll('left')}
                                        className="absolute left-0 top-1/2 -translate-y-[calc(50%+12px)] z-30 bg-white border border-warm-gray rounded-full p-2.5 shadow-lg hover:bg-charcoal hover:text-white transition-all scale-90 md:scale-100"
                                        aria-label="Scroll left"
                                    >
                                        <ChevronLeft size={20} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                            <AnimatePresence>
                                {showRightArrow && (
                                    <motion.button
                                        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                                        onClick={() => scroll('right')}
                                        className="absolute right-0 top-1/2 -translate-y-[calc(50%+12px)] z-30 bg-white border border-warm-gray rounded-full p-2.5 shadow-lg hover:bg-charcoal hover:text-white transition-all scale-90 md:scale-100"
                                        aria-label="Scroll right"
                                    >
                                        <ChevronRight size={20} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                            <div className="absolute left-0 top-0 bottom-8 w-16 bg-gradient-to-r from-ivory to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute right-0 top-0 bottom-8 w-16 bg-gradient-to-l from-ivory to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div
                                ref={scrollContainerRef}
                                onScroll={checkScroll}
                                data-scroll-container
                                className="flex items-center md:justify-center gap-4 overflow-x-auto pb-6 px-4 sm:px-6 md:px-16 scroll-smooth no-scrollbar"
                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
                            >
                                {brands.map((brand) => (
                                    <button
                                        key={brand.slug}
                                        onClick={() => setSearchParams({ brand: brand.slug }, { replace: true })}
                                        className={`w-40 md:w-48 py-2.5 rounded-sm font-bold transition-all whitespace-nowrap shadow-sm border flex-shrink-0 flex items-center justify-center ${selectedBrandSlug === brand.slug
                                            ? 'bg-charcoal text-white border-charcoal scale-105 z-20'
                                            : 'bg-white text-charcoal border-warm-gray hover:border-charcoal/30'
                                            }`}
                                    >
                                        {brand.name}
                                    </button>
                                ))}
                                <div className="w-4 flex-shrink-0" />
                            </div>
                        </div>

                        {selectedBrand && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                key={selectedBrand.name}
                                className="text-center"
                            >
                                <h2 className="w-40 mx-auto">
                                    <img src={logoMap.get(selectedBrand.slug)} alt={selectedBrand.name} />
                                </h2>
                            </motion.div>
                        )}

                        <div className="bg-white/50 backdrop-blur-sm rounded-[1.5rem] md:rounded-[2.5rem] p-4 sm:p-6 md:p-10 border border-white/20 shadow-medium max-w-5xl mx-auto w-full">
                            <div className="space-y-6 md:space-y-10">
                                {(!selectedBrandSlug || availableTypes.length > 0) && (
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                                        <label className="text-base md:text-lg font-bold text-charcoal min-w-[180px]">Select Type:</label>
                                        <div className="md:hidden relative">
                                            <select
                                                value={selectedTypeSlug || ''}
                                                onChange={(e) => {
                                                    setSelectedTypeSlug(e.target.value || null);
                                                    setSelectedSizeSlug(null);
                                                }}
                                                className="w-full bg-white border-2 border-warm-gray-dark/50 rounded-xl px-4 py-3 text-sm font-medium text-charcoal outline-none focus:border-charcoal transition-all appearance-none pr-10"
                                            >
                                                {availableTypes.map((type) => (
                                                    <option key={type.slug} value={type.slug}>{type.name}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50">
                                                <ChevronDown size={18} />
                                            </div>
                                        </div>
                                        <div className="hidden md:flex flex-wrap gap-4">
                                            {availableTypes.map((type) => (
                                                <button
                                                    key={type.slug}
                                                    onClick={() => {
                                                        setSelectedTypeSlug(type.slug);
                                                        setSelectedSizeSlug(null);
                                                    }}
                                                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all border-2 ${selectedTypeSlug === type.slug
                                                        ? 'bg-charcoal text-white border-charcoal shadow-sm'
                                                        : 'bg-white text-charcoal/80 border-warm-gray-dark hover:border-charcoal/30 hover:bg-warm-gray/10'
                                                        }`}
                                                >
                                                    {type.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {availableSizes.length > 0 && (
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                                        <label className="text-base md:text-lg font-bold text-charcoal min-w-[180px]">Select Size:</label>
                                        <div className="md:hidden relative">
                                            <select
                                                value={selectedSizeSlug || ''}
                                                onChange={(e) => setSelectedSizeSlug(e.target.value || null)}
                                                className="w-full bg-white border-2 border-warm-gray-dark/50 rounded-xl px-4 py-3 text-sm font-medium text-charcoal outline-none focus:border-charcoal transition-all appearance-none pr-10"
                                            >
                                                {availableSizes.map((size) => (
                                                    <option key={size.slug} value={size.slug}>{size.name} ({size.width}x{size.height} {size.unit})</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50">
                                                <ChevronDown size={18} />
                                            </div>
                                        </div>
                                        <div className="hidden md:flex flex-wrap gap-4">
                                            {availableSizes.map((size) => (
                                                <button
                                                    key={size.slug}
                                                    onClick={() => setSelectedSizeSlug(size.slug)}
                                                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all border-2 ${selectedSizeSlug === size.slug
                                                        ? 'bg-charcoal text-white border-charcoal shadow-sm'
                                                        : 'bg-white text-charcoal/80 border-warm-gray-dark hover:border-charcoal/30 hover:bg-warm-gray/10'
                                                        }`}
                                                >
                                                    {size.name} <span className="text-[10px] opacity-60 ml-1 font-normal">({size.width}x{size.height} {size.unit})</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <AnimatePresence mode="popLayout">
                            {filteredResults.length > 0 ? (
                                <>
                                    <motion.div
                                        layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                        className="hidden lg:grid grid-cols-3 xl:grid-cols-5 gap-5"
                                    >
                                        {filteredResults.map((product) => (
                                            <NotebookCard key={product.id} notebook={product} />
                                        ))}
                                    </motion.div>

                                    <div className="lg:hidden -mx-8 px-8 flex flex-col gap-4 overflow-hidden">
                                        <div className="flex justify-between items-center mb-2 px-2">
                                            <span className="text-xs font-bold text-graphite uppercase tracking-widest">
                                                {filteredResults.length} Items
                                            </span>
                                            <div className="flex items-center gap-1.5 text-[10px] text-graphite animate-pulse">
                                                <span>Scroll horizontally</span>
                                                <ChevronRight size={12} />
                                            </div>
                                        </div>
                                        <motion.div
                                            layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                            className="flex gap-3 overflow-x-auto pb-6 snap-x no-scrollbar"
                                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
                                        >
                                            {filteredResults.map((product) => (
                                                <div key={product.id} className="snap-start flex-shrink-0">
                                                    <NotebookCard notebook={product} variant="compact" />
                                                </div>
                                            ))}
                                            <div className="w-8 flex-shrink-0" />
                                        </motion.div>
                                    </div>
                                </>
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
            </section>
        </div>
    );
}

const logoMap = new Map<string, string>([
    ['pathsala', pathsalaLogo],
    ['puspanjali', puspanjaliPlusLogo],
    ['campus-ruff', ruffLogo],
    ['bullet-plus', bulletPlusLogo],
]);

export default Products;
