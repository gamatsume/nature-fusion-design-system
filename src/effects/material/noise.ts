/** Seeded random numbers (0–1), the same sequence for the same seed. */
export function seeded(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/**
 * Cloud-like noise as a tileable SVG mask (fractal noise, alpha only): dense patches and clear gaps.
 * `fx` / `fy` = base frequency across / down (a smaller fy = longer bands), `w` × `h` = the tile in px.
 */
export function cloudNoise(fx: number, fy: number, seed: number, w: number, h: number): string {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>` +
    `<filter id='n' x='0' y='0' width='100%' height='100%'>` +
    `<feTurbulence type='fractalNoise' baseFrequency='${fx} ${fy}' numOctaves='3' seed='${seed}' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.6 0 0 0 -0.8'/></filter>` +
    `<rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** The fog tiles of the material effects (built once). */
let tiles: { band: string; near: string; far: string } | undefined;
export function fogTiles() {
  tiles ??= {
    /** Asamoya: a band over text, 640 × 220. */
    band: cloudNoise(0.006, 0.02, 4, 640, 220),
    /** Togasumi near haze / Kiribare veil (image), 900 × 300. */
    near: cloudNoise(0.004, 0.011, 9, 900, 300),
    /** Togasumi far haze, 1400 × 420. */
    far: cloudNoise(0.003, 0.008, 2, 1400, 420),
  };
  return tiles;
}
