// Checks WCAG contrast of semantic colors in every theme (tokens/themes/*.json) × its modes (tokens/mode.json).
//
//   fill / on-fill pairs                                   ≥ 7:1 (data ≥ 4.5:1)
//   on-surface-variant on surface / container(-low) / overlay   ≥ 4.5:1
//   primary-fill, link-visited on surface / container-low     ≥ 4.5:1
//   outline, focus-ring on surface / container(-low) / overlay  ≥ 3:1
//   data-fill (ActivityGrid's darkest step) on surface / container(-low)  ≥ 3:1
//   ActivityGrid steps (container → data-fill in srgb-linear, 4 steps): luminance monotonic, neighbours ≥ 0.05 apart
//   CSS (src, site/src): text in an outline color (color: var(--nf-color-outline…)) — outline is ≥ 3:1 only, text needs
//   4.5:1. A line marked "decorative" (aria-hidden marks) is allowed.
//   text on table-stripe                                       ≥ 4.5:1
//
// Exits 1 when any check fails.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (p) => JSON.parse(readFileSync(join(root, 'tokens', p), 'utf8'));

const PAIR_MIN = 7;
/** Pairs with a lower minimum: data marks hold short numbers / day labels (AA). */
const PAIR_MIN_BY_ROLE = { data: 4.5 };
const SURFACES = ['surface', 'surface-container-low', 'surface-container', 'surface-overlay'];
/** Single colors used as backgrounds (no fill / on-fill pair). */
const SINGLE_BACKGROUNDS = { 'table-stripe': ['on-surface-variant', 'primary'] };
/** Single colors checked against surface fills: [label, token path, backgrounds, min]. */
const SINGLES = [
  ['on-surface-variant', ['on-surface-variant'], SURFACES, 4.5],
  ['primary-fill (link)', ['primary', 'fill'], ['surface', 'surface-container-low'], 4.5],
  ['link-visited', ['link-visited'], ['surface', 'surface-container-low'], 4.5],
  ['outline', ['outline'], SURFACES, 3],
  ['focus-ring', ['focus-ring'], SURFACES, 3],
  ['data-fill (darkest step)', ['data', 'fill'], ['surface', 'surface-container-low', 'surface-container'], 3],
];

const primitive = readJson('primitive/color.json').color;
const modes = Object.keys(readJson('mode.json').mode);
const semantic = readJson('semantic/color.json').color;
const themeFiles = readdirSync(join(root, 'tokens/themes'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.replace(/\.json$/, ''))
  .sort((a, b) => (a === 'base' ? -1 : b === 'base' ? 1 : a.localeCompare(b)));

/** Semantic color tree with a theme's overrides applied (token by token). */
const merge = (baseNode, overNode) => {
  if (!overNode) return baseNode;
  if ('$value' in baseNode) return overNode.$value !== undefined ? overNode : baseNode;
  return Object.fromEntries(Object.entries(baseNode).map(([k, v]) => [k, typeof v === 'object' ? merge(v, overNode[k]) : v]));
};

const hexOf = (refValue) => {
  const m = typeof refValue === 'string' && refValue.match(/^\{color\.(.+)\}$/);
  if (!m) throw new Error(`Not a color reference: ${JSON.stringify(refValue)}`);
  const node = m[1].split('.').reduce((o, k) => o?.[k], primitive);
  if (!node?.$value) throw new Error(`Unknown reference ${refValue}`);
  return node.$value;
};
const valueIn = (token, mode) => {
  const v = token.$value;
  if (typeof v === 'string') return hexOf(v);
  if (!v || typeof v !== 'object' || !(mode in v)) throw new Error(`Missing "${mode}" value: ${JSON.stringify(v)}`);
  return hexOf(v[mode]);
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

// ActivityGrid steps: color-mix(in srgb-linear, data-fill p%, surface-container)
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const hexToLinear = (hex) => [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
const linearToHex = (rgb) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, fromLinear(c))) * 255).toString(16).padStart(2, '0')).join('');
const ACTIVITY_LEVELS = 4;
const ACTIVITY_MIN_STEP = 0.05;

let failures = 0;
const report = (context, label, a, b, min) => {
  const ratio = contrast(a, b);
  const ok = ratio >= min;
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${context.padEnd(11)} ${label.padEnd(44)} ${a} / ${b}  ${ratio.toFixed(2)}:1 (min ${min})`);
};

for (const theme of themeFiles) {
  const src = readJson(`themes/${theme}.json`);
  const colors = merge(semantic, src.color);
  for (const mode of src.$modes ?? modes) {
    const context = `${theme}/${mode}`;
    for (const [role, token] of Object.entries(colors)) {
      if (token.fill && token['on-fill']) {
        report(context, role, valueIn(token.fill, mode), valueIn(token['on-fill'], mode), PAIR_MIN_BY_ROLE[role] ?? PAIR_MIN);
      }
    }
    for (const [label, path, backgrounds, min] of SINGLES) {
      const token = path.reduce((o, k) => o?.[k], colors);
      if (!token) throw new Error(`Unknown semantic color ${path.join('.')}`);
      for (const bg of backgrounds) {
        report(context, `${label} / ${bg}`, valueIn(token, mode), valueIn(colors[bg].fill, mode), min);
      }
    }
    // ActivityGrid steps: level k = data-fill k / levels mixed into surface-container (srgb-linear)
    {
      const from = hexToLinear(valueIn(colors['surface-container'].fill, mode));
      const to = hexToLinear(valueIn(colors.data.fill, mode));
      const steps = Array.from({ length: ACTIVITY_LEVELS + 1 }, (_, k) => linearToHex(from.map((v, i) => v + ((to[i] - v) * k) / ACTIVITY_LEVELS)));
      const lum = steps.map(luminance);
      const dir = Math.sign(lum.at(-1) - lum[0]);
      const diffs = lum.slice(1).map((v, i) => (v - lum[i]) * dir);
      const ok = dir !== 0 && diffs.every((d) => d >= ACTIVITY_MIN_STEP);
      if (!ok) failures++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${context.padEnd(11)} ${'activity steps (luminance, min step 0.05)'.padEnd(44)} ${steps.join(' ')}  ${lum.map((v) => v.toFixed(3)).join(' ')}`);
    }
    // text on single-color backgrounds (zebra rows): surface text ≥ 7, variant / link ≥ 4.5
    for (const [bg, fgs] of Object.entries(SINGLE_BACKGROUNDS)) {
      const back = valueIn(colors[bg], mode);
      report(context, `surface-on-fill / ${bg}`, valueIn(colors.surface['on-fill'], mode), back, 4.5);
      for (const fg of fgs) {
        const token = fg === 'primary' ? colors.primary.fill : colors[fg];
        report(context, `${fg} / ${bg}`, valueIn(token, mode), back, 4.5);
      }
    }
  }
}

// text in an outline color
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const dir of ['src', 'site/src']) {
  for (const file of walk(join(root, dir)).filter((f) => f.endsWith('.css'))) {
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (!/(^|[^-\w])color:\s*var\(--nf-color-outline(-variant)?\)/.test(line) || /decorative/.test(line)) return;
      failures++;
      console.log(`FAIL text in outline color  ${file.slice(root.length + 1)}:${i + 1}  ${line.trim()}`);
    });
  }
}

if (failures) {
  console.error(`\ncheck:contrast: ${failures} failure(s)`);
  process.exit(1);
}
console.log('\ncheck:contrast: all passed');
