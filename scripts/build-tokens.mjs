// Generates src/tokens/tokens.css and src/tokens/tokens.ts from tokens/**/*.json.
//
//   tokens/primitive/*.json  → --nf-ref-*   (raw values; not for direct use)
//   tokens/semantic/*.json   → --nf-*       (values are {references} to primitives or other semantics;
//                                            a value can be { sp, tablet, pc } per breakpoint
//                                            or { light, dark } per mode)
//   tokens/mode.json         → modes (:root / [data-mode] / prefers-color-scheme)
//   tokens/themes/*.json     → themes ([data-theme]); semantic overrides + "$modes" (supported modes, first = default)
//
// Derived tokens: elevation.* ($type "elevation") holds a height; the box-shadow is computed
// from light.* of the same theme × mode. motion.*.$reduced → prefers-reduced-motion values.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PREFIX = 'nf';
const BASE_FONT_PX = 16;
const BASE_THEME = 'base';

const readJson = (p) => JSON.parse(readFileSync(join(root, 'tokens', p), 'utf8'));
const listJson = (dir) =>
  readdirSync(join(root, 'tokens', dir))
    .filter((f) => f.endsWith('.json'))
    .sort();
const readDir = (dir) => listJson(dir).map((f) => readJson(`${dir}/${f}`));
const stripMeta = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('$')));
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Walk a token tree and return leaves: { path: string[], token }. */
const leaves = (node, path = []) =>
  Object.entries(stripMeta(node)).flatMap(([k, v]) =>
    v && typeof v === 'object' && '$value' in v ? [{ path: [...path, k], token: v }] : leaves(v, [...path, k]),
  );

const breakpoints = readJson('breakpoint.json').breakpoint;
const bps = Object.keys(breakpoints);
const modeDefs = readJson('mode.json').mode;
const modes = Object.keys(modeDefs);
const [defaultMode] = modes;

// ---------- primitives ----------
const primitiveTree = Object.assign({}, ...readDir('primitive').map(stripMeta));
const colorMeta = readJson('primitive/color.json').$extensions['nature-fusion'];

const GENERIC = /^(serif|sans-serif|monospace|system-ui|cursive|fantasy)$/;
const toCss = (path, value) => {
  if (Array.isArray(value)) return value.map((f) => (GENERIC.test(f) ? f : `"${f}"`)).join(', ');
  if (path[0] === 'font-size') return `${parseFloat(value) / BASE_FONT_PX}rem`;
  return String(value);
};

const primitives = new Map(); // 'a.b.c' → { name, raw, css }
for (const { path, token } of leaves(primitiveTree)) {
  primitives.set(path.join('.'), {
    name: `--${PREFIX}-ref-${path.join('-')}`,
    raw: token.$value,
    css: toCss(path, token.$value),
  });
}

// ---------- semantics ----------
const semanticTree = Object.assign({}, ...readDir('semantic').map(stripMeta));
const semantics = new Map(); // 'a.b' → { path, name, type, value }
for (const { path, token } of leaves(semanticTree)) {
  semantics.set(path.join('.'), { path, name: `--${PREFIX}-${path.join('-')}`, type: token.$type, value: token.$value });
}
const keys = [...semantics.keys()];

/** "$reduced" on a group: { field: value } applied under prefers-reduced-motion. */
const reduced = [];
const collectReduced = (node, path = []) => {
  if (!isObj(node) || '$value' in node) return;
  if (node.$reduced)
    for (const [field, v] of Object.entries(node.$reduced)) {
      const key = [...path, field].join('.');
      if (!semantics.has(key)) throw new Error(`$reduced: unknown token ${key}`);
      reduced.push({ key, value: v });
    }
  for (const [k, v] of Object.entries(stripMeta(node))) collectReduced(v, [...path, k]);
};
collectReduced(semanticTree);

