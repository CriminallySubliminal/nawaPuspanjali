import { getCoverImage } from '../../data/covers';

/**
 * Hero visual: a fanned trio of real notebook covers, replacing the earlier
 * SVG placeholder. Most of the catalog's cover photography is loud (cartoon
 * art, motivational posters) and clashes with the site's minimal palette, so
 * these three were picked specifically for being calm: solid colour, subtle
 * pattern, no shouting graphics. Cropped to the top of each cover (logo and
 * texture) rather than the busier lower half.
 */

interface FanItem {
    slug: string;
    alt: string;
    rotate: number;
    left: string;
    z: number;
}

const NOTEBOOKS: FanItem[] = [
    { slug: '1200-no-pathsala-copy-pathsala', alt: 'Pathsala notebook, blush cover', rotate: -8, left: '0%', z: 1 },
    { slug: 'pathsala-a4-spiral-notebook-100-sheet-pathsala', alt: 'Pathsala A4 spiral notebook, deep blue cover', rotate: 0, left: '23%', z: 3 },
    { slug: 'puspanjali-spiral-pad-p5-plus-50-sheet-puspanjali', alt: 'Puspanjali spiral notepad, pink cover', rotate: 8, left: '46%', z: 2 },
];

export function HeroNotebookFan() {
    return (
        <div
            className="relative mx-auto aspect-[4/5] w-full max-w-sm"
            role="img"
            aria-label="A fanned arrangement of three Nawa Puspanjali notebook covers"
        >
            {NOTEBOOKS.map((item) => {
                const cover = getCoverImage(item.slug);
                return (
                    <div
                        key={item.slug}
                        className="absolute top-[5%] h-[90%] w-[54%] overflow-hidden rounded-[4px] border border-border bg-paper shadow-heavy"
                        style={{ left: item.left, transform: `rotate(${item.rotate}deg)`, zIndex: item.z }}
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
                                className="h-full w-full object-cover object-top"
                            />
                        </picture>
                    </div>
                );
            })}
        </div>
    );
}

export default HeroNotebookFan;
