import { themeModes, themeTokens, tokens, type Mode, type ThemeName } from '@nf/tokens';
import { effectColorRoles, type ContrastLayer, type EffectDefinition, type ParamSchema, type ParamValues } from '@nf/effects';

type Leaf = string | Record<string, string>;
type Tree = Record<string, Leaf | Record<string, Leaf>>;

/** Hex value of a semantic color variable (--nf-color-*) in a theme and mode. */
export function colorValue(cssVar: string, theme: ThemeName, mode: Mode): string {
  const name = cssVar.replace(/^--nf-color-/, '');
  const base = tokens.color as unknown as Tree;
  const over = ((themeTokens[theme] as { color?: Tree }).color ?? {}) as Tree;
  let path: [string, string?];
  if (Object.hasOwn(base, name)) path = [name];
  else if (name.endsWith('-on-fill')) path = [name.slice(0, -8), 'on-fill'];
  else path = [name.replace(/-fill$/, ''), 'fill'];
  const pick = (tree: Tree): Leaf | undefined => {
    if (!Object.hasOwn(tree, path[0])) return undefined;
    const node = tree[path[0]];
    if (!path[1]) return node as Leaf;
    return typeof node === 'object' && Object.hasOwn(node, path[1]) ? (node as Record<string, Leaf>)[path[1]] : undefined;
  };
  const leaf = pick(over) ?? pick(base);
  if (leaf === undefined) return '#000000';
  return typeof leaf === 'string' ? leaf : Object.hasOwn(leaf, mode) ? leaf[mode] : '#000000';
}

const rgb = (hex: string) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? [...h].map((c) => c + c).join('') : h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const hex = (c: number[]) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const lum = (c: number[]) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG contrast ratio. */
export function contrast(a: string, b: string): number {
  const [x, y] = [lum(rgb(a)), lum(rgb(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
/** `fg` at `alpha` over `bg`. */
export function over(bg: string, fg: string, alpha: number): string {
  const [b, f] = [rgb(bg), rgb(fg)];
  return hex(b.map((v, i) => v + (f[i] - v) * alpha));
}

/** Hero dims named effects to this under the text column. */
export const TEXT_COLUMN_DIM = 0.15;

export interface ContrastResult {
  /** Without the effect. */
  base: number;
  /** Effect at its strongest, under the text column (TEXT_COLUMN_DIM, 15%). */
  column: number;
  /** Effect at its strongest, at full strength. */
  full: number;
  /** How far the effect stands out from the background (no AA target). */
  visibility: number;
}

/** Contrast of `text` on `surface` with the effect's strongest layers on top. */
export function effectTextContrast(
  layers: readonly ContrastLayer[],
  text: string,
  surface: string,
  theme: ThemeName,
  mode: Mode,
): ContrastResult {
  const t = colorValue(text, theme, mode);
  const bg = colorValue(surface, theme, mode);
  const under = (dim: number) => layers.reduce((acc, l) => over(acc, colorValue(effectColorRoles[l.role], theme, mode), Math.min(1, l.alpha * dim)), bg);
  return { base: contrast(t, bg), column: contrast(t, under(TEXT_COLUMN_DIM)), full: contrast(t, under(1)), visibility: contrast(bg, under(1)) };
}

/** Mode a theme is shown in (ocean: dark only). */
export const modesOf = (theme: ThemeName): readonly Mode[] => themeModes[theme];

/** Layers of an effect with its values (defaults when omitted). */
export function layersOf(def: EffectDefinition<ParamSchema>, values: Partial<ParamValues<ParamSchema>>, mode: Mode) {
  const full = { ...Object.fromEntries(Object.entries(def.params).map(([k, p]) => [k, p.default])), ...values } as ParamValues<ParamSchema>;
  return def.contrast(full, mode);
}

export const fmt = (r: number) => `${r.toFixed(2)}:1`;