// ---------- themes ----------
const themeFiles = listJson('themes').map((f) => f.replace(/\.json$/, ''));
if (!themeFiles.includes(BASE_THEME)) throw new Error(`tokens/themes/${BASE_THEME}.json is required`);
const themeNames = [BASE_THEME, ...themeFiles.filter((t) => t !== BASE_THEME)];
const themes = Object.fromEntries(
  themeNames.map((name) => {
    const src = readJson(`themes/${name}.json`);
    const themeModes = src.$modes ?? modes;
    for (const m of themeModes) if (!modes.includes(m)) throw new Error(`themes/${name}: unknown mode ${m}`);
    const overrides = new Map();
    for (const { path, token } of leaves(src)) {
      const key = path.join('.');
      if (!semantics.has(key)) throw new Error(`themes/${name}: unknown semantic token ${key}`);
      overrides.set(key, token.$value);
    }
    if (name === BASE_THEME && overrides.size) throw new Error(`themes/${BASE_THEME}: must not override tokens`);
    return [name, { name, modes: themeModes, overrides }];
  }),
);

// ---------- resolution in a context { theme, mode, bp } ----------
const pick = (v, ctx, label) => {
  if (isObj(v) && modes.some((m) => m in v)) {
    if (!(ctx.mode in v)) throw new Error(`${label}: missing mode value "${ctx.mode}"`);
    return pick(v[ctx.mode], ctx, label);
  }
  if (isObj(v) && bps.some((b) => b in v)) {
    // mobile first: the first breakpoint is required; a missing larger one takes the previous value
    if (!(bps[0] in v)) throw new Error(`${label}: missing breakpoint value ${bps[0]}`);
    const at = bps.slice(0, bps.indexOf(ctx.bp) + 1).reverse().find((b) => b in v);
    return pick(v[at], ctx, label);
  }
  return v;
};

const round = (n, d = 1) => Math.round(n * 10 ** d) / 10 ** d;
const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
const black = primitives.get('color.black');

/** box-shadow from a height and the context's light. */
const shadow = (height, ctx) => {
  const num = (k) => Number(valueOf(k, ctx).raw);
  const angle = parseFloat(valueOf('light.angle', ctx).raw);
  const intensity = num('light.intensity');
  const softness = num('light.softness');
  const h = Number(height);
  const y = Math.round(h * Math.tan((angle * Math.PI) / 180));
  const blur = Math.round(h * 2 * softness);
  const alpha = h === 0 ? 0 : round(Math.min(1, intensity * (0.32 + 0.01 * h)), 3);
  return {
    css: `0 ${y}px ${blur}px color-mix(in srgb, var(${black.name}) ${round(alpha * 100)}%, transparent)`,
    raw: `0 ${y}px ${blur}px rgb(${hexToRgb(black.raw)} / ${alpha})`,
  };
};

const memo = new Map();
const ctxId = (ctx) => `${ctx.theme}|${ctx.mode}|${ctx.bp}`;

function resolveRef(v, ctx, label) {
  if (Array.isArray(v)) {
    const parts = v.map((x) => resolveRef(x, ctx, label));
    return { css: parts.map((p) => p.css).join(', '), raw: parts.map((p) => p.raw).flat() };
  }
  const m = typeof v === 'string' && v.match(/^\{(.+)\}$/);
  if (!m) return { css: String(v), raw: v };
  const p = primitives.get(m[1]);
  if (p) return { css: `var(${p.name})`, raw: p.raw };
  // Semantic reference: inlined so it follows the element's own mode / theme.
  if (semantics.has(m[1])) return valueOf(m[1], ctx);
  throw new Error(`${label}: unknown reference ${v}`);
}

function valueOf(key, ctx) {
  const id = `${ctxId(ctx)}|${key}`;
  if (memo.has(id)) return memo.get(id);
  if (memo.get(`busy|${id}`)) throw new Error(`Circular reference at ${key}`);
  memo.set(`busy|${id}`, true);
  const tok = semantics.get(key);
  const src = themes[ctx.theme].overrides.get(key) ?? tok.value;
  const v = pick(src, ctx, tok.name);
  const out = tok.type === 'elevation' ? shadow(v.height, ctx) : resolveRef(v, ctx, tok.name);
  memo.set(id, out);
  return out;
}

const css = (key, theme, mode, bp) => valueOf(key, { theme, mode, bp }).css;
const raw = (key, theme, mode, bp) => valueOf(key, { theme, mode, bp }).raw;

