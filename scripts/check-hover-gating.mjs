// Fails when a :hover rule is not inside @media (hover: hover) (P-B): on touch a tap leaves the hover colour behind.
//
//   Files:      src/components/**/*.css and site/src/**/*.css.
//   Rule:       every rule whose selector has :hover (CSS nesting included: `&:hover` inside a rule) must have an
//               ancestor @media whose query has (hover: hover) or (any-hover: hover) and no `not` (as nfds-lint).
//               `@media (hover: hover) and (pointer: fine)` passes; `@media not all and (hover: hover)` fails.
//               :hover inside :not() / :has() counts too (it still matches after a tap).
//   Exceptions: scripts/hover-gating-exceptions.json — file, selector (exact text of the selector) and reason (24 chars
//               or more). An exception that no longer matches a rule fails (stale).
//
// Run: npm run check:hover-gating. Exits 1 on a failure.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = ['src/components', 'site/src'];
const MIN_REASON = 24;

const { exceptions } = JSON.parse(readFileSync(join(root, 'scripts/hover-gating-exceptions.json'), 'utf8'));
for (const e of exceptions) {
  if (!e.file || !e.selector || typeof e.reason !== 'string' || [...e.reason.trim()].length < MIN_REASON) {
    console.error(`check:hover-gating: bad exception ${JSON.stringify(e)} (file, selector, reason of ${MIN_REASON}+ chars)`);
    process.exit(1);
  }
}

const files = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.css')) files.push(path);
  }
}
for (const d of DIRS) walk(join(root, d));

// Walks the blocks of a stylesheet; calls visit(prelude, ancestors, line) for each block opened with `{`.
function blocks(css, visit) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  const stack = [];
  let start = 0;
  let line = 1;
  let quote = null;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '\n') line++;
    if (quote) {
      if (ch === quote && src[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '{') {
      const prelude = src.slice(start, i).trim().replace(/\s+/g, ' ');
      const at = line - (src.slice(start + src.slice(start, i).search(/\S/), i).match(/\n/g)?.length ?? 0);
      visit(prelude, stack, at);
      stack.push(prelude);
      start = i + 1;
    } else if (ch === '}') {
      stack.pop();
      start = i + 1;
    } else if (ch === ';') start = i + 1;
  }
}

// (any-hover: hover) passes; a query with `not` is not a gate (same as bin/nfds-lint.mjs)
const gated = (prelude) => /^@media\b/.test(prelude) && /\(\s*(?:any-)?hover\s*:\s*hover\s*\)/.test(prelude) && !/\bnot\b/.test(prelude);
const failures = [];
const used = new Set();
let total = 0;
for (const file of files) {
  const rel = relative(root, file);
  blocks(readFileSync(file, 'utf8'), (prelude, stack, line) => {
    if (prelude.startsWith('@') || !/:hover\b/.test(prelude)) return;
    total++;
    if (stack.some(gated)) return;
    const ex = exceptions.find((e) => e.file === rel && e.selector.replace(/\s+/g, ' ').trim() === prelude);
    if (ex) { used.add(ex); return; }
    failures.push(`${rel}:${line}  ${prelude}`);
  });
}
const stale = exceptions.filter((e) => !used.has(e));
for (const f of failures) console.error(`FAIL ${f}  (:hover outside @media (hover: hover))`);
for (const e of stale) console.error(`FAIL stale exception ${e.file}  ${e.selector}  (no ungated rule with this selector)`);
if (failures.length || stale.length) {
  console.error(`\ncheck:hover-gating: ${failures.length} ungated :hover rule(s), ${stale.length} stale exception(s), in ${total} :hover rules (${files.length} files)`);
  process.exit(1);
}
console.log(`check:hover-gating: ${total} :hover rules passed (${files.length} files; ${exceptions.length} exceptions)`);
