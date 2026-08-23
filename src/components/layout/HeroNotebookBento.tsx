import { getCoverImage } from '../../data/covers';

/**
 * Hero visual: a six-tile bento of real product photography.
 *
 * Tile shape is matched to source shape so object-cover has almost nothing
 * to crop: the 3/2 frame makes the four upright tiles ~0.72, against covers
 * whose native ratios run 0.69-0.75. The two wide tiles hold the square
 * studio shots, whose product sits centred with white margin - so the
 * landscape crop eats margin rather than product.
 *
 * The frame's aspect ratio is what fixes the row heights. Without it the
 * wide tiles have no height of their own and collapse to their image's
 * intrinsic ratio, which breaks the mosaic into uneven rows.
 *
 * No border or fill on the tiles: the photos read as resting straight on the
 * page, lifted only by a soft shadow.
 */

interface BentoItem {
    slug: string;
    alt: string;
    /** Spans two columns - takes a square studio shot rather than a cover. */
    wide?: boolean;
}

// Order matters: this is what places tiles into the bento's two rows.
const NOTEBOOKS: BentoItem[] = [
    { slug: '500-no-drawing-flat-copy-pathsala', alt: 'Pathsala A3 colour drawing book', wide: true },
    { slug: 'pathsala-a4-spiral-notebook-100-sheet-pathsala', alt: 'Pathsala A4 spiral notebook, deep blue cover' },
    { slug: '1200-no-pathsala-copy-pathsala', alt: 'Pathsala notebook, blush cover' },
    { slug: '800-no-bullet-plus-copy-bullet-plus', alt: 'Bullet+ notebook, purple cover' },
    { slug: 'puspanjali-spiral-pad-p5-plus-50-sheet-puspanjali', alt: 'Puspanjali P5+ spiral notepad, pink cover' },
    { slug: 'pathsala-book-size-b5-spiral-notebook-50-sheet-pathsala', alt: 'A stack of Pathsala B5 spiral notebooks', wide: true },
];

export function HeroNotebookBento() {
    return (
        <div
            className="mx-auto grid aspect-[3/2] w-full grid-cols-4 grid-rows-2 gap-3"
            role="img"
            aria-label="A bento grid of six Nawa Puspanjali notebooks"
        >
            {NOTEBOOKS.map((item) => {
                const cover = getCoverImage(item.slug);
                return (
                    <div
                        key={item.slug}
                        className={`overflow-hidden rounded-[4px] shadow-md ${item.wide ? 'col-span-2' : ''}`}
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