// Base: which tokens vary by mode / breakpoint.
const modeDep = new Set(keys.filter((k) => bps.some((b) => new Set(modes.map((m) => css(k, BASE_THEME, m, b))).size > 1)));
const bpDep = new Set(keys.filter((k) => modes.some((m) => new Set(bps.map((b) => css(k, BASE_THEME, m, b))).size > 1)));
for (const k of keys)
  if (modeDep.has(k) && bpDep.has(k)) throw new Error(`${semantics.get(k).name}: varying by both mode and breakpoint is not supported`);

// ---------- CSS ----------
const decl = (pad, k, value) => `${pad}${semantics.get(k).name}: ${value};\n`;
const block = (selector, body, pad = '') => (body ? `${pad}${selector} {\n${body}${pad}}\n` : '');
const [sp, ...largerBps] = bps;

let out = '/* Generated by scripts/build-tokens.mjs — do not edit by hand. */\n';
out += '\n/* Primitives (ref) — use semantic tokens instead */\n:root {\n';
for (const p of primitives.values()) out += `  ${p.name}: ${p.css};\n`;
out += '}\n\n/* Semantic */\n';
out += block(':root', keys.filter((k) => !modeDep.has(k)).map((k) => decl('  ', k, css(k, BASE_THEME, defaultMode, sp))).join(''));

// Modes: first mode is the default; others apply via [data-mode] or prefers-color-scheme.
const modeBody = (mode, pad) =>
  `${pad}color-scheme: ${modeDefs[mode]['color-scheme'] ?? mode};\n` +
  keys.filter((k) => modeDep.has(k)).map((k) => decl(pad, k, css(k, BASE_THEME, mode, sp))).join('');
out += `\n/* Mode: ${defaultMode} (default) */\n${block(`:root,\n[data-mode="${defaultMode}"]`, modeBody(defaultMode, '  '))}`;
for (const mode of modes.slice(1)) {
  out += `\n/* Mode: ${mode} */\n${block(`[data-mode="${mode}"]`, modeBody(mode, '  '))}`;
  const scheme = modeDefs[mode]['color-scheme'];
  if (scheme === 'dark' || scheme === 'light') {
    out += `\n/* Mode: ${mode} (system) */\n@media (prefers-color-scheme: ${scheme}) {\n`;
    out += block(`:root:not([data-mode="${defaultMode}"])`, modeBody(mode, '    '), '  ');
    out += '}\n';
  }
}
const prevBp = (bp) => bps[bps.indexOf(bp) - 1];
for (const bp of largerBps) {
  // only what changes at this breakpoint (min-width rules cascade)
  const body = keys
    .filter((k) => bpDep.has(k) && css(k, BASE_THEME, defaultMode, bp) !== css(k, BASE_THEME, defaultMode, prevBp(bp)))
    .map((k) => decl('    ', k, css(k, BASE_THEME, defaultMode, bp)))
    .join('');
  if (!body) continue;
  out += `\n/* ${bp} */\n@media (min-width: ${breakpoints[bp]}) {\n${block(':root', body, '  ')}}\n`;
}

