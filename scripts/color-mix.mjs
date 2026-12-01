// CSS color evaluation for token values (check:contrast): {references}, hex, transparent, color-mix(in oklab or srgb, …). RGBA 0–1, sRGB.
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLin = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.sign(c) * Math.abs(c) ** (1 / 2.4) - 0.055);
const toOklab = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const fromOklab = ([L, a, b]) => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((c) => Math.min(1, Math.max(0, fromLin(c))));
};
const splitArgs = (s) => {
  const out = [];
  let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; continue; }
    if (ch === '(' || ch === '{') depth++;
    if (ch === ')' || ch === '}') depth--;
    cur += ch;
  }
  out.push(cur.trim());
  return out;
};
/** value → [r, g, b, a]; ref(name) resolves a {reference} (without braces) to a value. */
export function evalColor(v, ref) {
  v = v.trim();
  if (v === 'transparent') return [0, 0, 0, 0];
  if (/^#[0-9a-f]{6}$/i.test(v)) return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16) / 255).concat(1);
  const r = v.match(/^\{([^{}]+)\}$/);
  if (r) return evalColor(ref(r[1]), ref);
  const m = v.match(/^color-mix\(\s*in\s+(oklab|srgb)\s*,([\s\S]*)\)$/);
  if (!m) throw new Error(`Cannot evaluate color ${v}`);
  const [space, rest] = [m[1], m[2]];
  const [a, b] = splitArgs(rest).map((arg) => {
    const pm = arg.match(/^([\s\S]*?)\s+([\d.]+)%$/);
    return pm ? { c: evalColor(pm[1], ref), p: Number(pm[2]) } : { c: evalColor(arg, ref), p: null };
  });
  let [p1, p2] = [a.p, b.p];
  if (p1 == null && p2 == null) [p1, p2] = [50, 50];
  else if (p1 == null) p1 = 100 - p2;
  else if (p2 == null) p2 = 100 - p1;
  const sum = p1 + p2;
  const [w1, w2] = [p1 / sum, p2 / sum];
  const conv = space === 'oklab' ? toOklab : (x) => x;
  const back = space === 'oklab' ? fromOklab : (x) => x;
  const alpha = a.c[3] * w1 + b.c[3] * w2;
  const pre = (c, w) => conv(c.slice(0, 3)).map((x) => x * c[3] * w);
  const mixed = pre(a.c, w1).map((x, i) => x + pre(b.c, w2)[i]);
  const rgb = alpha ? back(mixed.map((x) => x / alpha)) : [0, 0, 0];
  return [...rgb, alpha * Math.min(1, sum / 100)];
}
/** Composite a (possibly translucent) color over an opaque one, in sRGB (as browsers paint). */
export const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
export const toHex = (c) => '#' + c.slice(0, 3).map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
