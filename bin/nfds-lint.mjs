#!/usr/bin/env node
// nfds-lint — checks CSS and TSX that use Nature Fusion Design System tokens. No dependencies.
//
//   npx nfds-lint [paths…]   (default: src)   files: .css .scss .tsx .jsx
//   --summary                print the counts only
//   --allow-px 36,44,48      px values (absolute) allowed in px-space: touch targets, control heights
//   --prefer-rhythm          also warn on space-step (page CSS; off by default)
//   --help
// Config: nfds-lint.json in the current directory: { "allowPx": [44, 48], "preferRhythm": true } (merged with the options).
//
// Rules
//   raw-color      #hex / rgb() / hsl() / oklch() / lab() / lch() / hwb() → var(--nf-color-*) (not in mask / mask-image)
//   px-space       margin / padding / gap / border-radius in px → --nf-space-* / --nf-shape-*
//                  allowed: 0–2px (lines), allowPx, and px in calc() / min() / max() / clamp() with var(--…) or lh / em
//   ref-token      --nf-ref-* (primitives) → semantic --nf-*
//   transition-all transition: all → list the properties
//   hover-media    :hover outside @media (hover: hover) (CSS)
//   disable-reason a disable comment without a reason
//   space-step     (warning, with --prefer-rhythm) margin / padding / gap = var(--nf-space-<step>) → the relation: --nf-rhythm-*
//                  or a container's gap (Stack / Section / Prose). For the CSS of pages; --nf-space-component-* is not a step
//
// Exception: a comment on the line before, with a reason:
//   /* nfds-lint-disable-next-line ロゴの色（ブランドの指定） */
//   // nfds-lint-disable-next-line 理由
// Skipped: node_modules, dist, build, .git, and files whose first line says "do not edit" / "@generated".
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const HELP = `nfds-lint [paths…] [--summary] [--allow-px 36,44,48] [--prefer-rhythm]

  paths         files or directories (default: src). .css .scss .tsx .jsx
  --summary     print the counts only
  --allow-px    px values (absolute) allowed in margin / padding / gap / border-radius
  --prefer-rhythm  warn on var(--nf-space-<step>) in margin / padding / gap (space-step; for page CSS)
  --help        this text

Config: nfds-lint.json { "allowPx": [44, 48], "preferRhythm": true }. Exception: nfds-lint-disable-next-line <reason> on the line before.
Exit: 0 = no problem (warnings do not count), 1 = problems, 2 = bad usage or path not found.
Rules: raw-color, px-space, ref-token, transition-all, hover-media (CSS), disable-reason. Warning: space-step (--prefer-rhythm).`;
const fail = (msg) => {
  console.error(`nfds-lint: ${msg}\n\n${HELP}`);
  process.exit(2);
};
const parsePx = (list, where) =>
  list.map((v) => {
    const n = Number(String(v).trim().replace(/px$/, ''));
    if (!Number.isFinite(n)) fail(`${where}: not a number: ${v}`);
    return Math.abs(n);
  });

const args = process.argv.slice(2);
let summaryOnly = false;
let preferRhythm = false;
const targets = [];
const allowPx = new Set([0, 1, 2]);
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--help' || a === '-h') (console.log(HELP), process.exit(0));
  else if (a === '--summary') summaryOnly = true;
  else if (a === '--prefer-rhythm') preferRhythm = true;
  else if (a === '--allow-px' || a.startsWith('--allow-px=')) {
    const v = a.includes('=') ? a.slice(a.indexOf('=') + 1) : args[++i];
    if (!v) fail('--allow-px needs values (e.g. --allow-px 44,48)');
    for (const n of parsePx(v.split(','), '--allow-px')) allowPx.add(n);
  } else if (a.startsWith('-')) fail(`unknown option ${a}`);
  else targets.push(a);
}
if (!targets.length) targets.push('src');
try {
  const cfg = JSON.parse(readFileSync('nfds-lint.json', 'utf8'));
  if (cfg.allowPx !== undefined) {
    if (!Array.isArray(cfg.allowPx)) fail('nfds-lint.json: allowPx must be an array of numbers');
    for (const n of parsePx(cfg.allowPx, 'nfds-lint.json allowPx')) allowPx.add(n);
  }
  if (cfg.preferRhythm !== undefined) {
    if (typeof cfg.preferRhythm !== 'boolean') fail('nfds-lint.json: preferRhythm must be true or false');
    preferRhythm ||= cfg.preferRhythm;
  }
} catch (e) {
  if (e.code !== 'ENOENT') fail(`nfds-lint.json: ${e.message}`);
}
const pxAllowed = (n) => allowPx.has(Math.abs(Number(n)));

