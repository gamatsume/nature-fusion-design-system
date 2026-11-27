// Mechanical checks for WRITING_RULES.md. Judgement calls (R1–R9) are left to the doc-checker agent.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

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
  join(root, 'site/src/devtools/README.md'),
];

const BANNED = [
  [/クリックすると|タップすると/, 'R1 操作方法の案内'],
  [/できます|ことができ/, 'R1 操作方法・可能性の説明'],
  [/しやすく|やすくなり|便利/, 'R2 効果・メリットの説明'],
  [/なっています/, 'R2 説明的な言い回し'],
  [/しましょう|してください/, 'R1 誘導'],
  [/予定です|ここにまとめ|今後追加/, 'R8 準備中の説明'],
  [/です[。）)]|ます[。）)]|です$|ます$/, 'R5 です・ます'],
];
const LEAD_MAX = 30;
const SENTENCE_MAX = 60;

let errors = 0;
let warnings = 0;
const report = (level, file, line, msg, text) => {
  level === 'error' ? errors++ : warnings++;
  console.log(`${level === 'error' ? '✖' : '⚠'} ${relative(root, file)}:${line}  ${msg}\n    ${text.trim().slice(0, 100)}`);
};

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  const isCode = file.endsWith('.ts') || file.endsWith('.tsx');
  let inFence = false;
  let inTemplate = false;

  lines.forEach((raw, i) => {
    const n = i + 1;
    if (/^\s*```/.test(raw)) { inFence = !inFence; return; }
    if (inFence) return;
    // code={`...`} and export const x = `...` blocks in MDX
    if (inTemplate) { if (raw.includes('`')) inTemplate = false; return; }
    if (/=\s*\{?`[^`]*$/.test(raw)) { inTemplate = true; return; }
    if (/^\s*import /.test(raw)) return;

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

    if (!isExampleJsx) for (const [re, label] of BANNED) if (re.test(text)) report('error', file, n, label, raw);

    const lead = raw.match(/lead="([^"]*)"/);
    if (lead && [...lead[1]].length > LEAD_MAX)
      report('error', file, n, `R4 リード文 ${[...lead[1]].length}字（${LEAD_MAX}字以内）`, lead[1]);

    if (/^\s*\|/.test(raw)) return; // table rows
    if (/^\s*<[A-Z]\w*\s[^>]*=/.test(raw) && !/>[^<]+</.test(raw)) return; // component tags (lead checked above)
    const sentences = text.split(/(?<=。)/).map((s) => s.trim()).filter(Boolean);
    for (const s of sentences)
      if ([...s.replace(/<[^>]+>|\*\*|\[|\]\([^)]*\)/g, '')].length > SENTENCE_MAX)
        report('warn', file, n, `R6 1文${SENTENCE_MAX}字超`, s);
    if (!isCode && sentences.filter((s) => s.endsWith('。')).length > 2)
      report('warn', file, n, 'R6 1段落3文以上', raw);
  });
}

console.log(`\nlint:docs — ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
