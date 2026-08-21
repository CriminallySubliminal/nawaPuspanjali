import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Product } from '../../data/catalog';
import { getCoverImage } from '../../data/covers';
import { Card } from '../ui/Card';

interface NotebookCardProps {
    notebook: Product;
    index?: number;
    variant?: 'default' | 'compact';
}

/**
 * Premium notebook card showing preview of variants.
 * Displays first variant's front cover by default.
 */
export function NotebookCard({ notebook, index = 0, variant = 'default' }: NotebookCardProps) {
    const isCompact = variant === 'compact';
    const cover = getCoverImage(notebook.slug);

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group h-full ${isCompact ? 'w-24 xs:w-28 sm:w-32' : ''}`}
        >
            <Link to={`/notebooks/${notebook.slug}`} className="block h-full">
                <Card className={`flex h-full flex-col overflow-hidden p-0 ${isCompact ? 'p-1' : ''}`}>
                {/* Cover image container */}
                <div className={`relative overflow-hidden bg-warm-gray/30 rounded-md ${isCompact ? 'aspect-[3/4]' : 'aspect-[4/5]'}`}>
                    <picture>
                        {Object.entries(cover.sources).map(([format, srcset]) => (
                            <source key={format} srcSet={srcset} type={format} />
                        ))}
                        <img
                            src={cover.img.src}
                            width={cover.img.w}
                            height={cover.img.h}
                            alt={notebook.name}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </picture>
                </div>

                {/* Info */}
                <div className={`${isCompact ? 'p-1.5' : 'p-4'} flex flex-col flex-grow`}>
                    <div className={`${isCompact ? 'mb-1' : 'mb-3'} flex-grow`}>
                        <h4 className={`${isCompact ? 'text-[10px] leading-tight' : 'text-base mb-3'} font-bold text-charcoal line-clamp-2 group-hover:text-brand-deep transition-colors`}>
                            {notebook.name}
                        </h4>

                        {!isCompact && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {notebook.sizes.slice(0, 4).map(sizeSlug => (
                                    <span key={sizeSlug} className="text-[9px] text-md tracking-tight font-semibold bg-ivory px-2 py-1 rounded-md text-graphite border border-warm-gray-dark/30 shadow-sm">
                                        {sizeSlug}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {!isCompact && (
                        <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs font-bold text-ink">
                            <span>View Details</span>
                            <div className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-ink text-paper transition-colors duration-200">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>
                </Card>
            </Link>
        </motion.article>
    );
}

export default NotebookCard;