const EXT = new Set(['.css', '.scss', '.tsx', '.jsx']);
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.git', '.next', 'storybook-static', 'coverage']);
const walk = (p) => {
  let st;
  try {
    st = statSync(p);
  } catch {
    console.error(`nfds-lint: not found: ${p}`);
    process.exitCode = 2;
    return [];
  }
  if (st.isFile()) return EXT.has(extname(p)) ? [p] : [];
  return readdirSync(p).flatMap((f) => (SKIP_DIRS.has(f) ? [] : walk(join(p, f))));
};

const HEX = /(?<![\w&$#-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const COLOR_FN = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g;
const SPACE_PROP = /^(?:margin|padding|gap|row-gap|column-gap|grid-gap|scroll-margin|scroll-padding)(?:-[a-z-]+)?$|^border(?:-[a-z]+)*-radius$/;
const PX = /(?<![\w.-])(-?\d*\.?\d+)px\b/g;
const REF = /--nf-ref-[\w-]+/g;
const STEP = /var\(\s*--nf-space-(?:[234]?xs|s|m|l|[234]?xl)(?![\w-])/g;
const STEP_PROP = /^(?:margin|padding|gap|row-gap|column-gap)(?:-[a-z-]+)?$/;
const STEP_MSG = (prop, v) => `${prop}: ${v}) → 関係で選ぶ：--nf-rhythm-*（tight / group / lead / section）か Stack・Section・Prose の gap`;
const DISABLE = /nfds-lint-disable-next-line\b(.*)$/;

/** Disable comments → lines they cover; a missing reason is itself a finding. */
const disables = (lines, report) => {
  const off = new Set();
  lines.forEach((line, i) => {
    const m = line.match(DISABLE);
    if (!m) return;
    const reason = m[1].replace(/\*\/\}?\s*$/, '').trim();
    if (!reason) report(i + 1, line.indexOf('nfds-lint') + 1, 'disable-reason', '例外の理由がない（nfds-lint-disable-next-line 理由）');
    else off.add(i + 2);
  });
  return off;
};

const lineCol = (src, index) => {
  const before = src.slice(0, index);
  const line = before.split('\n').length;
  return [line, index - before.lastIndexOf('\n')];
};

/** Comments → spaces (newlines kept), so indexes and lines stay. */
const blankComments = (src, lineComments) =>
  src.replace(lineComments ? /\/\*[\s\S]*?\*\/|(?<![:'"`\w])\/\/[^\n]*/g : /\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

/** A px inside a function that also uses a token or the text's size (calc(var(--nf-…) - 1px), max(0px, (44px - 1lh) / 2)): derived, not a raw choice. */
const inTokenMath = (value, index) => {
  let depth = 0;
  let open = -1;
  for (let i = 0; i < index; i++) {
    if (value[i] === '(') (depth++ === 0 && (open = i));
    else if (value[i] === ')') depth--;
  }
  if (depth <= 0) return false;
  let end = index;
  for (let d = depth; end < value.length && d > 0; end++) {
    if (value[end] === '(') d++;
    else if (value[end] === ')') d--;
  }
  return /var\(--|\d(?:lh|r?em)\b/.test(value.slice(open, end));
};

function lintCss(src, report) {
  const code = blankComments(src, false);
  const at = (i, rule, msg) => report(...lineCol(src, i), rule, msg);
  const checkDecl = (start, text) => {
    const colon = text.indexOf(':');
    if (colon < 0 || text.trim().startsWith('@')) return;
    const prop = text.slice(0, colon).trim().toLowerCase();
    const value = text.slice(colon + 1).replace(/(["'])(?:\\.|(?!\1).)*\1/g, (m) => ' '.repeat(m.length)); // strings: content, not values
    const v0 = start + colon + 1;
    for (const m of text.matchAll(REF)) at(start + m.index, 'ref-token', `${m[0]}（primitive）→ semantic の --nf-*`);
    const isMask = /^(?:-webkit-)?mask(?:-image)?$/.test(prop); // a mask reads alpha only, not a colour choice
    if (!isMask) for (const m of value.matchAll(HEX)) if (!/url\(\s*$/.test(value.slice(0, m.index))) at(v0 + m.index, 'raw-color', `直の色 ${m[0]} → var(--nf-color-*)`);
    for (const m of isMask ? [] : value.matchAll(COLOR_FN)) {
      const before = value.slice(0, m.index);
      if (/\bin\s*$/.test(before)) continue; // color-mix(in oklch, …)
      if (/^\s*from\s+var\(/.test(value.slice(m.index + m[0].length))) continue; // relative color from a token
      at(v0 + m.index, 'raw-color', `直の色 ${m[0]}…) → var(--nf-color-*)`);
    }
    if (SPACE_PROP.test(prop))
      for (const m of value.matchAll(PX)) if (!pxAllowed(m[1]) && !inTokenMath(value, m.index)) at(v0 + m.index, 'px-space', `${prop}: ${m[0]} → --nf-space-* / --nf-shape-*`);
    if (preferRhythm && STEP_PROP.test(prop)) for (const m of value.matchAll(STEP)) at(v0 + m.index, 'space-step', STEP_MSG(prop, m[0]));
    if ((prop === 'transition' || prop === 'transition-property') && /(?:^|,)\s*all\b/.test(value))
      at(v0 + value.search(/\ball\b/), 'transition-all', 'transition: all → プロパティを並べる');
  };
  const stack = [];
  let start = 0;
  let quote = null;
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      continue;
    }
    if (c === '{') {
      const prelude = code.slice(start, i);
      const p = prelude.trim();
      const parentHover = stack.at(-1)?.hover ?? false;
      const isMedia = /^@media\b/i.test(p);
      const hover = parentHover || (isMedia && /\(\s*(?:any-)?hover\s*:\s*hover\s*\)/i.test(p) && !/\bnot\b/i.test(p));
      if (!p.startsWith('@') && !hover)
        for (const m of prelude.matchAll(/:hover\b/g)) at(start + m.index, 'hover-media', ':hover → @media (hover: hover) { … } の中');
      stack.push({ hover });
      start = i + 1;
    } else if (c === ';' || c === '}') {
      checkDecl(start, code.slice(start, i));
      if (c === '}') stack.pop();
      start = i + 1;
    }
  }
}

// style={{ padding: 12 }} / { borderRadius: '8px' }  and  `padding: 12px` in a CSS string
const JS_SPACE = /\b((?:margin|padding|scrollMargin|scrollPadding)(?:Top|Right|Bottom|Left|Inline|Block|InlineStart|InlineEnd|BlockStart|BlockEnd)?|gap|rowGap|columnGap|borderRadius|border(?:Top|Bottom|Start|End)(?:Left|Right|Start|End)Radius)\s*:\s*(?:(-?\d+(?:\.\d+)?)(?![\w.%'"`])|['"`]([^'"`]*))/g;
const CSS_SPACE = /(?<![\w-])((?:margin|padding|scroll-margin|scroll-padding)(?:-[a-z-]+)?|gap|row-gap|column-gap|border(?:-[a-z]+)*-radius)\s*:\s*([^;'"`}]*)/g;
function lintTsx(src, report) {
  const code = blankComments(src, true);
  code.split('\n').forEach((line, i) => {
    const n = i + 1;
    const r = (idx, rule, msg) => report(n, idx + 1, rule, msg);
    for (const m of line.matchAll(REF)) r(m.index, 'ref-token', `${m[0]}（primitive）→ semantic の --nf-*`);
    // colors only inside strings / templates, not in href / id / key
    for (const m of line.matchAll(HEX)) {
      const before = line.slice(0, m.index);
      if (!/['"`(\s,:]$/.test(before)) continue;
      if (/\b(?:href|to|id|htmlFor|key|aria-[\w-]+|hash)\s*[=:]\s*\{?\s*['"`]?$/.test(before)) continue;
      if (/url\(\s*$/.test(before)) continue;
      if ((before.match(/['"`]/g) ?? []).length % 2 === 0 && !/`[^`]*$/.test(before)) continue; // not in a string
      r(m.index, 'raw-color', `直の色 ${m[0]} → var(--nf-color-*)`);
    }
    for (const m of line.matchAll(COLOR_FN)) {
      if (/\bin\s*$/.test(line.slice(0, m.index))) continue;
      r(m.index, 'raw-color', `直の色 ${m[0]}…) → var(--nf-color-*)`);
    }
    for (const m of line.matchAll(JS_SPACE)) {
      const [, prop, num, str] = m;
      const values = num !== undefined ? [Number(num)] : [...(str ?? '').matchAll(PX)].map((x) => Number(x[1]));
      if (values.some((v) => !pxAllowed(v))) r(m.index, 'px-space', `${prop}: ${num ?? str.trim()} → --nf-space-* / --nf-shape-*`);
    }
    for (const m of line.matchAll(CSS_SPACE)) {
      const big = [...m[2].matchAll(PX)].find((x) => !pxAllowed(x[1]) && !inTokenMath(m[2], x.index));
      if (big) r(m.index, 'px-space', `${m[1]}: ${big[0]} → --nf-space-* / --nf-shape-*`);
    }
    if (preferRhythm)
      for (const m of line.matchAll(/\b((?:margin|padding)(?:[A-Z][a-zA-Z]*|-[a-z-]+)?|gap|rowGap|columnGap|row-gap|column-gap)\s*:\s*['"`]?([^;'"`}]*)/g))
        for (const x of m[2].matchAll(STEP)) r(m.index, 'space-step', STEP_MSG(m[1], x[0]));
    for (const m of line.matchAll(/\btransition(?:Property|-property)?\s*:\s*['"`]?\s*all\b/g)) r(m.index, 'transition-all', 'transition: all → プロパティを並べる');
  });
}

const files = targets.flatMap(walk);
const findings = [];
let checked = 0;
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  if (/do not edit|@generated/i.test(src.split('\n', 1)[0])) continue;
  checked++;
  const raw = [];
  const report = (line, col, rule, msg) => raw.push({ line, col, rule, msg });
  const off = disables(src.split('\n'), report);
  (extname(file) === '.css' || extname(file) === '.scss' ? lintCss : lintTsx)(src, report);
  for (const f of raw) if (f.rule === 'disable-reason' || !off.has(f.line)) findings.push({ file: relative(process.cwd(), file), ...f });
}

const WARN = new Set(['space-step']);
findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.col - b.col);
if (!summaryOnly) for (const f of findings) console.log(`${f.file}:${f.line}:${f.col}  ${WARN.has(f.rule) ? 'warning ' : ''}${f.rule}  ${f.msg}`);
const warnings = findings.filter((f) => WARN.has(f.rule)).length;
const problems = findings.length - warnings;
const byRule = Object.entries(findings.reduce((o, f) => ((o[f.rule] = (o[f.rule] ?? 0) + 1), o), {}));
const nFiles = new Set(findings.map((f) => f.file)).size;
console.log(`${summaryOnly ? '' : '\n'}nfds-lint — ${problems} problem(s)${warnings ? `, ${warnings} warning(s)` : ''} in ${nFiles} of ${checked} file(s)${byRule.length ? `（${byRule.map(([k, v]) => `${k} ${v}`).join('・')}）` : ''}`);
if (problems) process.exitCode = 1;