// Themes: [data-theme="x"] (on <html> or any element). The theme's first mode ($modes) is its default.
// One mode: fixed to it. Several modes: [data-mode] (on the element, the nearest ancestor or a descendant) /
// prefers-color-scheme switch within the theme.
// base comes first as an explicit reset ([data-theme="base"] inside another theme): every token any theme changes.
const changedByThemes = new Set(
  keys.filter((k) =>
    themeNames.slice(1).some((n) => themes[n].modes.some((m) => bps.some((b) => css(k, n, m, b) !== css(k, BASE_THEME, m, b)))),
  ),
);
for (const name of themeNames) {
  const t = themes[name];
  const isBase = name === BASE_THEME;
  const [first] = t.modes;
  const varies = (k, by) => new Set(by.map((x) => x())).size > 1;
  // Tokens that differ between the theme's own modes.
  const themeModeDep = new Set(keys.filter((k) => bps.some((b) => varies(k, t.modes.map((m) => () => css(k, name, m, b))))));
  for (const k of themeModeDep)
    if (t.modes.some((m) => varies(k, bps.map((b) => () => css(k, name, m, b)))))
      throw new Error(`themes/${name}: ${semantics.get(k).name} varies by both mode and breakpoint`);
  // Every mode token + every token that differs from base: the theme block is complete on its own.
  const inBlock = keys.filter((k) =>
    isBase ? changedByThemes.has(k) || modeDep.has(k) : modeDep.has(k) || themeModeDep.has(k) || css(k, name, first, sp) !== css(k, BASE_THEME, defaultMode, sp),
  );
  // Mode blocks hold only what changes with the mode (the rest, incl. responsive values, comes from the theme block).
  const modeKeys = inBlock.filter((k) => modeDep.has(k) || themeModeDep.has(k));
  const modeBlock = (mode, pad, list = inBlock) =>
    `${pad}color-scheme: ${modeDefs[mode]['color-scheme'] ?? mode};\n` + list.map((k) => decl(pad, k, css(k, name, mode, sp))).join('');
  const selector = `:root[data-theme="${name}"],\n[data-theme="${name}"]`;
  const label = isBase ? 'explicit reset inside another theme' : t.modes.length === 1 ? first : `${t.modes.join(' / ')}, default ${first}`;
  out += `\n/* Theme: ${name} (${label}) */\n${block(selector, modeBlock(first, '  '))}`;
  for (const bp of largerBps) {
    const bpBody = inBlock
      .concat(isBase ? [] : keys.filter((k) => !inBlock.includes(k)))
      .filter((k) =>
        // changed since the previous breakpoint, or (not in the theme block) different from base here
        css(k, name, first, bp) !== css(k, name, first, prevBp(bp)) ||
        (!inBlock.includes(k) && css(k, name, first, bp) !== css(k, BASE_THEME, defaultMode, bp)),
      )
      .map((k) => decl('    ', k, css(k, name, first, bp)))
      .join('');
    if (bpBody) out += `@media (min-width: ${breakpoints[bp]}) {\n${block(selector.replace(/\n/g, '\n  '), bpBody, '  ')}}\n`;
  }
  if (t.modes.length === 1) {
    // One mode: a data-mode element inside the theme (no other theme between) keeps the theme's mode.
    // Browsers without @scope: the base mode applies there (as before).
    if (!isBase) {
      out += `\n/* Theme: ${name} (data-mode inside it) */\n@scope ([data-theme="${name}"]) to ([data-theme]) {\n`;
      out += block(':scope [data-mode]:not([data-theme])', modeBlock(first, '    ', modeKeys), '  ');
      out += '}\n';
    }
    continue;
  }
  // Explicit mode: on the theme element, on an ancestor (theme element without its own data-mode), or on a descendant.
  for (const mode of t.modes) {
    const sel = [
      `:root[data-theme="${name}"][data-mode="${mode}"]`,
      `[data-theme="${name}"][data-mode="${mode}"]`,
      `[data-mode="${mode}"] [data-theme="${name}"]:not([data-mode])`,
      // a descendant with its own data-mode (not a theme element: those follow their own theme)
      `[data-theme="${name}"] [data-mode="${mode}"]:not([data-theme])`,
    ].join(',\n');
    out += `\n/* Theme: ${name} × Mode: ${mode} */\n${block(sel, modeBlock(mode, '  ', modeKeys))}`;
  }
  // Nested modes (dark > light > theme): the nearest ancestor's data-mode wins (@scope proximity).
  // Same specificity as the ancestor rule above (:scope counts); browsers without @scope keep that rule.
  for (const mode of t.modes) {
    out += `\n/* Theme: ${name} × Mode: ${mode} (nearest ancestor) */\n@scope ([data-mode="${mode}"]) {\n`;
    out += block(`:scope [data-theme="${name}"]:not([data-mode])`, modeBlock(mode, '    ', modeKeys), '  ');
    out += '}\n';
  }
  // No data-mode on the element or any ancestor: follow prefers-color-scheme.
  for (const mode of t.modes.slice(1)) {
    const scheme = modeDefs[mode]['color-scheme'];
    if (scheme !== 'dark' && scheme !== 'light') continue;
    const sel = [`:root[data-theme="${name}"]:not([data-mode])`, `[data-theme="${name}"]:not([data-mode]):not([data-mode] *)`].join(',\n    ');
    out += `\n/* Theme: ${name} × Mode: ${mode} (system) */\n@media (prefers-color-scheme: ${scheme}) {\n${block(sel, modeBlock(mode, '    ', modeKeys), '  ')}}\n`;
  }
}

