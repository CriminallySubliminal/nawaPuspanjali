/**
 * Turns the 1.2MB districts GeoJSON into a small committed TS module.
 *
 * Run: npm run build:map
 *
 * The raw GeoJSON stays in src/assets as the source of truth but is never
 * imported by the app — shipping 1.2MB of coordinates to a browser to draw a
 * ~600px map would be absurd. This projects, simplifies, and rounds it into a
 * set of SVG paths instead.
 *
 * It also decides, once, which districts contain one of the company's real
 * distribution hubs (point-in-polygon against the FULL precision rings, before
 * simplification). That flag is the only thing the map's shading encodes.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { distributionHubs } from '../src/data/distribution';

const here = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(here, '../src/assets/nepal-with-districts-acesmndr.geojson');
const OUT = resolve(here, '../src/data/nepal-map.generated.ts');

/** Target width in viewBox units; height follows from the true aspect ratio. */
const VIEW_WIDTH = 1000;
/**
 * Douglas–Peucker tolerance, in viewBox units.
 *
 * The map renders ~720px wide at most, so 1000 viewBox units ≈ 1440 device px
 * on a 2x display — about 1.44 device px per unit. 0.7 units is therefore ~1
 * device pixel: the finest detail anyone can actually resolve. Going lower just
 * ships coordinates nobody can see.
 */
const TOLERANCE = 0.7;

type Ring = [number, number][];
interface Feature {
    properties: { DISTRICT: string; HQ: string; PROVINCE: number };
    geometry: { type: 'Polygon'; coordinates: Ring[] };
}

const geo = JSON.parse(readFileSync(SRC, 'utf8')) as { features: Feature[] };

// ---- bounds -------------------------------------------------------------
let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
for (const f of geo.features) {
    for (const ring of f.geometry.coordinates) {
        for (const [lon, lat] of ring) {
            if (lon < minLon) minLon = lon;
            if (lon > maxLon) maxLon = lon;
            if (lat < minLat) minLat = lat;
            if (lat > maxLat) maxLat = lat;
        }
    }
}

// Longitude degrees are shorter than latitude degrees away from the equator.
// Without this correction Nepal renders noticeably too tall.
const lonScale = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
const spanX = (maxLon - minLon) * lonScale;
const spanY = maxLat - minLat;
const VIEW_HEIGHT = +((VIEW_WIDTH * spanY) / spanX).toFixed(2);

const project = (lon: number, lat: number): [number, number] => [
    ((lon - minLon) * lonScale / spanX) * VIEW_WIDTH,
    ((maxLat - lat) / spanY) * VIEW_HEIGHT,
];

// ---- geometry helpers ---------------------------------------------------
function perpDistance(p: [number, number], a: [number, number], b: [number, number]): number {
    const [px, py] = p, [ax, ay] = a, [bx, by] = b;
    const dx = bx - ax, dy = by - ay;
    if (dx === 0 && dy === 0) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function simplify(points: [number, number][], tol: number): [number, number][] {
    if (points.length < 3) return points;
    let maxDist = 0, index = 0;
    for (let i = 1; i < points.length - 1; i++) {
        const d = perpDistance(points[i], points[0], points[points.length - 1]);
        if (d > maxDist) { maxDist = d; index = i; }
    }
    if (maxDist <= tol) return [points[0], points[points.length - 1]];
    return [
        ...simplify(points.slice(0, index + 1), tol).slice(0, -1),
        ...simplify(points.slice(index), tol),
    ];
}

/** Ray casting against full-precision lon/lat rings. */
function pointInPolygon(lon: number, lat: number, rings: Ring[]): boolean {
    let inside = false;
    for (const ring of rings) {
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const [xi, yi] = ring[i], [xj, yj] = ring[j];
            if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
                inside = !inside;
            }
        }
    }
    return inside;
}

// ---- build --------------------------------------------------------------
const titleCase = (s: string) =>
    s.toLowerCase().replace(/(^|\s|-)([a-z])/g, (_, p, c) => p + c.toUpperCase());

let rawPoints = 0, keptPoints = 0;
const unmatchedHubs = new Set(distributionHubs.map((h) => h.name));

