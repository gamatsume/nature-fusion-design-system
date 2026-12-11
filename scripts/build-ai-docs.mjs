// Generates the entry points for AI agents that use NFDS, from the tokens and the Theme contract.
//
//   ai/themes.json (contract, hand-written) + src/tokens/tokens.ts (npm run tokens) + src/themes/*.ts
//   + site/src/nav.ts and the component pages (lead・使いどころ) + src/index.ts
//     → ai/DESIGN.<theme>.md                     YAML head (colors・typography・rounded・spacing・components) + body
//     → skills/use-nfds/references/themes.md     Theme の選び方
//     → skills/use-nfds/references/components.md 部品の選び方
//     → site/public/llms.txt, site/public/llms-full.txt
//
//   npm run ai:docs        write
//   npm run check:ai-docs  exit 1 when a generated file is missing or out of date (writes nothing)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const SITE = 'https://nature-fusion-design-system.ga-matsu-me.workers.dev';
const REPO = 'https://github.com/gamatsume/nature-fusion-design-system/blob/main';
const PKG = '@nature-fusion/design-system';

const read = (p) => readFileSync(join(root, p), 'utf8');
const { tokens, themeTokens, themeNames, themeModes, breakpoints } = await import(pathToFileURL(join(root, 'src/tokens/tokens.ts')).href);
const contract = JSON.parse(read('ai/themes.json')).themes;
for (const t of themeNames) if (!contract[t]) throw new Error(`ai/themes.json: no contract for theme "${t}"`);
for (const t of Object.keys(contract)) if (!themeNames.includes(t)) throw new Error(`ai/themes.json: unknown theme "${t}"`);

const bps = Object.keys(breakpoints);
const MODES = ['light', 'dark'];
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const keysIn = (v, set) => isObj(v) && Object.keys(v).length > 0 && Object.keys(v).every((k) => set.includes(k));

/** Base tokens with the theme's overrides (themeTokens holds only what the theme changes). */
const merge = (a, b) => {
  if (!isObj(a) || !isObj(b) || keysIn(b, MODES) || keysIn(b, bps)) return b ?? a;
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in a ? merge(a[k], v) : v;
  return out;
};
/** A leaf for one mode: { light, dark } → the mode's value; { sp, tablet, … } stays (compacted). */
const at = (v, mode) => {
  if (keysIn(v, MODES)) return at(v[mode] ?? v[MODES.find((m) => m in v)], mode);
  if (keysIn(v, bps)) {
    const out = {};
    let prev;
    for (const b of bps) if (b in v && JSON.stringify(v[b]) !== prev) ((out[b] = v[b]), (prev = JSON.stringify(v[b])));
    return Object.keys(out).length === 1 ? Object.values(out)[0] : out;
  }
  return Array.isArray(v) ? v.join(', ') : v;
};
const show = (v) => (isObj(v) ? Object.entries(v).map(([k, x]) => `${k} ${x}`).join(' / ') : String(v));

