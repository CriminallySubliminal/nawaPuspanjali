import { useState } from 'react';
import { NEPAL_VIEWBOX, nepalDistricts, nepalHubPoints } from '../../data/nepal-map.generated';

/**
 * Distribution reach across Nepal's 77 districts.
 *
 * What the shading means, precisely: every district is tinted because the
 * company distributes nationwide, and the districts containing one of its
 * named distribution hubs are tinted a step darker. That is the whole
 * encoding — there is no volume, revenue, or retailer data behind it, so the
 * map never implies one place is "bigger" than another. The visual heat comes
 * from where the real hubs genuinely cluster.
 */

// Sequential, one hue (crimson), light -> dark. Two steps plus the point layer.
const FILL_SERVED = '#f4e8ea';
const FILL_HUB = '#dfb2ba';
const HAIRLINE = '#fdfffc';

const hubDistrictCount = nepalDistricts.filter((d) => d.hubs.length > 0).length;

// "Chitwan" is a district entry whose main city (Bharatpur) is also on the list;
// drawing both would stack two dots on one spot, so only settlements get a dot.
const hubDots = nepalHubPoints.filter((h) => h.tier !== 'district');

export function NepalReachMap() {
    const [active, setActive] = useState<string | null>(null);
    const activeDistrict = nepalDistricts.find((d) => d.name === active) ?? null;

    return (
        <figure className="m-0">
            {/* Full-bleed below sm. Nepal's 1.74:1 shape makes the map short, so
                on a phone it needs the whole viewport to stay legible. -mx-12
                (48px) exactly cancels the two paddings above it at this
                breakpoint: Layout's main px-8 (32px) + the section's px-4 (16px).
                If either of those changes, this number has to change with it. */}
            <div className="relative -mx-12 w-auto overflow-hidden border-none bg-paper p-0 sm:mx-auto sm:w-full sm:max-w-3xl sm:rounded-[4px] sm:p-6">
                <svg
                    viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`}
                    className="block h-auto w-full"
                    role="img"
                    aria-labelledby="reach-map-title reach-map-desc"
                >
                    <title id="reach-map-title">Distribution reach across Nepal</title>
                    <desc id="reach-map-desc">
                        A map of Nepal&apos;s 77 districts. All are shaded to show nationwide
                        distribution, with the {hubDistrictCount} districts containing a named
                        distribution hub shaded darker.
                    </desc>

                    <g>
                        {nepalDistricts.map((district) => {
                            const isHub = district.hubs.length > 0;
                            const isActive = active === district.name;
                            return (
                                <path
                                    key={district.name}
                                    d={district.path}
                                    fill={isHub ? FILL_HUB : FILL_SERVED}
                                    stroke={isActive ? '#14181d' : HAIRLINE}
                                    strokeWidth={isActive ? 1.6 : 0.8}
                                    onMouseEnter={() => setActive(district.name)}
                                    onFocus={() => setActive(district.name)}
                                    // Touch has no hover, so tapping has to work too.
                                    onClick={() => setActive(district.name)}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={`${district.name} district${isHub ? `, hub: ${district.hubs.join(', ')}` : ''}`}
                                    className="cursor-default outline-none focus-visible:stroke-ink"
                                />
                            );
                        })}
                    </g>

                    <g aria-hidden="true">
                        {hubDots.map((hub) => (
                            <circle
                                key={hub.name}
                                cx={hub.x}
                                cy={hub.y}
                                r={5.5}
                                fill="#b3122b"
                                stroke={HAIRLINE}
                                strokeWidth={2}
                            />
                        ))}
                    </g>
                </svg>
            </div>

            <figcaption className="mx-auto mt-5 w-full max-w-3xl">
                {/* Legend — identity is never colour alone; each swatch is labelled. */}
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
                    <span className="flex items-center gap-2 text-graphite">
                        <span
                            className="h-3 w-3 rounded-[2px] border border-border"
                            style={{ backgroundColor: FILL_SERVED }}
                        />
                        Districts served
                    </span>
                    <span className="flex items-center gap-2 text-graphite">
                        <span
                            className="h-3 w-3 rounded-[2px] border border-border"
                            style={{ backgroundColor: FILL_HUB }}
                        />
                        District with a distribution hub
                    </span>
                    <span className="flex items-center gap-2 text-graphite">
                        <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                        Distribution hub
                    </span>
                </div>

                {/* Readout instead of a floating tooltip: no collisions, and it
                    reads the same for pointer and keyboard users. */}
                <p
                    className="mt-4 min-h-[1.5rem] text-center text-sm text-graphite"
                    aria-live="polite"
                >
                    {activeDistrict ? (
                        <>
                            <span className="font-semibold text-ink">{activeDistrict.name}</span>
                            {activeDistrict.hubs.length > 0 ? (
                                <> - hub in {activeDistrict.hubs.join(', ')}</>
                            ) : (
                                <> - served from our nationwide network</>
                            )}
                        </>
                    ) : (
                        <>Select a district to see its coverage.</>
                    )}
                </p>
            </figcaption>

            {/* Text equivalent of the map. */}
            <ul className="sr-only">
                {nepalDistricts.map((d) => (
                    <li key={d.name}>
                        {d.name}: {d.hubs.length > 0 ? `distribution hub (${d.hubs.join(', ')})` : 'served'}
                    </li>
                ))}
            </ul>
        </figure>
    );
}

export default NepalReachMap;
