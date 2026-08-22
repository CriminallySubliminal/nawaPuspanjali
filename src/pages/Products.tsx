import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products, brands, types, sizes as allSizeSpecs } from '../data/catalog';
import { EmptyState } from '../components/ui/EmptyState';
import { NotebookCard } from '../components/notebook/NotebookCard';
import { FilterPanel } from '../components/notebook/FilterPanel';
import { buttonVariants } from '../components/ui/button-variants';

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
    const [filterSheetOpen, setFilterSheetOpen] = useState(false);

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
            <section className="border-b border-border bg-paper py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center md:text-left">
                    <nav className="text-sm text-graphite mb-4" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">Products</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-ink">Our Product Lines</h1>
                </div>
            </section>

            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
                        <aside className="hidden lg:block">
                            <FilterPanel
                                brands={brands}
                                selectedBrandSlug={selectedBrandSlug}
                                onSelectBrand={(slug) => setSearchParams({ brand: slug }, { replace: true })}
                                availableTypes={availableTypes}
                                selectedTypeSlug={selectedTypeSlug}
                                onSelectType={(slug) => {
                                    setSelectedTypeSlug(slug);
                                    setSelectedSizeSlug(null);
                                }}
                                availableSizes={availableSizes}
                                selectedSizeSlug={selectedSizeSlug}
                                onSelectSize={setSelectedSizeSlug}
                            />
                        </aside>

                        <div className="lg:hidden">
                            <button
                                type="button"
                                onClick={() => setFilterSheetOpen(true)}
                                className={buttonVariants({ variant: 'outline' })}
                            >
                                Filters
                            </button>

                            <div
                                className={`fixed inset-0 z-[55] bg-ink/40 transition-opacity duration-300 ${filterSheetOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                                    }`}
                                onClick={() => setFilterSheetOpen(false)}
                                aria-hidden="true"
                            />
                            <aside
                                className={`fixed right-0 top-0 z-[56] h-full w-full max-w-xs transform overflow-y-auto bg-paper p-6 pt-8 shadow-heavy transition-transform duration-300 ${filterSheetOpen ? 'translate-x-0' : 'translate-x-full'
                                    }`}
                                aria-hidden={!filterSheetOpen}
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-ink">Filters</h2>
                                    <button
                                        type="button"
                                        onClick={() => setFilterSheetOpen(false)}
                                        aria-label="Close filters"
                                        className="flex h-8 w-8 items-center justify-center text-ink"
                                    >
                                        <span className="text-2xl leading-none">&times;</span>
                                    </button>
                                </div>
                                <FilterPanel
                                    brands={brands}
                                    selectedBrandSlug={selectedBrandSlug}
                                    onSelectBrand={(slug) => {
                                        setSearchParams({ brand: slug }, { replace: true });
                                        setFilterSheetOpen(false);
                                    }}
                                    availableTypes={availableTypes}
                                    selectedTypeSlug={selectedTypeSlug}
                                    onSelectType={(slug) => {
                                        setSelectedTypeSlug(slug);
                                        setSelectedSizeSlug(null);
                                    }}
                                    availableSizes={availableSizes}
                                    selectedSizeSlug={selectedSizeSlug}
                                    onSelectSize={setSelectedSizeSlug}
                                />
                            </aside>
                        </div>

                        <div>
                            {selectedBrand && (
                                <h2 className="mb-6 text-2xl font-bold text-ink">{selectedBrand.name}</h2>
                            )}

                            <AnimatePresence mode="popLayout">
                                {filteredResults.length > 0 ? (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
                                    >
                                        {filteredResults.map((product) => (
                                            <NotebookCard key={product.id} notebook={product} />
                                        ))}
                                    </motion.div>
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
                </div>
            </section>
        </div>
    );
}

export default Products;
