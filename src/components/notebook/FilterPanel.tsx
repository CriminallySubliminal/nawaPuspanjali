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
        'rounded-[4px] border px-3 py-1.5 text-left text-sm font-semibold transition-colors',
        selected ? 'border-ink bg-ink text-paper' : 'border-border bg-paper text-ink hover:border-ink'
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
                    <div className="flex flex-wrap gap-2">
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
                    <div className="flex flex-wrap gap-2">
                        {availableSizes.map((size) => (
                            <button
                                key={size.slug}
                                type="button"
                                onClick={() => onSelectSize(size.slug)}
                                className={filterOptionClass(selectedSizeSlug === size.slug)}
                            >
                                {size.name}
                                <span className="ml-1 font-normal opacity-60">
                                    ({size.width}x{size.height} {size.unit})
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
