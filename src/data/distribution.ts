/**
 * Distribution hubs, for the "Distributing Nationwide" map on the Landing page.
 *
 * The names are the company's own list, recovered verbatim from the district
 * marquee that the visual redesign replaced (commit 8758738^). Nothing here is
 * invented.
 *
 * The coordinates are NOT from the company — they're standard published
 * locations for each settlement, rounded to 4dp, added so the names can be
 * plotted. They're accurate enough to place a dot in the right part of the
 * country, but they haven't been surveyed against an authoritative source.
 * Correct any that look off; nothing else depends on their precision.
 *
 * Deliberately NOT included: any per-hub volume, revenue, or retailer count.
 * The map encodes presence only — where hubs are, and therefore where they
 * cluster. It does not claim one hub is bigger than another, because we have
 * no data that would support that.
 *
 * Note: "Chitwan" is a district while "Bharatpur" is that district's main city,
 * so those two entries land almost on top of each other. Both are kept because
 * both are on the company's original list; `hubs` dedupes visually via
 * `tier: 'district'` if you ever want to treat them differently.
 */

export interface DistributionHub {
    /** Name exactly as it appeared on the company's original list. */
    name: string;
    lat: number;
    lon: number;
    /** 'district' marks an area rather than a settlement. */
    tier?: 'district';
}

export const distributionHubs: DistributionHub[] = [
    { name: 'Kathmandu', lat: 27.7172, lon: 85.324 },
    { name: 'Chitwan', lat: 27.5291, lon: 84.3542, tier: 'district' },
    { name: 'Pokhara', lat: 28.2096, lon: 83.9856 },
    { name: 'Butwal', lat: 27.7, lon: 83.4486 },
    { name: 'Biratnagar', lat: 26.4525, lon: 87.2718 },
    { name: 'Birgunj', lat: 27.0104, lon: 84.877 },
    { name: 'Dharan', lat: 26.8065, lon: 87.2846 },
    { name: 'Bharatpur', lat: 27.6833, lon: 84.4333 },
    { name: 'Hetauda', lat: 27.4287, lon: 85.0325 },
    { name: 'Janakpur', lat: 26.7288, lon: 85.9266 },
    { name: 'Nepalgunj', lat: 28.05, lon: 81.6167 },
    { name: 'Dhangadhi', lat: 28.705, lon: 80.5898 },
    { name: 'Itahari', lat: 26.6646, lon: 87.2718 },
    { name: 'Bhaktapur', lat: 27.671, lon: 85.4298 },
    { name: 'Lalitpur', lat: 27.6588, lon: 85.3247 },
    { name: 'Kirtipur', lat: 27.6667, lon: 85.2833 },
    { name: 'Damak', lat: 26.66, lon: 87.7 },
    { name: 'Tulsipur', lat: 28.13, lon: 82.297 },
    { name: 'Ghorahi', lat: 28.0333, lon: 82.4833 },
    { name: 'Birendranagar', lat: 28.6, lon: 81.6333 },
    { name: 'Mahendranagar', lat: 28.9634, lon: 80.18 },
    { name: 'Lahan', lat: 26.72, lon: 86.48 },
    { name: 'Rajbiraj', lat: 26.54, lon: 86.75 },
    { name: 'Gaur', lat: 26.7667, lon: 85.2833 },
    { name: 'Tansen', lat: 27.8667, lon: 83.55 },
    { name: 'Baglung', lat: 28.2667, lon: 83.6 },
    { name: 'Beni', lat: 28.35, lon: 83.5667 },
    { name: 'Damauli', lat: 27.9833, lon: 84.2833 },
    { name: 'Gorkha', lat: 28.0, lon: 84.6333 },
    { name: 'Syangja', lat: 28.0833, lon: 83.8667 },
];

/**
 * Geographic extent the map SVG's viewBox covers. These four numbers are the
 * ONLY calibration between the outline artwork and the plotted hubs — set them
 * to the bounds the supplied Nepal SVG was generated at and every dot lands in
 * the right place.
 *
 * Defaults are Nepal's full bounding box.
 */
export const mapBounds = {
    minLon: 80.0586,
    maxLon: 88.2015,
    minLat: 26.3479,
    maxLat: 30.4469,
};

/** Projects a hub to viewBox units. Equirectangular — fine at one country's scale. */
export function projectHub(
    hub: Pick<DistributionHub, 'lat' | 'lon'>,
    viewBox: { width: number; height: number }
): { x: number; y: number } {
    const { minLon, maxLon, minLat, maxLat } = mapBounds;
    return {
        x: ((hub.lon - minLon) / (maxLon - minLon)) * viewBox.width,
        y: ((maxLat - hub.lat) / (maxLat - minLat)) * viewBox.height,
    };
}
