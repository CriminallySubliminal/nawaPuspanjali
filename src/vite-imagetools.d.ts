// vite-imagetools processes asset imports with a query string (e.g.
// `import x from './photo.png?w=800&format=webp'`) into a plain URL string
// at build time. `vite/client`'s built-in asset types only cover bare
// extensions with no query string. TypeScript ambient module wildcards only
// support a single `*` (mirroring the standard `declare module '*.css'`
// shape), so each distinct query string used in this codebase needs its own
// declaration rather than one pattern covering all of them.
declare module '*?w=300&format=webp' {
  const src: string;
  export default src;
}
declare module '*?w=400&format=webp' {
  const src: string;
  export default src;
}
declare module '*?w=800&format=webp' {
  const src: string;
  export default src;
}
declare module '*?w=1000&format=webp' {
  const src: string;
  export default src;
}
declare module '*?w=1600&format=webp' {
  const src: string;
  export default src;
}
