// Icons come only from src/icons. Run: npm run check:icons
// 1. Inline <svg> outside src/icons: only the files below, with the number of <svg> each may hold.
// 2. stroke-width outside src/icons: only the files below (drawings, not icons).
// 3. Icon stroke widths: the table in src/icons/Icon.tsx only; glyphs never set one.
// 4. Every glyph in src/icons/glyphs is exported from src/icons/index.ts.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOTS = ['src', 'site/src'];
const EXT = /\.(tsx?|jsx?|mdx|css)$/;
const ICONS = 'src/icons/';

/** Drawings that are not icons. svg = number of inline <svg> allowed; stroke = may set stroke-width. */
const ALLOW = {
  'src/effects/intro.ts': { kind: 'Effect の描画', svg: 1 },
  'src/effects/material/noise.ts': { kind: 'Effect の描画（霧の模様）', svg: 1 },
  'src/effects/material/Material.stories.tsx': { kind: 'デモの絵', svg: 1 },
  'site/src/docs/mistEffects.tsx': { kind: 'デモの絵（霧の情景・窓の外の枝）', svg: 1, stroke: true },
  'src/components/Chart/Sparkline.tsx': { kind: 'Chart', svg: 1 },
  'src/components/Chart/Chart.css': { kind: 'Chart', stroke: true },
  'src/components/Footer/Footer.tsx': { kind: '装飾（Footer の波）', svg: 1 },
  'src/components/Footer/Footer.css': { kind: '装飾（Footer の波）', stroke: true },
  'src/components/Utakata/Utakata.tsx': { kind: 'フィルターの定義（Utakata の溶け合い）', svg: 1 },
  'src/components/Card/Card.stories.tsx': { kind: 'デモの絵', svg: 1 },
  'src/components/Hero/Hero.stories.tsx': { kind: 'デモの絵', svg: 1 },
  'src/components/Media/Media.stories.tsx': { kind: 'デモの絵', svg: 1 },
  'site/src/docs/samples.tsx': { kind: 'デモの絵', svg: 2 },
  'site/src/docs/icons.tsx': { kind: '図（グリッド・キーライン）', svg: 1, stroke: true },
  'site/src/pages/components/media.mdx': { kind: 'デモの絵（コード例）', svg: 2 },
  'site/src/demos/DemoImage.tsx': { kind: 'デモの絵', svg: 1, stroke: true },
  'site/src/demos/whale-song/TopPage.tsx': { kind: 'デモの絵', svg: 4 },
  'site/src/demos/whale-song/AboutPage.tsx': { kind: 'デモの絵', svg: 1 },
  'site/src/demos/demos.css': { kind: 'デモの絵', stroke: true },
  'site/src/demos/Kikyo.tsx': { kind: 'ロゴ（デモの印）', svg: 1 },
  'site/src/demos/Hidamari.tsx': { kind: 'ロゴ（デモの印）', svg: 1 },
};

/** Number of kinds of icon stroke width (Icons page: 1.5 / 2 / 2.5). */
const STROKE_KINDS = [1.5, 2, 2.5];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : EXT.test(p) ? [p] : [];
  });

const errors = [];
const files = ROOTS.flatMap(walk).map((f) => relative('.', f).split('\\').join('/'));
const svgCount = (text) => (text.match(/<svg[\s>]/g) ?? []).length;
const STROKE_RE = /stroke-width\s*[:=]|strokeWidth\s*[=:]/;

let allowedSvg = 0;
for (const f of files) {
  if (f.startsWith(ICONS)) continue;
  const text = readFileSync(f, 'utf8');
  const allow = ALLOW[f];
  const n = svgCount(text);
  if (n > (allow?.svg ?? 0)) errors.push(`${f}: アイコンの仕組みの外の <svg> ${n} 個（許可 ${allow?.svg ?? 0}）。src/icons のアイコンを使う`);
  else allowedSvg += n;
  if (!allow?.stroke) {
    text.split('\n').forEach((line, i) => {
      if (STROKE_RE.test(line)) errors.push(`${f}:${i + 1}: stroke-width はアイコンの枠（src/icons/Icon.tsx）だけが決める`);
    });
  }
}
for (const [f, a] of Object.entries(ALLOW)) {
  if (!existsSync(f)) errors.push(`${f}: 許可リストにあるが、ファイルがない`);
  else if (a.svg && svgCount(readFileSync(f, 'utf8')) < a.svg) errors.push(`${f}: <svg> が許可の数より少ない。許可リストの数を減らす`);
}

// stroke table
const iconSrc = readFileSync(`${ICONS}Icon.tsx`, 'utf8');
const table = iconSrc.match(/iconStroke[^=]*=\s*\{([\s\S]*?)\n\};/)?.[1] ?? '';
const values = [...table.matchAll(/(?:regular|semibold):\s*([\d.]+)/g)].map((m) => Number(m[1]));
const kinds = [...new Set(values)].sort((a, b) => a - b);
if (values.length !== 6) errors.push(`${ICONS}Icon.tsx: iconStroke の表が読めない（3 大きさ × 2 太さ）`);
if (kinds.join() !== STROKE_KINDS.join()) errors.push(`${ICONS}Icon.tsx: 線の太さ ${kinds.join(' / ')}。規則は ${STROKE_KINDS.join(' / ')}`);
if ((iconSrc.match(/strokeWidth=/g) ?? []).length !== 1)
  errors.push(`${ICONS}Icon.tsx: strokeWidth は枠の <svg> に1か所だけ`);

// glyphs
const index = readFileSync(`${ICONS}index.ts`, 'utf8');
const glyphs = readdirSync(`${ICONS}glyphs`).filter((f) => f.endsWith('.ts'));
for (const g of glyphs) {
  const name = g.replace(/\.ts$/, '');
  const text = readFileSync(`${ICONS}glyphs/${g}`, 'utf8');
  if (/stroke/i.test(text.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, ''))) errors.push(`${ICONS}glyphs/${g}: 定義に線の指定を書かない`);
  if (!text.includes(`name: '${name}'`)) errors.push(`${ICONS}glyphs/${g}: name がファイル名と違う`);
  if (!index.includes(`'./glyphs/${name}'`)) errors.push(`${ICONS}glyphs/${g}: index.ts から export していない`);
}

if (errors.length) {
  for (const e of errors) console.log(`✖ ${e}`);
  console.log(`\n${errors.length} 件`);
  process.exit(1);
}
console.log(
  `✔ アイコン ${glyphs.length} 個 / 線の太さ ${kinds.length} 種（${kinds.join(' / ')}）/ 仕組みの外の <svg> は許可リストの ${allowedSvg} 個だけ（${Object.keys(ALLOW).length} ファイル）`,
);