// Reduced motion: last, so it wins over every mode / theme block.
if (reduced.length) {
  out += '\n/* prefers-reduced-motion */\n@media (prefers-reduced-motion: reduce) {\n';
  out += block(':root,\n  :root[data-theme],\n  [data-theme]', reduced.map(({ key, value }) => decl('    ', key, resolveRef(value, { theme: BASE_THEME, mode: defaultMode, bp: sp }, key).css)).join(''), '  ');
  out += '}\n';
}

// Typescale utility classes
const roles = Object.keys(semanticTree.typescale);
out += '\n/* Typescale classes */\n';
for (const r of roles) {
  out += `.${PREFIX}-typescale-${r} {\n  font-family: var(--${PREFIX}-font-family-base);\n`;
  out += `  font-size: var(--${PREFIX}-typescale-${r}-size);\n`;
  out += `  line-height: var(--${PREFIX}-typescale-${r}-line-height);\n`;
  out += `  font-weight: var(--${PREFIX}-typescale-${r}-weight);\n}\n`;
}

// Grid classes: container, grid, column spans (clamped to the current column count).
const maxColumns = Math.max(
  ...themeNames.flatMap((t) => themes[t].modes.flatMap((m) => bps.map((b) => Number(raw('grid.columns', t, m, b))))),
);
const v = (k) => `var(${semantics.get(k).name})`;
out += '\n/* Grid classes */\n';
out += `.${PREFIX}-container {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: calc(${v('grid.max-width')} + ${v('grid.margin')} * 2);\n  margin-inline: auto;\n  padding-inline: ${v('grid.margin')};\n}\n`;
out += `.${PREFIX}-grid {\n  display: grid;\n  grid-template-columns: repeat(${v('grid.columns')}, minmax(0, 1fr));\n  gap: ${v('grid.gutter')};\n}\n`;
out += `.${PREFIX}-grid > * {\n  grid-column: span min(var(--${PREFIX}-col-span, ${v('grid.columns')}), ${v('grid.columns')});\n}\n`;
out += `.${PREFIX}-grid > .${PREFIX}-col-span-full { grid-column: 1 / -1; }\n`;
const spans = (bp) => {
  const infix = bp === sp ? '' : `${bp}-`;
  return Array.from({ length: maxColumns }, (_, i) => `.${PREFIX}-col-span-${infix}${i + 1} { --${PREFIX}-col-span: ${i + 1}; }\n`).join('');
};
out += spans(sp);
for (const bp of largerBps) out += `@media (min-width: ${breakpoints[bp]}) {\n${spans(bp).replace(/^/gm, '  ')}}\n`;

writeFileSync(join(root, 'src/tokens/tokens.css'), out);

