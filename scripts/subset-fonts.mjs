import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = join(__dirname, '..', 'src', 'assets', 'fonts');

// Broad Latin coverage for fonts that render arbitrary body text (product
// names, descriptions, UI copy) — not narrowed to specific literal strings,
// since this content is dynamic and site-wide.
const BROAD_LATIN =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~' +
  '°±×÷€£¥©®™–—‘’“”…' +
  'àáâäåèéêëìíîïòóôöùúûüñçÀÁÂÄÅÈÉÊËÌÍÎÏÒÓÔÖÙÚÛÜÑÇ';

const jobs = [
  { src: join(FONTS_DIR, 'Moderustic', 'Moderustic-VariableFont_wght.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Regular.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-SemiBold.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Bold.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Italic.ttf'), text: BROAD_LATIN },
];

for (const job of jobs) {
  if (!existsSync(job.src)) {
    console.log(`${job.src.split(/[\\/]/).pop()}: already subsetted, skipping`);
    continue;
  }
  const buffer = readFileSync(job.src);
  const subsetBuffer = await subsetFont(buffer, job.text, { targetFormat: 'woff2' });
  const outPath = job.src.replace(/\.ttf$/i, '.woff2');
  writeFileSync(outPath, subsetBuffer);
  unlinkSync(job.src);
  const pct = ((1 - subsetBuffer.length / buffer.length) * 100).toFixed(0);
  console.log(`${job.src.split(/[\\/]/).pop()} -> ${outPath.split(/[\\/]/).pop()}: ${buffer.length}B -> ${subsetBuffer.length}B (-${pct}%)`);
}
