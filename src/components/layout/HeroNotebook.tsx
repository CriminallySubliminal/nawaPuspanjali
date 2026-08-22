/**
 * Hero illustration: a spiral copybook, drawn rather than photographed.
 *
 * The facility photos it replaced all appear further down the page, so
 * repeating them here said nothing new. This instead opens with the product
 * itself, in the same vocabulary the features section uses further down —
 * real ruling, the crimson margin rule where a copybook puts it — plus the
 * dimension line a manufacturer would draw on a spec sheet.
 *
 * Pure geometry: no raster, no gradients, no animation. Scales to any size and
 * costs nothing to load.
 */

const RULE_COUNT = 8;
const RULE_TOP = 74;
const RULE_STEP = 22;

/** Spiral coil positions down the spine. */
const COILS = Array.from({ length: 9 }, (_, i) => 46 + i * 26);

export function HeroNotebook() {
    return (
        <svg
            viewBox="0 0 400 300"
            className="h-auto w-full"
            role="img"
            aria-label="A spiral-bound ruled copybook"
        >
            {/* Sheets stacked behind, so it reads as notebooks rather than one page */}
            <rect x="127" y="42" width="170" height="240" rx="2" fill="#f7f7f5" stroke="#e2e2e2" />
            <rect x="121" y="36" width="170" height="240" rx="2" fill="#f7f7f5" stroke="#e2e2e2" />

            {/* The open page */}
            <rect x="115" y="30" width="170" height="240" rx="2" fill="#fdfffc" stroke="#14181d" strokeWidth="1.5" />

            {/* Ruling */}
            <g stroke="#e2e2e2" strokeWidth="1">
                {Array.from({ length: RULE_COUNT }, (_, i) => (
                    <line
                        key={i}
                        x1="141"
                        x2="268"
                        y1={RULE_TOP + i * RULE_STEP}
                        y2={RULE_TOP + i * RULE_STEP}
                    />
                ))}
            </g>

            {/* Margin rule */}
            <line x1="141" y1="30" x2="141" y2="270" stroke="#b3122b" strokeWidth="1" opacity="0.55" />

            {/* Spiral binding, straddling the spine */}
            <g stroke="#4a5560" strokeWidth="2.5" strokeLinecap="round">
                {COILS.map((y) => (
                    <line key={y} x1="104" y1={y + 5} x2="128" y2={y - 3} />
                ))}
            </g>

            {/* Height dimension, the way it'd appear on a spec drawing */}
            <g stroke="#4a5560" strokeWidth="1" opacity="0.75">
                <line x1="309" y1="30" x2="309" y2="270" />
                <line x1="304" y1="30" x2="314" y2="30" />
                <line x1="304" y1="270" x2="314" y2="270" />
            </g>
            <text
                x="319"
                y="154"
                className="fill-graphite"
                fontSize="11"
                letterSpacing="1.5"
            >
                A4
            </text>
        </svg>
    );
}

export default HeroNotebook;