const districts = geo.features
    .map((f) => {
        const hubs = distributionHubs.filter((h) => {
            const hit = pointInPolygon(h.lon, h.lat, f.geometry.coordinates);
            if (hit) unmatchedHubs.delete(h.name);
            return hit;
        });

        const path = f.geometry.coordinates
            .map((ring) => {
                rawPoints += ring.length;
                const projected = ring.map(([lon, lat]) => project(lon, lat));
                const thinned = simplify(projected, TOLERANCE);
                keptPoints += thinned.length;
                return thinned
                    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
                    .join('') + 'Z';
            })
            .join('');

        return {
            name: titleCase(f.properties.DISTRICT),
            hq: titleCase(f.properties.HQ ?? ''),
            province: f.properties.PROVINCE,
            hubs: hubs.map((h) => h.name),
            path,
        };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

const hubPoints = distributionHubs.map((h) => {
    const [x, y] = project(h.lon, h.lat);
    return { name: h.name, x: +x.toFixed(1), y: +y.toFixed(1), tier: h.tier ?? null };
});

const banner = `// GENERATED by scripts/build-nepal-map.ts — do not edit by hand.
// Source: src/assets/nepal-with-districts-acesmndr.geojson (77 districts).
// Regenerate with: npm run build:map
`;

const out = `${banner}
export interface NepalDistrict {
    name: string;
    /** District headquarters, from the source data. */
    hq: string;
    province: number;
    /** Names of company distribution hubs that fall inside this district. */
    hubs: string[];
    path: string;
}

export interface NepalHubPoint {
    name: string;
    x: number;
    y: number;
    tier: 'district' | null;
}

export const NEPAL_VIEWBOX = { width: ${VIEW_WIDTH}, height: ${VIEW_HEIGHT} } as const;

// One district per line, so regenerating produces a readable diff.
export const nepalDistricts: NepalDistrict[] = [
${districts.map((d) => '    ' + JSON.stringify(d)).join(',\n')}
];

export const nepalHubPoints: NepalHubPoint[] = [
${hubPoints.map((h) => '    ' + JSON.stringify(h)).join(',\n')}
];
`;

writeFileSync(OUT, out, 'utf8');

const withHubs = districts.filter((d) => d.hubs.length > 0).length;
console.log(`Nepal map built:`);
console.log(`  districts        ${districts.length}`);
console.log(`  viewBox          ${VIEW_WIDTH} x ${VIEW_HEIGHT}`);
console.log(`  points           ${rawPoints} -> ${keptPoints} (${((1 - keptPoints / rawPoints) * 100).toFixed(1)}% removed)`);
console.log(`  districts w/ hub ${withHubs}`);
console.log(`  output           ${(Buffer.byteLength(out) / 1024).toFixed(0)} KB`);
if (unmatchedHubs.size) {
    console.log(`  UNPLACED HUBS    ${[...unmatchedHubs].join(', ')}`);
}

// Geometry sanity: the outline is drawn, not eyeballed, so verify placement
// numerically instead of trusting it. Known-position districts should land in
// the expected corner of the viewBox.
const centroid = (path: string) => {
    const nums = path.match(/-?\d+(\.\d+)?/g)!.map(Number);
    let sx = 0, sy = 0, n = 0;
    for (let i = 0; i < nums.length; i += 2) { sx += nums[i]; sy += nums[i + 1]; n++; }
    return { x: sx / n, y: sy / n };
};
const expect: [string, string, (c: { x: number; y: number }) => boolean][] = [
    ['Jhapa', 'far east', (c) => c.x > VIEW_WIDTH * 0.9],
    ['Kanchanpur', 'far west', (c) => c.x < VIEW_WIDTH * 0.08],
    ['Kathmandu', 'centre-east, upper half', (c) => c.x > VIEW_WIDTH * 0.6 && c.x < VIEW_WIDTH * 0.72],
    ['Darchula', 'north-west corner', (c) => c.x < VIEW_WIDTH * 0.12 && c.y < VIEW_HEIGHT * 0.35],
];
console.log('  placement checks');
for (const [name, where, ok] of expect) {
    const d = districts.find((x) => x.name === name);
    if (!d) { console.log(`    ${name.padEnd(12)} MISSING`); continue; }
    const c = centroid(d.path);
    console.log(
        `    ${name.padEnd(12)} x=${c.x.toFixed(0).padStart(4)} y=${c.y.toFixed(0).padStart(3)}  ${ok(c) ? 'OK' : 'UNEXPECTED'} (${where})`
    );
}