/** Theme metadata from src/themes/<name>.ts: label, effect, effect modes, default variants. */
const themeMeta = (name) => {
  const src = read(`src/themes/${name}.ts`);
  const str = (k) => src.match(new RegExp(`\\b${k}: '([^']+)'`))?.[1];
  const comps = src.match(/components: \{([^}]*)\}/)?.[1] ?? '';
  return {
    label: str('label') ?? name,
    effect: str('effect'),
    effectModes: src.match(/effectModes: \[([^\]]*)\]/)?.[1].replace(/'/g, '').split(/,\s*/).filter(Boolean),
    variants: [...comps.matchAll(/(\w+): '([^']+)'/g)].map((m) => [m[1], m[2]]),
  };
};
const cap = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------- components: nav.ts + pages + src/index.ts ---------- */
const nav = read('site/src/nav.ts');
const PAGE_DIR = { Radio: 'radio-group', MotionPreference: 'motion-pause-toggle' };
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const exportsOf = (dir) => {
  const base = join('src/components', dir);
  const index = read(`${base}/index.ts`);
  const files = [...index.matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]);
  const names = new Set();
  for (const f of files) {
    const p = ['.tsx', '.ts'].map((x) => `${base}/${f}${x}`).find((x) => existsSync(join(root, x)));
    if (!p) continue;
    if (!new RegExp(`export \\* from '\\./${f}'`).test(index)) continue;
    for (const m of read(p).matchAll(/^export (?:function|const) ([A-Z][A-Za-z0-9]*)\b/gm)) names.add(m[1]);
  }
  for (const m of index.matchAll(/export \{([^}]*)\}/g)) for (const n of m[1].split(',')) if (/^\s*[A-Z]/.test(n)) names.add(n.trim());
  return [...names];
};
const componentDirs = [...read('src/index.ts').matchAll(/from '\.\/components\/([^']+)'/g)].map((m) => m[1]);
const pageList = [...nav.matchAll(/\{ path: '(\/(?:components|dashboard|ocean)\/[^']+)', title: '([^']+)'/g)]
  .map((m) => ({ path: m[1], title: m[2] }))
  .filter((p) => !p.path.endsWith('/overview'));
const strings = (s) => [...(s ?? '').matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]);
const pages = pageList.map((p) => {
  const mdx = read(`site/src/pages${p.path}.mdx`);
  const lead = [...mdx.matchAll(/<PageHeader[^>]*?title="[^"]*"[^>]*?lead="([^"]*)"/g)].at(-1)?.[1] ?? '';
  const usage = mdx.match(/<Usage\s+([\s\S]*?)\/>/)?.[1] ?? '';
  return {
    ...p,
    lead,
    use: strings(usage.match(/use=\{\[([\s\S]*?)\]\}/)?.[1]),
    avoid: strings(usage.match(/avoid=\{\[([\s\S]*?)\]\}/)?.[1]),
    exports: [],
  };
});
const unpaged = [];
for (const dir of componentDirs) {
  const slug = PAGE_DIR[dir] ?? kebab(dir);
  const page = pages.find((p) => p.path.endsWith(`/${slug}`));
  const names = exportsOf(dir);
  if (page) page.exports.push(...names);
  else unpaged.push({ dir, names });
}
const group = (prefix) => pages.filter((p) => p.path.startsWith(prefix));
const cell = (s) => s.replace(/\|/g, '\\|');
const code = (names) => names.map((n) => `\`${n}\``).join('・');

/* ---------- YAML ---------- */
const y = (v) => (typeof v === 'number' ? String(v) : JSON.stringify(String(v)));
const yaml = (obj, pad = '') =>
  Object.entries(obj)
    .map(([k, v]) => (isObj(v) ? `${pad}${k}:\n${yaml(v, `${pad}  `)}` : `${pad}${k}: ${y(v)}`))
    .join('\n');
const entry = (cssVar, value) => (isObj(value) ? { var: cssVar, ...value } : { var: cssVar, value });

/* ---------- DESIGN.<theme>.md ---------- */
const SKIP_COLORS = /^(scene-|effect-)/;
const designDoc = (name) => {
  const c = contract[name];
  const meta = themeMeta(name);
  const modes = themeModes[name];
  const all = merge(tokens, themeTokens[name] ?? {});
  const byMode = (v) => (modes.length === 1 ? { [modes[0]]: at(v, modes[0]) } : Object.fromEntries(modes.map((m) => [m, at(v, m)])));
  const colors = {};
  for (const [role, v] of Object.entries(all.color)) {
    if (SKIP_COLORS.test(role)) continue;
    if (isObj(v) && 'fill' in v) {
      colors[role] = entry(`--nf-color-${role}-fill`, byMode(v.fill));
      colors[`on-${role}`] = entry(`--nf-color-${role}-on-fill`, byMode(v['on-fill']));
    } else colors[role] = entry(`--nf-color-${role}`, byMode(v));
  }
  const family = at(all['font-family'].base, modes[0]);
  const typography = Object.fromEntries(
    Object.entries(all.typescale).map(([role, t]) => [
      role,
      {
        var: `--nf-typescale-${role}-*`,
        class: `.nf-typescale-${role}`,
        fontFamily: family,
        fontSize: at(t.size, modes[0]),
        lineHeight: at(t['line-height'], modes[0]),
        fontWeight: at(t.weight, modes[0]),
      },
    ]),
  );
  const rounded = Object.fromEntries(Object.entries(all.shape).map(([k, v]) => [k, entry(`--nf-shape-${k}`, at(v, modes[0]))]));
  const spacing = {};
  for (const [k, v] of Object.entries(all.space)) {
    if (k === 'component') for (const [ck, cv] of Object.entries(v)) spacing[`component-${ck}`] = entry(`--nf-space-component-${ck}`, at(cv, modes[0]));
    else spacing[k] = entry(`--nf-space-${k}`, at(v, modes[0]));
  }
  const size = Object.fromEntries(
    ['control-s', 'control-m', 'control-item', 'card-padding', 'line-surface'].map((k) => [k, entry(`--nf-size-${k}`, at(all.size[k], modes[0]))]),
  );
  // the outline of Card / Dialog is line-surface wide: none where the Theme sets it to 0 (Mist)
  const surfaceLine = at(all.size['line-surface'], modes[0]);
  const surfaceBorder = parseFloat(surfaceLine) ? { border: '{size.line-surface} {colors.outline-variant}' } : {};
  // Components: the token each part of the shipped component uses (src/components/*/ *.css).
  const components = {
    'button-primary': { backgroundColor: '{colors.primary}', textColor: '{colors.on-primary}', typography: '{typography.label-lg}', rounded: '{rounded.button}', height: '{size.control-m}', padding: '0 {spacing.component-xl}' },
    'text-field': { backgroundColor: '{colors.surface}', textColor: '{colors.on-surface}', border: '1px {colors.outline}', typography: '{typography.body-md}', rounded: '{rounded.control}', height: '{size.control-m}', padding: '0 {spacing.component-l}' },
    card: { backgroundColor: '{colors.card-fill}', ...surfaceBorder, rounded: '{rounded.card}', padding: '{size.card-padding}' },
    panel: { backgroundColor: '{colors.surface}', border: '1px {colors.outline-variant}', rounded: '{rounded.card}', padding: '{spacing.component-l} {spacing.component-xl} {spacing.component-xl}' },
    dialog: { backgroundColor: '{colors.surface-overlay}', ...surfaceBorder, rounded: '{rounded.corner-l}', padding: '{spacing.component-xl}' },
    badge: { backgroundColor: '{colors.surface-container}', typography: '{typography.label-sm}', rounded: '{rounded.corner-full}', padding: '{spacing.4xs} {spacing.component-s}' },
  };
  const groups = { colors, typography, rounded, spacing, size };
  for (const [comp, props] of Object.entries(components))
    for (const v of Object.values(props))
      for (const [, g, k] of v.matchAll(/\{(\w+)\.([\w-]+)\}/g))
        if (!groups[g]?.[k]) throw new Error(`DESIGN components.${comp}: unknown reference {${g}.${k}}`);

  const head = yaml({
    name: `Nature Fusion — ${meta.label}`,
    description: c.northStar,
    theme: name,
    modes: modes.join(' / '),
    colors,
    typography,
    rounded,
    spacing,
    size,
    components,
  });
  const motion = Object.entries(all.motion)
    .map(([k, v]) => `| \`${k}\` | ${at(v.duration, modes[0])} | \`${at(v.easing, modes[0])}\` | ${at(v.distance, modes[0])} |`)
    .join('\n');
  const light = all.light;
  const effect = meta.effect ? `[${cap(meta.effect)}](${SITE}/effects/${meta.effect})${meta.effectModes ? `（${meta.effectModes.join(' / ')} のみ）` : ''}` : (c.effect ?? 'なし');
  const attr = name === 'base' ? '属性なし / `<NatureTheme theme="base">`' : `\`<html data-theme="${name}">\` / \`<NatureTheme theme="${name}">\``;
  return `---
${head}
---

<!-- Generated by scripts/build-ai-docs.mjs from tokens and ai/themes.json — do not edit by hand. -->

# Nature Fusion — ${meta.label}

**北極星：${c.northStar}**

${c.scene}

| 項目 | 値 |
|---|---|
| 指定 | ${attr} |
| Mode | ${modes.join(' / ')}${modes.length === 1 ? '（`data-mode` を無視）' : ''} |
| 密度 | ${c.density} |
| 硬さ（formality） | ${c.formality} |
| keywords | ${c.keywords.join('・')} |
| 向く | ${c.bestFor.join(' / ')} |
| 向かない | ${c.avoidFor.join(' / ')} |
| Effect | ${effect} |
| 既定のバリアント | ${meta.variants.length ? meta.variants.map(([k, v]) => `${k} = \`${v}\``).join('・') : 'すべて `standard`'} |
| ページ | ${SITE}/themes/${name} |

