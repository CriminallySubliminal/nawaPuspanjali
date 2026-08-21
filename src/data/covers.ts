export interface PictureMetadata {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

const modules = import.meta.glob('../assets/covers/*.{png,jpg}', {
  eager: true,
  import: 'default',
  query: { w: '400;800;1200', format: 'avif;webp;jpg', as: 'picture' },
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
