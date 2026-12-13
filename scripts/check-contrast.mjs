// Checks WCAG contrast of semantic colors in every theme (tokens/themes/*.json) × its modes (tokens/mode.json),
// scope modes ($scopeModes: part of a page only) included.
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
//   scene (home, Theme pages; color.scene-*): the thesis on the top (scene-sky) and the bottom (the page ground with
//     4% of scene-light) of the backdrop ≥ SCENE_FLOOR (the values measured before the tokens; never lower)
//   material (translucent bars: material.opacity of surface over the worst content behind it = surface-on-fill,
//     inverse-surface, primary): surface-on-fill ≥ 7, on-surface-variant / primary-fill ≥ 4.5
//
// Exits 1 when any check fails.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { evalColor, over, toHex } from './color-mix.mjs';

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
  // field error text / required mark (V3-03)
  ['error-fill (field error)', ['error', 'fill'], SURFACES, 4.5],
  // Alert / Banner: the tone's icon on its container (info = secondary)
  ['info icon (secondary-container-icon)', ['secondary-container-icon'], ['secondary-container'], 3],
  ['success icon (success-container-icon)', ['success-container-icon'], ['success-container'], 3],
  ['warning icon (warning-container-icon)', ['warning-container-icon'], ['warning-container'], 3],
  ['error icon (error-container-icon)', ['error-container-icon'], ['error-container'], 3],
  // a disabled box (Checkbox, Radio, Switch): exempt from 1.4.11, but never the surface itself
  ['outline-disabled (disabled box)', ['outline-disabled'], ['surface'], 1.3],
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

/** The theme's semantic colors while its checks run: a {color.<role>} reference resolves through them (e.g. a container's icon = {color.error.fill}). */
let currentColors = {};
const hexOf = (refValue, mode) => {
  const m = typeof refValue === 'string' && refValue.match(/^\{color\.(.+)\}$/);
  if (!m) throw new Error(`Not a color reference: ${JSON.stringify(refValue)}`);
  const node = m[1].split('.').reduce((o, k) => o?.[k], primitive);
  if (node?.$value) return node.$value;
  const sem = m[1].split('.').reduce((o, k) => o?.[k], currentColors);
  if (sem?.$value !== undefined) return valueIn(sem, mode);
  throw new Error(`Unknown reference ${refValue}`);
};
const valueIn = (token, mode) => {
  const v = token.$value;
  if (typeof v === 'string') return hexOf(v, mode);
  if (!v || typeof v !== 'object' || !(mode in v)) throw new Error(`Missing "${mode}" value: ${JSON.stringify(v)}`);
  return hexOf(v[mode], mode);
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
  currentColors = colors;
  for (const mode of [...(src.$modes ?? modes), ...(src.$scopeModes ?? [])]) {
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

// ---------- scene and material: values with color-mix (scripts/color-mix.mjs) ----------
const material = readJson('semantic/material.json').material;
/** Contrast of the home's thesis on the scene, measured in the browser before the scene colors became tokens. [text, muted, link] on [sky, ground]. */
const SCENE_FLOOR = {
  'base/light': { sky: [9.68, 5.05, 9.72], ground: [14.17, 7.4, 14.23] },
  'base/dark': { sky: [13.19, 7.59, 10.14], ground: [15.69, 9.03, 12.05] },
  'moss/light': { sky: [13.7, 4.9, 7.08], ground: [14.33, 5.12, 7.41] },
  'moss/dark': { sky: [12.47, 7.18, 7.16], ground: [13.28, 7.64, 7.63] },
  'ocean/dark': { sky: [12.01, 6.86, 9.12], ground: [15.76, 9.0, 11.97] },
  'ocean/light': { sky: [13.86, 7.04, 7.06], ground: [13.54, 6.88, 6.9] }, // scope mode: measured when it was added
  'mist/light': { sky: [13.4, 4.79, 13.4], ground: [14.37, 5.14, 14.37] },
  'mist/dark': { sky: [13.4, 7.71, 13.4], ground: [18.59, 10.7, 18.59] },
};
const rgbContrast = (a, b) => contrast(toHex(a), toHex(b));
const reportRgb = (context, label, a, b, min) => {
  const ratio = rgbContrast(a, b);
  const ok = Number(ratio.toFixed(2)) >= min; // the floors are written to 2 decimals
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${context.padEnd(11)} ${label.padEnd(44)} ${toHex(a)} / ${toHex(b)}  ${ratio.toFixed(2)}:1 (min ${min})`);
};
for (const theme of themeFiles) {
  const src = readJson(`themes/${theme}.json`);
  for (const mode of [...(src.$modes ?? modes), ...(src.$scopeModes ?? [])]) {
    const context = `${theme}/${mode}`;
    const pickMode = (v) => (typeof v === 'string' ? v : v[mode]);
    // {color.…}: the theme's override, the semantic token, then the primitive
    const ref = (name) => {
      const [group, ...path] = name.split('.');
      if (group !== 'color') throw new Error(`Not a color: ${name}`);
      const tok = path.reduce((o, k) => o?.[k], src.color) ?? path.reduce((o, k) => o?.[k], semantic);
      if (tok?.$value !== undefined) return pickMode(tok.$value);
      const p = path.reduce((o, k) => o?.[k], primitive);
      if (!p?.$value) throw new Error(`Unknown reference {${name}}`);
      return p.$value;
    };
    const c = (v) => evalColor(v, ref);
    const text = c('{color.surface.on-fill}');
    const muted = c('{color.on-surface-variant}');
    const link = c('{color.primary.fill}');
    // the site's page ground: surface-container-low (light) / surface (dark) — site/src/site.css --site-bg
    const siteBg = mode === 'light' ? '{color.surface-container-low.fill}' : '{color.surface.fill}';
    const backs = { sky: c('{color.scene-sky}'), ground: c(`color-mix(in oklab, ${siteBg}, {color.scene-light} 4%)`) };
    for (const [bg, color] of Object.entries(backs)) {
      const floor = SCENE_FLOOR[context][bg];
      reportRgb(context, `scene: text / ${bg}`, text, color, floor[0]);
      reportRgb(context, `scene: on-surface-variant / ${bg}`, muted, color, floor[1]);
      reportRgb(context, `scene: primary-fill / ${bg}`, link, color, floor[2]);
    }
    const opacity = parseFloat(pickMode(src.material?.opacity?.$value ?? material.opacity.$value)) / 100;
    const surface = c('{color.surface.fill}');
    for (const [under, behind] of [['surface-on-fill', text], ['inverse-surface', c('{color.inverse-surface.fill}')], ['primary', link]]) {
      const bar = over([...surface.slice(0, 3), opacity], behind);
      reportRgb(context, `material ${opacity * 100}% over ${under}: text`, text, bar, 7);
      reportRgb(context, `material ${opacity * 100}% over ${under}: variant`, muted, bar, 4.5);
      reportRgb(context, `material ${opacity * 100}% over ${under}: primary`, link, bar, 4.5);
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
