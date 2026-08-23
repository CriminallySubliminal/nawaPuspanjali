import { getCoverImage } from '../../data/covers';
// w=800 rather than a size picked for this tile: each distinct query string
// needs its own ambient declaration in vite-imagetools.d.ts, and 800 is
// already declared and comfortably covers the tile at 2x.
import warehouseImg from '../../assets/images/photos/warehouse-3.webp?w=800&format=webp';

/**
 * Hero visual: a six-tile bento of real product photography.
 *
 * Tile shape is matched to source shape so object-cover has almost nothing
 * to crop: the 3/2 frame makes the four upright tiles ~0.72, against covers
 * whose native ratios run 0.69-0.75. The wide tiles take the two landscape
 * or square sources - the warehouse shot is natively 3:2, and the studio
 * shot's product sits centred with white margin, so its crop eats margin
 * rather than product.
 *
 * The frame's aspect ratio is what fixes the row heights. Without it the
 * wide tiles have no height of their own and collapse to their image's
 * intrinsic ratio, which breaks the mosaic into uneven rows.
 *
 * Every image here is the company's own: the drawing-book photo that used
 * to fill the first wide tile was stock, so it is deliberately not used.
 * It still ships as the catalogue cover for the three Drawing Copy products
 * (the build requires a cover per product) but it does not belong on the
 * hero.
 */

interface BentoItem {
    /** Catalogue cover, resolved through covers.ts. */
    slug?: string;
    /** Pre-imported image, for photos that live outside src/assets/covers. */
    src?: string;
    alt: string;
    /** Spans two columns - takes a landscape or square source. */
    wide?: boolean;
}

// Order matters: this is what places tiles into the bento's two rows.
const NOTEBOOKS: BentoItem[] = [
    { src: warehouseImg, alt: 'Bundled notebooks stacked in the Nawa Puspanjali warehouse', wide: true },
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
            aria-label="A bento grid of Nawa Puspanjali notebooks"
        >
            {NOTEBOOKS.map((item) => {
                const cover = item.slug ? getCoverImage(item.slug) : null;
                return (
                    <div
                        key={item.slug ?? item.src}
                        className={`overflow-hidden rounded-[4px] shadow-md ${item.wide ? 'col-span-2' : ''}`}
                        aria-hidden="true"
                    >
                        {cover ? (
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
                        ) : (
                            <img src={item.src} alt="" className="h-full w-full object-cover" />
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default HeroNotebookBento;
