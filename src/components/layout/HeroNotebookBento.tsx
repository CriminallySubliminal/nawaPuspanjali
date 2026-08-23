import { getCoverImage } from '../../data/covers';

/**
 * Hero visual: a small floating cluster of real notebook covers, replacing
 * the earlier SVG placeholder. Most of the catalog's cover photography is
 * loud (cartoon art, motivational posters) and clashes with the site's
 * minimal palette, so these were picked specifically for being calmer:
 * solid colour, subtle pattern or a coherent gradient, no shouting graphics.
 *
 * Each tile's box uses that cover's own aspect ratio, so object-cover shows
 * it uncropped - the ratio match means cover and box are the same shape.
 * No border/background chrome, so the photos read as resting directly on
 * the page rather than sitting in cards; a soft shadow keeps them lifted.
 */

interface BentoItem {
    slug: string;
    alt: string;
    width: number;
}

const NOTEBOOKS: BentoItem[] = [
    { slug: '1200-no-pathsala-copy-pathsala', alt: 'Pathsala notebook, blush cover', width: 80 },
    { slug: 'pathsala-a4-spiral-notebook-100-sheet-pathsala', alt: 'Pathsala A4 spiral notebook, deep blue cover', width: 112 },
    { slug: 'puspanjali-spiral-pad-p5-plus-50-sheet-puspanjali', alt: 'Puspanjali spiral notepad, pink cover', width: 64 },
    { slug: '800-no-bullet-plus-copy-bullet-plus', alt: 'Bullet+ notebook, purple gradient cover', width: 82 },
];

export function HeroNotebookBento() {
    return (
        <div
            className="mx-auto flex w-full max-w-[360px] items-end justify-center gap-2"
            role="img"
            aria-label="A floating cluster of four Nawa Puspanjali notebook covers"
        >
            {NOTEBOOKS.map((item) => {
                const cover = getCoverImage(item.slug);
                return (
                    <div
                        key={item.slug}
                        className="min-w-0 shrink overflow-hidden rounded-[4px] shadow-md"
                        style={{ flexBasis: item.width, aspectRatio: `${cover.img.w} / ${cover.img.h}` }}
                        aria-hidden="true"
                    >
                        <picture>
                            {Object.entries(cover.sources).map(([format, srcset]) => (
                                <source key={format} srcSet={srcset} type={format} />
                            ))}
                            <img
                                src={cover.img.src}
                                width={cover.img.w}
                                height={cover.img.h}
                                alt=""
                                className="h-full w-full object-cover"
                            />
                        </picture>
                    </div>
                );
            })}
        </div>
    );
}

export default HeroNotebookBento;
