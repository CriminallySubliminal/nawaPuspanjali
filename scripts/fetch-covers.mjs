import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLOUD_NAME = 'dr6ro6vtv'; // public delivery segment, not a secret
const EXPORT_PATH = join(__dirname, '..', '..', 'db-export.clean.json');
const OUT_DIR = join(__dirname, '..', 'src', 'assets', 'covers');

if (!existsSync(EXPORT_PATH)) {
  console.error(`Missing export file at ${EXPORT_PATH}. This script expects db-export.clean.json one level above the repo root.`);
  process.exit(1);
}

const data = JSON.parse(readFileSync(EXPORT_PATH, 'utf8'));
mkdirSync(OUT_DIR, { recursive: true });

async function run() {
  const queue = data.notebooks.slice();
  let ok = 0, fail = 0;
  const failures = [];

  async function worker() {
    while (queue.length) {
      const n = queue.shift();
      const url = `https://res.cloudinary.com/${CLOUD_NAME}/${n.image}`;
      const ext = n.image.split('.').pop();
      const dest = join(OUT_DIR, `${n.slug}.${ext}`);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        writeFileSync(dest, buf);
        ok++;
      } catch (e) {
        failures.push({ id: n.id, slug: n.slug, error: String(e) });
        fail++;
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`Fetched ${ok} covers, ${fail} failures.`);
  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2));
    process.exit(1);
  }
}

run();
