import { cn } from '../../lib/utils';
import type { Brand, NotebookType, SizeSpec } from '../../data/catalog';

interface FilterPanelProps {
    brands: Brand[];
    selectedBrandSlug: string | null;
    onSelectBrand: (slug: string) => void;
    availableTypes: NotebookType[];
    selectedTypeSlug: string | null;
    onSelectType: (slug: string) => void;
    availableSizes: SizeSpec[];
    selectedSizeSlug: string | null;
    onSelectSize: (slug: string) => void;
}

function filterOptionClass(selected: boolean) {
    return cn(
        'w-full rounded-[4px] px-3 py-2 text-left text-sm font-semibold transition-colors',
        selected ? 'bg-ink text-paper' : 'bg-surface text-ink hover:bg-border/70'
    );
}

export function FilterPanel({
    brands,
    selectedBrandSlug,
    onSelectBrand,
    availableTypes,
    selectedTypeSlug,
    onSelectType,
    availableSizes,
    selectedSizeSlug,
    onSelectSize,
}: FilterPanelProps) {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-graphite">Brand</h3>
                <div className="flex flex-col gap-2">
                    {brands.map((brand) => (
                        <button
                            key={brand.slug}
                            type="button"
                            onClick={() => onSelectBrand(brand.slug)}
                            className={filterOptionClass(selectedBrandSlug === brand.slug)}
                        >
                            {brand.name}
                        </button>
                    ))}
                </div>
            </div>

            {availableTypes.length > 0 && (
                <div>
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-graphite">Type</h3>
                    <div className="grid grid-cols-2 gap-2">
                        {availableTypes.map((type) => (
                            <button
                                key={type.slug}
                                type="button"
                                onClick={() => onSelectType(type.slug)}
                                className={filterOptionClass(selectedTypeSlug === type.slug)}
                            >
                                {type.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {availableSizes.length > 0 && (
                <div>
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-graphite">Size</h3>
                    <div className="grid grid-cols-2 gap-2">
                        {availableSizes.map((size) => (
                            <button
                                key={size.slug}
                                type="button"
                                onClick={() => onSelectSize(size.slug)}
                                className={filterOptionClass(selectedSizeSlug === size.slug)}
                            >
                                <span className="block">{size.name}</span>
                                <span className="block text-xs font-normal opacity-60">
                                    {size.width}x{size.height} {size.unit}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default FilterPanel;
