/**
 * One icon = one glyph: shapes on the 24 × 24 grid.
 * - stroke only (default): outline.
 * - `fill: 'filled'`: also filled when the icon is `filled` (selected / current).
 * - `fill: 'always'`: always filled (dots). Stroked as well, so its size follows the weight.
 * - `cut: true`: a detail inside a filled shape. Drawn as a line; when filled, cut out of the fill instead.
 * Glyphs never set a stroke width: the frame (Icon.tsx) does.
 */
export type GlyphPart = { d: string; fill?: 'filled' | 'always'; cut?: boolean };

export type Glyph = {
  /** kebab-case name (= file name). */
  name: string;
  /** Meaning (operation or state) — shown on the Icons page. */
  meaning: string;
  /** Other names for search on the Icons page. */
  aliases: string[];
  /** Many lines close together: at 16px, semibold draws as regular (1.5) so the lines do not merge. */
  dense?: boolean;
  /** Keyline the shape is drawn on. */
  keyline: 'circle' | 'square' | 'portrait' | 'landscape';
  parts: GlyphPart[];
};

export const defineGlyph = (glyph: Glyph): Glyph => glyph;

/** Has a filled variant (selected / current). */
export const hasFilled = (glyph: Glyph) => glyph.parts.some((p) => p.fill === 'filled');

/** Circle as path data (dots). */
export const circle = (cx: number, cy: number, r: number) => `M${cx + r} ${cy}a${r} ${r} 0 1 1-${2 * r} 0 ${r} ${r} 0 0 1 ${2 * r} 0Z`;