## 名前つきのルール

${c.rules.map((r) => `- **${r.name}** — ${r.rule}`).join('\n')}

## やらないこと

${c.dont.map((d) => `- ${d}`).join('\n')}

## 幅

| 項目 | どこまで振れてよいか |
|---|---|
${c.range.map((r) => `| ${r.item} | ${r.range} |`).join('\n')}

## 色

値 = 上の \`colors\`。名前 = ロール（\`X\` = \`--nf-color-X-fill\`、\`on-X\` = \`--nf-color-X-on-fill\`）。CSS では変数名だけを書く。

## 文字

書体 = \`--nf-font-family-base\`（${family}）。段 = 上の \`typography\`（\`--nf-typescale-<role>-size\` / \`-line-height\` / \`-weight\`、クラス \`.nf-typescale-<role>\`）。値が sp / tablet / pc で分かれるものはモバイルファースト。

## 光・影

| 項目 | 値 |
|---|---|
| \`--nf-light-angle\` | ${show(at(light.angle, modes[0]))} |
| \`--nf-light-intensity\` | ${modes.map((m) => `${m} ${at(light.intensity, m)}`).join(' / ')} |
| \`--nf-light-softness\` | ${show(at(light.softness, modes[0]))} |
| 影 | \`--nf-elevation-level0\` / \`-level1\` / \`-level2\`（光から生成） |

## 動き

| motion | duration | easing | distance |
|---|---|---|---|
${motion}

変数 = \`--nf-motion-<name>-duration\` / \`-easing\` / \`-distance\`。

## 配置

| 項目 | 値 |
|---|---|
| \`--nf-grid-columns\` | ${show(at(all.grid.columns, modes[0]))} |
| \`--nf-grid-gutter\` | ${show(at(all.grid.gutter, modes[0]))} |
| \`--nf-grid-margin\` | ${show(at(all.grid.margin, modes[0]))} |
| \`--nf-grid-max-width\` | ${show(at(all.grid['max-width'], modes[0]))} |
| ブレイクポイント | ${bps.map((b) => `${b} ${breakpoints[b]}`).join(' / ')} |

## 生成のメモ

- 色・余白・角丸・大きさは上の \`var\` を \`var(--nf-…)\` で書く。文字は \`class\` か \`--nf-typescale-<role>-size\` / \`-line-height\` / \`-weight\`。値（${'`#…`'}・px）を直接書かない。\`--nf-ref-*\` は使わない。
- 部品を先に探す（[部品の選び方](../skills/use-nfds/references/components.md)）。部品の見た目を上書きしない。
- 規則の全文：[AGENTS.md](../AGENTS.md)。最後に \`npx nfds-lint src\`。
`;
};

