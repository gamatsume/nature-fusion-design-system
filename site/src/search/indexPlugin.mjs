// Search index of the docs site, made at build time (vite plugin; site/vite.config.ts).
//
//   import('virtual:nf-search-index') → { pages, tokens }
//   pages:  one per docs page of site/src/nav.ts, plus Demos and Playground
//           { path, title, aliases, lead, headings: [{ id, text }] }  (id = the h2 / h3 id of remarkHeadingIds)
//   tokens: every CSS variable of src/tokens/tokens.css, without the old names (tokenAliases)
//           { name, path, hash }  (path = the page whose table lists it, hash = that table's heading;
//           SiteSearch.tsx lands on the row, else on the heading)
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { headingSlug } from '../../remarkHeadingIds.ts';
import { parseFrontmatter, FRONTMATTER } from '../../mdxFrontmatter.ts';

const ID = 'virtual:nf-search-index';
const RESOLVED = '\0' + ID;
const siteSrc = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(siteSrc, '../..');

/** Pages that are not in nav.ts. */
const EXTRA = [
  { path: '/demos', title: 'Demos', aliases: ['デモ'] },
  { path: '/playground', title: 'Playground', aliases: ['プレイグラウンド'] },
];

/** Japanese names of pages titled in English (pages that set `aliases` in their frontmatter keep their own). */
const PAGE_ALIASES = {
  '/principles/overview': ['原則', 'デザイン原則'],
  '/principles/about': ['このサイトについて'],
  '/principles/getting-started': ['はじめに', '導入', 'インストール'],
  '/principles/accessibility': ['アクセシビリティ', 'a11y'],
  '/principles/changelog': ['変更履歴'],
  '/styles/color': ['色', 'カラー'],
  '/styles/typography': ['文字', '書体', 'フォント', 'タイポグラフィ'],
  '/styles/dimension': ['寸法', '余白', 'スペーシング', 'サイズ'],
  '/styles/shape': ['形', '角丸'],
  '/styles/light': ['光', '影', 'エレベーション'],
  '/styles/material': ['素材', 'マテリアル', 'すりガラス'],
  '/styles/motion': ['動き', 'アニメーション', 'モーション'],
  '/styles/grid': ['グリッド', '列', 'レイアウト'],
  '/styles/breakpoints': ['ブレイクポイント', '画面幅'],
  '/assets/icons': ['アイコン'],
  '/assets/logo': ['ロゴ'],
};

/**
 * Token prefix (after --nf-) → page, and the heading of its table (used when no row lists the token).
 * First match wins. Component tokens (--nf-<component>-*) fall to Dimension.
 */
const TOKEN_PAGES = [
  [/^ref-color-/, '/styles/color', 'primitive-palette-参照元'],
  [/^(color|opacity)-/, '/styles/color', 'semantic-colors'],
  [/^typescale-/, '/styles/typography', 'typescale'],
  [/^font-family-/, '/styles/typography', 'font-family'],
  [/^font-weight-/, '/styles/typography', 'font-weight'],
  [/^font-feature-/, '/styles/typography', '和欧の組み'],
  [/^letter-spacing-/, '/styles/typography', 'letter-spacing'],
  [/^ref-(font|line-height|letter-spacing)-/, '/styles/typography', 'primitive-参照元'],
  [/^shape-/, '/styles/shape', 'corner'],
  [/^ref-radius-/, '/styles/shape', 'primitive-参照元'],
  [/^light-/, '/styles/light', 'light'],
  [/^elevation-/, '/styles/light', 'elevation'],
  [/^material-/, '/styles/material', 'material'],
  [/^motion-/, '/styles/motion', 'motion'],
  [/^ref-duration-/, '/styles/motion', 'duration'],
  [/^ref-easing-/, '/styles/motion', 'easing'],
  [/^grid-/, '/styles/grid', 'トークン'],
  [/^space-component-/, '/styles/dimension', 'component-space'],
  [/^space-/, '/styles/dimension', 'layout-space'],
  [/^size-/, '/styles/dimension', 'size'],
  [/^layer-/, '/styles/dimension', 'layer'],
  [/^ref-dimension-/, '/styles/dimension', 'primitive'],
  [/^/, '/styles/dimension', 'component'],
];

/** Heading text as remarkHeadingIds reads it: markdown marks and link targets dropped. */
const headingText = (md) =>
  md
    .replace(/\s+\{#[^}]*\}\s*$/, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__|\*|_)(\S[^*_]*?)\1/g, '$2')
    .replace(/<[^>]+>/g, '')
    .trim();

function readPage(file) {
  const src = readFileSync(file, 'utf8');
  const fm = parseFrontmatter(src);
  const body = fm ? src.slice(src.match(FRONTMATTER)[0].length) : src;
  const headings = [];
  const seen = new Map();
  let fence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (fence) continue;
    const m = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    const text = headingText(m[2]);
    const base = headingSlug(text);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    headings.push({ id: n === 1 ? base : `${base}-${n}`, text });
  }
  const lead = body.match(/<PageHeader[^>]*\blead="([^"]*)"/)?.[1] ?? '';
  const aliases = Array.isArray(fm?.data.aliases) ? fm.data.aliases.map(String) : [];
  return { headings, lead, aliases };
}

function buildIndex(watch) {
  const navFile = join(siteSrc, 'nav.ts');
  watch(navFile);
  const nav = readFileSync(navFile, 'utf8');
  const pages = [];
  for (const m of nav.matchAll(/\{ path: '(\/[^']*)', title: '([^']*)', load: \(\) => import\('\.\/([^']+\.mdx)'\)/g)) {
    const file = join(siteSrc, m[3]);
    watch(file);
    const page = readPage(file);
    pages.push({ path: m[1], title: m[2], ...page, aliases: [...page.aliases, ...(PAGE_ALIASES[m[1]] ?? [])] });
  }
  for (const e of EXTRA) pages.push({ ...e, lead: '', headings: [] });

  const css = readFileSync(join(repo, 'src/tokens/tokens.css'), 'utf8');
  const ts = readFileSync(join(repo, 'src/tokens/tokens.ts'), 'utf8');
  const aliases = ts.match(/export const tokenAliases = (\[[\s\S]*?\]) as const/);
  const old = new Set(aliases ? JSON.parse(aliases[1]).map((a) => a.old) : []);
  const names = [...new Set([...css.matchAll(/^\s*(--nf-[a-z0-9-]+)\s*:/gm)].map((m) => m[1]))].filter((n) => !old.has(n)).sort();
  const tokens = names.map((name) => {
    const key = name.slice('--nf-'.length);
    const [, path, hash] = TOKEN_PAGES.find(([re]) => re.test(key));
    return { name, path, hash };
  });
  return { pages, tokens };
}

export default function searchIndex() {
  return {
    name: 'nf-search-index',
    resolveId: (id) => (id === ID ? RESOLVED : null),
    load(id) {
      if (id !== RESOLVED) return null;
      return `export default ${JSON.stringify(buildIndex((f) => this.addWatchFile(f)))};`;
    },
    // dev: an edited page, nav.ts or tokens rebuild the index
    handleHotUpdate({ file, server }) {
      if (!/\.mdx$|nav\.ts$|tokens\.(css|ts)$/.test(file)) return;
      const mod = server.moduleGraph.getModuleById(RESOLVED);
      if (mod) server.moduleGraph.invalidateModule(mod);
    },
  };
}