// ---------- Tailwind v4 bridge ----------
// One @theme inline block: semantic tokens as Tailwind theme variables, all under "nf-" (adds, never replaces
// Tailwind's own names). Values are var(--nf-*), so they follow data-theme / data-mode.
const tw = []; // { ns, name, source, key }
const twAdd = (ns, name, key, prop = semantics.get(key).name) => tw.push({ ns, name: `--${ns}-${PREFIX}-${name}`, source: prop, key });
for (const k of keys) {
  const [group, ...rest] = semantics.get(k).path;
  const tail = rest.join('-');
  if (group === 'color') {
    if (rest[0].startsWith('effect-')) continue;
    if (rest.at(-1) === 'fill') twAdd('color', rest.slice(0, -1).join('-'), k);
    else if (rest.at(-1) === 'on-fill') twAdd('color', `on-${rest.slice(0, -1).join('-')}`, k);
    else twAdd('color', tail, k);
  } else if (group === 'spacing') twAdd('spacing', tail, k);
  else if (group === 'component' && rest[0].startsWith('control-')) twAdd('spacing', tail, k);
  else if (group === 'shape') twAdd('radius', tail.replace(/^corner-/, ''), k);
  else if (group === 'elevation') twAdd('shadow', tail, k);
  else if (group === 'font-weight') twAdd('font-weight', tail, k);
  else if (group === 'letter-spacing') twAdd('tracking', tail, k);
  else if (group === 'grid' && rest[0] === 'max-width') twAdd('container', 'grid', k);
  else if (group === 'motion' && rest[1] === 'easing') twAdd('ease', rest[0], k);
}
for (const r of roles) {
  const n = `--text-${PREFIX}-${r}`;
  tw.push({ ns: 'text', name: n, source: `--${PREFIX}-typescale-${r}-size`, key: `typescale.${r}.size` });
  tw.push({ ns: 'text', name: `${n}--line-height`, source: `--${PREFIX}-typescale-${r}-line-height`, key: `typescale.${r}.line-height` });
  tw.push({ ns: 'text', name: `${n}--font-weight`, source: `--${PREFIX}-typescale-${r}-weight`, key: `typescale.${r}.weight` });
}
const nsOrder = ['color', 'text', 'font-weight', 'tracking', 'spacing', 'radius', 'shadow', 'ease', 'container'];
tw.sort((a, b) => nsOrder.indexOf(a.ns) - nsOrder.indexOf(b.ns));
const fontBase = valueOf('font-family.base', { theme: BASE_THEME, mode: defaultMode, bp: sp }).raw;
const fontFallback = toCss(['font-family'], fontBase);
let twCss = '/* Generated by scripts/build-tokens.mjs — do not edit by hand. */\n';
twCss += '/* Tailwind CSS v4 bridge for Nature Fusion. Import after tailwindcss and the NF styles:\n';
twCss += ' *   @import "tailwindcss";\n *   @import "@nature-fusion/design-system/styles.css";\n *   @import "@nature-fusion/design-system/tailwind.css";\n';
twCss += ' * Every name is under "nf-": Tailwind\'s own theme (text-sm, zinc-*, --spacing …) is unchanged. */\n\n';
twCss += '@theme inline {\n';
let lastNs = '';
for (const t of tw) {
  if (t.ns !== lastNs) twCss += `${lastNs ? '\n' : ''}  /* ${t.ns} */\n`;
  lastNs = t.ns;
  twCss += `  ${t.name}: var(${t.source});\n`;
}
twCss += '\n  /* font */\n';
twCss += `  --font-${PREFIX}-base: var(--${PREFIX}-font-family-base);\n`;
twCss += `  --font-${PREFIX}-mono: var(--font-mono, ui-monospace, monospace);\n`;
twCss += '}\n\n';
twCss += '/* NF components use the app\'s --font-sans (e.g. next/font). The NF font is the fallback. */\n';
twCss += `:root {\n  --${PREFIX}-font-family-base: var(--font-sans, ${fontFallback});\n}\n`;
writeFileSync(join(root, 'src/tokens/tailwind.css'), twCss);

// ---------- TS ----------
const setIn = (obj, path, value) => {
  let o = obj;
  path.slice(0, -1).forEach((k) => (o = o[k] ??= {}));
  o[path.at(-1)] = value;
};
const ref = {};
for (const [key, p] of primitives) setIn(ref, key.split('.'), p.raw);

