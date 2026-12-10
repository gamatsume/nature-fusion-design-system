// Mechanical checks for WRITING_RULES.md. Judgement calls (R1–R11) are left to the doc-checker agent.
//
// Exception areas (WRITING_RULES.md「例外の場所」):
//   narrative  frontmatter `voice: narrative` (only NARRATIVE_PAGES) → R2 / R5 / R6 not flagged
//   rationale  on Theme・Effect・Motion・Material pages: inside <ObservationNote>…</ObservationNote> or the section under a「由来」heading;
//              the section under a「原則」heading on a Style page or a field overview;
//              the section under a「根拠」heading on a component page → R2 not flagged
// Headings: no「問い」and no question headings (R11), everywhere.
// AI-ish copy (A1 virtue words, A2 more than two「ではなく」per page) is a warning everywhere.
// Outside them every rule applies. The cases in lint-docs-cases.mjs run first (inside / outside each area).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cases } from './lint-docs-cases.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Pages that may set `voice: narrative` (About・原則). */
const NARRATIVE_PAGES = [/(^|\/)principles\/about\.mdx$/, /(^|\/)principles\/overview\.mdx$/];
/** Pages whose「原則」section is a rationale area (Style・アイコン・Effects / Components / Dashboard / Themes の overview・Assets・Guidelines). Demos: DemosIndex.tsx, not linted. */
const STYLE_PAGES = [
  /(^|\/)styles\/[^/]+\.mdx$/,
  /(^|\/)icons\.mdx$/,
  /(^|\/)(effects|components|dashboard|themes)\/overview\.mdx$/,
  /(^|\/)assets\/logo\.mdx$/,
  /(^|\/)guides\/[^/]+\.mdx$/,
];
/** Component pages: the「根拠」section is a rationale area. */
const COMPONENT_PAGES = [/(^|\/)(components|dashboard|ocean)\/(?!overview\.mdx$)[^/]+\.mdx$/];
/** Pages where an observation note /「由来」section is a rationale area (Theme・Effect・Motion・Material). Elsewhere it is not. */
const ORIGIN_PAGES = [/(^|\/)themes\/[^/]+\.mdx$/, /(^|\/)effects\/[^/]+\.mdx$/, /(^|\/)styles\/(motion|material)\.mdx$/];

const BANNED = [
  [/クリックすると|タップすると/, 'R1', '操作方法の案内'],
  [/できます|ことができ/, 'R1', '操作方法・可能性の説明'],
  [/しやすく|やすくなり|便利/, 'R2', '効果・メリットの説明'],
  [/なっています/, 'R2', '説明的な言い回し'],
  [/しましょう|してください/, 'R1', '誘導'],
  [/予定です|ここにまとめ|今後追加/, 'R8', '準備中の説明'],
  [/です[。）)]|ます[。）)]|です$|ます$/, 'R5', 'です・ます'],
];
/** AI-ish copy (WRITING_RULES.md「AIっぽさ（文）」). Warnings only. */
const VIRTUE = /シームレス|直感的|洗練|革新的|圧倒的|最先端|唯一無二|次世代|ワンランク上|パワフル|ストレスフリー/;
const CONTRAST = /ではなく|というより/g;
const CONTRAST_MAX = 2; // per page
const LEAD_MAX = 30;
const SENTENCE_MAX = 60;

/** `voice` etc. from a leading `---` block (same format as site/mdxFrontmatter.ts). */
const frontmatterOf = (src) => {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return { data: {}, lines: 0 };
  const data = Object.fromEntries(
    m[1].split(/\r?\n/).map((l) => l.match(/^([\w-]+):\s*(.*)$/)).filter(Boolean).map((kv) => [kv[1], kv[2].trim()]),
  );
  return { data, lines: m[0].split('\n').length - 1 };
};

