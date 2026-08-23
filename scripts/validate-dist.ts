/**
 * Checks that every /assets/... reference in the prerendered HTML actually
 * exists as a file in dist/. Run after `vite-react-ssg build`.
 *
 * Why this exists: a production deployment was found serving a build where
 * the prerendered HTML referenced hashed image files (e.g.
 * pathsala-a4-spiral-notebook-100-sheet-pathsala-BG7xLWU9.jpeg) that were
 * never actually written to dist/assets/ - a real 404 for site visitors,
 * discovered only via a screenshot of broken images in production. A single
 * `npm run build` run locally was internally consistent, so the mismatch
 * looks like it came from an interrupted/partial build (this project has hit
 * that before - see the w=900 vite-imagetools failure earlier in project
 * history) or a stale build-cache reuse on the deploy host. Either way, this
 * check makes that class of bug fail the build loudly instead of shipping.
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const DIST = join(here, '..', 'dist');

function findHtmlFiles(dir: string): string[] {
    const out: string[] = [];
    for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) {
            out.push(...findHtmlFiles(full));
        } else if (entry.endsWith('.html')) {
            out.push(full);
        }
    }
    return out;
}

// Matches src="/assets/..." / href="/assets/..." and individual URLs inside
// a srcset="/assets/a.avif 400w, /assets/b.avif 800w" list.
const ASSET_REF = /(?:src|href)="(\/assets\/[^"]+)"|srcset="([^"]+)"/g;

function extractAssetPaths(html: string): string[] {
    const paths = new Set<string>();
    let match: RegExpExecArray | null;
    while ((match = ASSET_REF.exec(html))) {
        if (match[1]) {
            paths.add(match[1]);
        } else if (match[2]) {
            for (const entry of match[2].split(',')) {
                const url = entry.trim().split(/\s+/)[0];
                if (url.startsWith('/assets/')) paths.add(url);
            }
        }
    }
    return [...paths];
}

if (!existsSync(DIST)) {
    console.error(`dist/ not found at ${DIST} - run the build first.`);
    process.exit(1);
}

const htmlFiles = findHtmlFiles(DIST);
const missing = new Map<string, string[]>(); // asset path -> html files referencing it

for (const htmlFile of htmlFiles) {
    const html = readFileSync(htmlFile, 'utf8');
    for (const assetPath of extractAssetPaths(html)) {
        const onDisk = join(DIST, assetPath);
        if (!existsSync(onDisk)) {
            const rel = htmlFile.slice(DIST.length + 1);
            if (!missing.has(assetPath)) missing.set(assetPath, []);
            missing.get(assetPath)!.push(rel);
        }
    }
}

if (missing.size > 0) {
    console.error(`dist validation failed: ${missing.size} asset(s) referenced in prerendered HTML are missing from dist/assets/.`);
    for (const [assetPath, files] of missing) {
        console.error(`  - ${assetPath}`);
        console.error(`      referenced by: ${files.slice(0, 3).join(', ')}${files.length > 3 ? ` (+${files.length - 3} more)` : ''}`);
    }
    process.exit(1);
}

console.log(`dist OK: checked ${htmlFiles.length} HTML file(s), every referenced asset exists.`);