/** Raw value of a token in one theme: per mode / per breakpoint object when it varies. */
const rawIn = (k, theme, themeModes) => {
  const byMode = themeModes.map((m) => {
    const byBp = bps.map((b) => raw(k, theme, m, b));
    return new Set(byBp.map((x) => JSON.stringify(x))).size > 1 ? Object.fromEntries(bps.map((b, i) => [b, byBp[i]])) : byBp[0];
  });
  return new Set(byMode.map((x) => JSON.stringify(x))).size > 1 ? Object.fromEntries(themeModes.map((m, i) => [m, byMode[i]])) : byMode[0];
};
const tokens = {};
const vars = {};
for (const k of keys) {
  const s = semantics.get(k);
  const value = rawIn(k, BASE_THEME, modes);
  // Mode-dependent tokens always keep the { light, dark } shape.
  setIn(tokens, s.path, modeDep.has(k) && !(isObj(value) && defaultMode in value) ? Object.fromEntries(modes.map((m) => [m, value])) : value);
  setIn(vars, s.path, `var(${s.name})`);
}
const themeTokens = {};
for (const name of themeNames) {
  const t = themes[name];
  themeTokens[name] = {};
  for (const k of keys) {
    const changed = t.modes.some((m) => bps.some((b) => css(k, name, m, b) !== css(k, BASE_THEME, m, b)));
    if (changed) setIn(themeTokens[name], semantics.get(k).path, rawIn(k, name, t.modes));
  }
}
const themeModes = Object.fromEntries(themeNames.map((n) => [n, themes[n].modes]));

const j = (o) => JSON.stringify(o, null, 2);
let ts = '// Generated by scripts/build-tokens.mjs — do not edit by hand.\n\n';
ts += `export const breakpoints = ${j(breakpoints)} as const;\n\n`;
ts += `/** Modes; the first is the default. Switch with <html data-mode="…">. */\n`;
ts += `export const modes = ${JSON.stringify(modes)} as const;\n\n`;
ts += `/** Themes; the first is the default. Switch with <html data-theme="…">. */\n`;
ts += `export const themeNames = ${JSON.stringify(themeNames)} as const;\n\n`;
ts += `/** Modes each theme supports (a theme with one mode is fixed to it). */\n`;
ts += `export const themeModes = ${JSON.stringify(themeModes)} as const;\n\n`;
ts += `/** Primitive palettes in display order (hue = CIELCh D65 hue, null for gray). */\n`;
ts += `export const colorPalettes = ${JSON.stringify(colorMeta.palettes)} as const;\n\n`;
ts += `/** Primitive color tones (= CIE L*), light to dark. */\n`;
ts += `export const colorTones = ${JSON.stringify(colorMeta.tones)} as const;\n\n`;
ts += `/** Primitive raw values. Use semantic tokens in product code. */\nexport const ref = ${j(ref)} as const;\n\n`;
ts += `/** Semantic raw values (resolved, base theme). Responsive tokens hold one value per breakpoint; mode tokens one per mode. */\nexport const tokens = ${j(tokens)} as const;\n\n`;
ts += `/** Semantic raw values that differ from base, per theme (in the theme's own modes). */\nexport const themeTokens = ${j(themeTokens)} as const;\n\n`;
ts += `/** Semantic CSS custom properties — use these in styles. */\nexport const vars = ${j(vars)} as const;\n\n`;
const twList = tw.map((t) => ({ name: t.name, source: t.source, token: t.key, values: Object.fromEntries(themeNames.map((n) => [n, rawIn(t.key, n, themes[n].modes)])) }));
ts += `/** Tailwind v4 theme variables in dist/tailwind.css: name, source token, raw value per theme. */\nexport const tailwindTokens = ${j(twList)} as const;\n\n`;
ts += `export type Mode = (typeof modes)[number];\n`;
ts += `export type ThemeName = (typeof themeNames)[number];\n`;
ts += `export type ColorPalette = (typeof colorPalettes)[number]['name'];\n`;
ts += `export type ColorTone = (typeof colorTones)[number];\n`;
ts += `export type ColorRole = keyof typeof tokens.color;\n`;
ts += `export type TypescaleRole = keyof typeof tokens.typescale;\n`;
ts += `export type ElevationLevel = keyof typeof tokens.elevation;\n`;
ts += `export type MotionName = keyof typeof tokens.motion;\n`;
writeFileSync(join(root, 'src/tokens/tokens.ts'), ts);

console.log(
  `tokens: ${primitives.size} primitives, ${keys.length} semantic tokens (${bpDep.size} responsive, ${modeDep.size} by mode: ${modes.join(' / ')}); themes: ${themeNames.join(' / ')}`,
);
