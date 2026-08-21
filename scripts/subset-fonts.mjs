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

// Ananda Lipi is a legacy non-Unicode Nepali font — literal ASCII/Devanagari
// codepoints below are exactly what's typed in the 3 places that use
// font-ananda (Layout.tsx footer x2, Landing.tsx x1). Subsetting by these
// exact strings is correct regardless of what they visually render as.
const ANANDA_TEXT =
  "gj k'ikf~hnL" +
  "कपी तथा स्टेशनरी उद्योग प्रा=लि=" +
  "u'0f:t/Lo pTkfbg dof{lbt Jofkf/, gj k'ikf~hnL slk pBf]usf] cfwf/";

// Tourmaline-Bold renders exactly one literal string anywhere (Header.tsx).
const TOURMALINE_TEXT = 'Nawa Puspanjali';

const jobs = [
  { src: join(FONTS_DIR, 'Moderustic', 'Moderustic-VariableFont_wght.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Regular.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-SemiBold.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Bold.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Crimson_Text', 'CrimsonText-Italic.ttf'), text: BROAD_LATIN },
  { src: join(FONTS_DIR, 'Ananda', 'Ananda Lipi Bold Bt.ttf'), text: ANANDA_TEXT },
  { src: join(FONTS_DIR, 'Tourmaline', 'Tourmaline-Bold.ttf'), text: TOURMALINE_TEXT },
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
