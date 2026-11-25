// Checks WCAG contrast of semantic colors in every theme (tokens/theme.json).
//
//   fill / on-fill pairs                                   ≥ 7:1
//   on-surface-variant on surface / container(-low) / overlay   ≥ 4.5:1
//   primary-fill, link-visited on surface / container-low     ≥ 4.5:1
//   outline on surface / container(-low) / overlay              ≥ 3:1
//
// Exits 1 when any check fails.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (p) => JSON.parse(readFileSync(join(root, 'tokens', p), 'utf8'));

const PAIR_MIN = 7;
const SURFACES = ['surface', 'surface-container-low', 'surface-container', 'surface-overlay'];
/** Single colors checked against surface fills: [label, token path, backgrounds, min]. */
const SINGLES = [
  ['on-surface-variant', ['on-surface-variant'], SURFACES, 4.5],
  ['primary-fill (link)', ['primary', 'fill'], ['surface', 'surface-container-low'], 4.5],
  ['link-visited', ['link-visited'], ['surface', 'surface-container-low'], 4.5],
  ['outline', ['outline'], SURFACES, 3],
];

const primitive = readJson('primitive/color.json').color;
const themes = Object.keys(readJson('theme.json').theme);
const semantic = readJson('semantic/color.json').color;

const hexOf = (refValue) => {
  const m = typeof refValue === 'string' && refValue.match(/^\{color\.(.+)\}$/);
  if (!m) throw new Error(`Not a color reference: ${JSON.stringify(refValue)}`);
  const node = m[1].split('.').reduce((o, k) => o?.[k], primitive);
  if (!node?.$value) throw new Error(`Unknown reference ${refValue}`);
  return node.$value;
};
const valueIn = (token, theme) => {
  const v = token.$value;
  if (!v || typeof v !== 'object' || !(theme in v)) throw new Error(`Missing "${theme}" value: ${JSON.stringify(v)}`);
  return hexOf(v[theme]);
};

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

let failures = 0;
const report = (theme, label, a, b, min) => {
  const ratio = contrast(a, b);
  const ok = ratio >= min;
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${theme.padEnd(6)} ${label.padEnd(44)} ${a} / ${b}  ${ratio.toFixed(2)}:1 (min ${min})`);
};

for (const theme of themes) {
  for (const [role, token] of Object.entries(semantic)) {
    if (token.fill && token['on-fill']) {
      report(theme, role, valueIn(token.fill, theme), valueIn(token['on-fill'], theme), PAIR_MIN);
    }
  }
  for (const [label, path, backgrounds, min] of SINGLES) {
    const token = path.reduce((o, k) => o?.[k], semantic);
    if (!token) throw new Error(`Unknown semantic color ${path.join('.')}`);
    for (const bg of backgrounds) {
      report(theme, `${label} / ${bg}`, valueIn(token, theme), valueIn(semantic[bg].fill, theme), min);
    }
  }
}

if (failures) {
  console.error(`\ncheck:contrast: ${failures} failure(s)`);
  process.exit(1);
}
console.log('\ncheck:contrast: all passed');