/** Findings of one file: { level: 'error' | 'warn', line, msg, text }. `file` = path relative to the repo. */
export function lintSource(file, src) {
  const out = [];
  const report = (level, line, msg, text) => out.push({ level, line, msg, text });
  const lines = src.split('\n');
  const isCode = file.endsWith('.ts') || file.endsWith('.tsx');

  const fm = isCode ? { data: {}, lines: 0 } : frontmatterOf(src);
  const narrativePage = NARRATIVE_PAGES.some((re) => re.test(file));
  if (fm.data.voice === 'narrative' && !narrativePage)
    report('error', 1, 'voice: narrative は About・原則のページだけ', `voice: ${fm.data.voice}`);
  const narrative = fm.data.voice === 'narrative' && narrativePage;
  const isStyle = STYLE_PAGES.some((re) => re.test(file));
  const isOrigin = ORIGIN_PAGES.some((re) => re.test(file));
  const isComponent = COMPONENT_PAGES.some((re) => re.test(file));

  let inFence = false;
  let inTemplate = false;
  let inNote = false; // <ObservationNote>
  let rationaleDepth = 0; // heading level of the open「由来」/「原則」section (0 = none)
  let contrasts = 0; // 「ではなく」「というより」 so far

  lines.forEach((raw, i) => {
    const n = i + 1;
    if (i < fm.lines) return;
    if (/^\s*```/.test(raw)) { inFence = !inFence; return; }
    if (inFence) return;
    // code={`...`} and export const x = `...` blocks in MDX
    if (inTemplate) { if (raw.includes('`')) inTemplate = false; return; }
    if (/=\s*\{?`[^`]*$/.test(raw)) { inTemplate = true; return; }
    if (/^\s*import /.test(raw)) return;

    if (!isCode) {
      if (/<ObservationNote\b[^>]*[^/]>|<ObservationNote>/.test(raw)) inNote = true;
      if (/<\/ObservationNote>/.test(raw)) { inNote = false; return; }
      const h = raw.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (h) {
        const depth = h[1].length;
        if (rationaleDepth && depth <= rationaleDepth) rationaleDepth = 0;
        if ((isOrigin && h[2] === '由来') || (isStyle && h[2] === '原則') || (isComponent && h[2] === '根拠')) rationaleDepth = depth;
        if (h[2] === '問い' || /[？?]$/.test(h[2])) report('error', n, 'R11 問いの見出し（使う人に向けた名前に）', raw);
      }
    }
    const rationale = (isOrigin && inNote) || rationaleDepth > 0;
    const skip = new Set([...(rationale || narrative ? ['R2'] : []), ...(narrative ? ['R5', 'R6'] : [])]);

    // In .ts/.tsx only check string literals and JSX text
    let text = raw;
    if (isCode) {
      const strings = [...raw.matchAll(/'([^']*[぀-ヿ一-鿿][^']*)'|>([^<>{}]*[぀-ヿ一-鿿][^<>{}]*)</g)];
      if (!strings.length) return;
      text = strings.map((m) => m[1] ?? m[2]).join(' / ');
    }
    text = text.replace(/`[^`]*`/g, '').replace(/「[^」]*」/g, ''); // code, quoted UI copy
    // Example markup inside <Preview> etc. is UI copy, not prose. Prose props are checked separately.
    const isExampleJsx = !isCode && /^\s*<\/?[A-Z]/.test(raw) && !/^\s*<(PageHeader|DoDont)\b/.test(raw);

    if (!isExampleJsx) {
      for (const [re, rule, label] of BANNED) if (!skip.has(rule) && re.test(text)) report('error', n, `${rule} ${label}`, raw);
      if (VIRTUE.test(text)) report('warn', n, 'A1 徳の言葉（値・手順に）', raw);
      const c = (text.match(CONTRAST) ?? []).length;
      if (c && contrasts <= CONTRAST_MAX && contrasts + c > CONTRAST_MAX)
        report('warn', n, `A2 「ではなく」${CONTRAST_MAX + 1}回目（1ページ${CONTRAST_MAX}回まで）`, raw);
      contrasts += c;
    }

    const lead = raw.match(/lead="([^"]*)"/);
    if (lead && [...lead[1]].length > LEAD_MAX)
      report('error', n, `R4 リード文 ${[...lead[1]].length}字（${LEAD_MAX}字以内）`, lead[1]);

    if (skip.has('R6')) return;
    if (/^\s*\|/.test(raw)) return; // table rows
    if (/^\s*<[A-Z]\w*\s[^>]*=/.test(raw) && !/>[^<]+</.test(raw)) return; // component tags (lead checked above)
    const sentences = text.split(/(?<=。)/).map((s) => s.trim()).filter(Boolean);
    for (const s of sentences)
      if ([...s.replace(/<[^>]+>|\*\*|\[|\]\([^)]*\)/g, '')].length > SENTENCE_MAX)
        report('warn', n, `R6 1文${SENTENCE_MAX}字超`, s);
    if (!isCode && sentences.filter((s) => s.endsWith('。')).length > 2) report('warn', n, 'R6 1段落3文以上', raw);
  });
  return out;
}

/* ---------- self-test: each exception, inside and outside ---------- */

let testFailures = 0;
for (const c of cases) {
  const got = lintSource(c.file, c.src).map((f) => f.msg.split(' ')[0]).sort();
  const want = [...c.expect].sort();
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    testFailures++;
    console.log(`✖ self-test「${c.name}」: 期待 [${want.join(', ')}] / 結果 [${got.join(', ')}]`);
  }
}
console.log(`lint:docs self-test — ${cases.length - testFailures}/${cases.length} OK\n`);

/* ---------- the docs ---------- */

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = [
  ...walk(join(root, 'site/src/pages')).filter((f) => f.endsWith('.mdx')),
  join(root, 'site/src/nav.ts'),
  join(root, 'site/src/Home.tsx'),
  join(root, 'README.md'),
  join(root, 'CHANGELOG.md'),
  join(root, 'site/src/devtools/README.md'),
];

let errors = 0;
let warnings = 0;
for (const file of files) {
  const rel = relative(root, file);
  for (const f of lintSource(rel, readFileSync(file, 'utf8'))) {
    f.level === 'error' ? errors++ : warnings++;
    console.log(`${f.level === 'error' ? '✖' : '⚠'} ${rel}:${f.line}  ${f.msg}\n    ${f.text.trim().slice(0, 100)}`);
  }
}

console.log(`\nlint:docs — ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors || testFailures ? 1 : 0);