/* ---------- references ---------- */
const themesRef = () => `<!-- Generated by scripts/build-ai-docs.mjs from ai/themes.json — do not edit by hand. -->

# Theme の選び方

既定 = base。迷ったら base。Theme は \`<NatureTheme theme="…">\` か \`data-theme\` で指定し、要素ごとに入れ子にできる。

| Theme | 情景 | 向く | 向かない | 密度 | Mode |
|---|---|---|---|---|---|
${themeNames
  .map((n) => {
    const c = contract[n];
    return `| [${themeMeta(n).label}](../../../ai/DESIGN.${n}.md) | ${c.scene} | ${c.bestFor.join(' / ')} | ${c.avoidFor.join(' / ')} | ${c.density} | ${themeModes[n].join(' / ')} |`;
  })
  .join('\n')}

${themeNames
  .map((n) => {
    const c = contract[n];
    return `## ${themeMeta(n).label}

北極星：${c.northStar}

- keywords：${c.keywords.join('・')}
- 硬さ：${c.formality}
${c.rules.map((r) => `- **${r.name}** — ${r.rule}`).join('\n')}
- やらないこと：${c.dont.join('／')}`;
  })
  .join('\n\n')}
`;

const compTable = (list) =>
  `| 部品 | export | 定義 | 使う | 使わない |
|---|---|---|---|---|
${list.map((p) => `| [${p.title}](${SITE}${p.path}) | ${code(p.exports)} | ${cell(p.lead)} | ${cell(p.use.join(' / '))} | ${cell(p.avoid.join(' / '))} |`).join('\n')}`;

