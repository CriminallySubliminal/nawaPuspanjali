export interface PictureMetadata {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

// The fallback format MUST be spelled 'jpeg', not 'jpg'.
//
// vite-imagetools names each emitted file `${basename}.${metadata.format}`,
// but it derives metadata.format two different ways: on a cache miss it uses
// this directive verbatim, and on a cache hit it re-reads the format from the
// cached bytes via sharp (which always reports 'jpeg'). Spelled 'jpg', those
// two paths disagree, so the filename extension depends on cache state.
//
// That breaks vite-react-ssg specifically, because it runs the client and SSR
// builds back to back in one process: on a cold cache the client build misses
// (emitting foo.jpg) and populates the cache, then the SSR build hits it and
// bakes foo.jpeg URLs into the prerendered HTML - every cover 404s in
// production. It only surfaced on Vercel deploys built without cache; local
// builds had a warm cache and agreed on .jpeg. Spelling it 'jpeg' makes both
// paths produce the same value, so output is identical either way.
// See scripts/validate-dist.ts, which fails the build if this ever regresses.
const modules = import.meta.glob('../assets/covers/*.{png,jpg}', {
  eager: true,
  import: 'default',
  query: { w: '400;800;1200', format: 'avif;webp;jpeg', as: 'picture' },
}) as Record<string, PictureMetadata>;

const covers: Record<string, PictureMetadata> = {};
for (const [path, picture] of Object.entries(modules)) {
  const slug = path.split('/').pop()!.replace(/\.(png|jpg)$/i, '');
  covers[slug] = picture;
}

export function getCoverImage(slug: string): PictureMetadata {
  const picture = covers[slug];
  if (!picture) throw new Error(`No cover image found for product slug: ${slug}`);
  return picture;
}