const componentsRef = () => `<!-- Generated by scripts/build-ai-docs.mjs from the component pages — do not edit by hand. -->

# 部品の選び方

import = \`import { … } from '${PKG}'\`。CSS = \`import '${PKG}/styles.css'\`（1回）。

## サイト用

${compTable(group('/components/'))}

## ダッシュボード用（Moss と組む）

${compTable(group('/dashboard/'))}

## Ocean 用（Theme ocean と組む）

${compTable(group('/ocean/'))}
${unpaged.length ? `\n## ページのない export\n\n${unpaged.map((u) => `- ${u.dir}：${code(u.names)}`).join('\n')}\n` : ''}`;

/* ---------- llms.txt ---------- */
const llms = () => `# Nature Fusion Design System

> React + Base UI のデザインシステム。自然の情景（Theme）ごとのトークンと部品。パッケージ \`${PKG}\`。

使う側の規則：トークンは \`--nf-*\`（semantic）だけ、Theme は \`data-theme\` / \`<NatureTheme>\`、Effect は本文の後ろ、hover は \`@media (hover: hover)\` の中。最後に \`npx nfds-lint src\`。

## 入口

- [AGENTS.md](${REPO}/AGENTS.md): 使う側のリポジトリに置く規則
- [use-nfds スキル](${REPO}/skills/use-nfds/SKILL.md): \`.claude/skills/use-nfds\` に置く
- [llms-full.txt](${SITE}/llms-full.txt): 規則・Theme・部品・DESIGN.md の全文
- [Getting started](${SITE}/principles/getting-started): 入れ方・CSS
- [AI で使う](${SITE}/guides/ai): このページの一覧

## Theme

${themeNames.map((n) => `- [${themeMeta(n).label}](${REPO}/ai/DESIGN.${n}.md): ${contract[n].scene} 向く：${contract[n].bestFor[0]}`).join('\n')}
- [Theme の選び方](${REPO}/skills/use-nfds/references/themes.md)

## トークン

- [Color](${SITE}/styles/color): \`--nf-color-*\`
- [Typography](${SITE}/styles/typography): \`--nf-typescale-*\`
- [Dimension](${SITE}/styles/dimension): \`--nf-space-*\`・\`--nf-size-*\`
- [Shape](${SITE}/styles/shape): \`--nf-shape-*\`
- [Light](${SITE}/styles/light): \`--nf-light-*\`・\`--nf-elevation-*\`
- [Motion](${SITE}/styles/motion): \`--nf-motion-*\`
- [Grid](${SITE}/styles/grid): \`--nf-grid-*\`

## 部品

${pages.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.lead}`).join('\n')}
- [部品の選び方](${REPO}/skills/use-nfds/references/components.md)

## Optional

- [Effects](${SITE}/effects/overview): 装飾の層（本文の後ろ）
- [Tailwind で使う](${SITE}/guides/tailwind)
- [Accessibility](${SITE}/principles/accessibility)
`;

const strip = (md) => md.replace(/^<!-- Generated[^\n]*-->\n\n/m, '');
const agents = read('AGENTS.md');
const demote = (md) => strip(md).replace(/^(#+) /gm, '#$1 ');
const llmsFull = (designs) => `# Nature Fusion Design System — full

> ${PKG}。生成元：AGENTS.md・tokens・ai/themes.json・部品のページ。

${demote(agents)}
${demote(componentsRef())}
${demote(themesRef())}
${themeNames.map((n) => `## DESIGN.${n}.md\n\n\`\`\`\`markdown\n${designs[n]}\`\`\`\``).join('\n\n')}
`;

/* ---------- write / check ---------- */
const designs = Object.fromEntries(themeNames.map((n) => [n, designDoc(n)]));
const outputs = {
  ...Object.fromEntries(themeNames.map((n) => [`ai/DESIGN.${n}.md`, designs[n]])),
  'skills/use-nfds/references/themes.md': themesRef(),
  'skills/use-nfds/references/components.md': componentsRef(),
  'site/public/llms.txt': llms(),
  'site/public/llms-full.txt': llmsFull(designs),
};
let stale = 0;
for (const [file, body] of Object.entries(outputs)) {
  const p = join(root, file);
  const same = existsSync(p) && readFileSync(p, 'utf8') === body;
  if (CHECK) {
    if (!same) (stale++, console.log(`✖ ${file} — out of date (npm run ai:docs)`));
    continue;
  }
  if (same) continue;
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, body);
  console.log(`wrote ${file}`);
}
const n = Object.keys(outputs).length;
console.log(CHECK ? `check:ai-docs — ${stale} of ${n} file(s) out of date` : `ai:docs — ${n} file(s) up to date`);
process.exit(stale ? 1 : 0);
