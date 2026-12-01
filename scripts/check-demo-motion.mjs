// Counts motion values written by hand in the demos (site/src/demos): times and easings of transition / animation
// that are not Motion tokens (var(--nf-motion-*) / var(--nf-ref-duration-*) / var(--nf-ref-easing-*)).
// Allowed: `none`, keyframe names and keywords (infinite, alternate, both …), unitless factors in calc() (× 3, ÷ 2).
// Also flags custom properties of the demos (--x: 200ms / ease-out) and inline style values, and element.animate().
// var() passes: the token it names, or a custom property, which is checked where it is declared.
// Usage: node scripts/check-demo-motion.mjs [dir]   (default: site/src/demos)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'site/src/demos';

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(css|tsx?)$/.test(name)) files.push(path);
  }
})(root);

const MOTION_PROP = /^(transition|transition-duration|transition-delay|transition-timing-function|animation|animation-duration|animation-delay|animation-timing-function)$/;
const TIME = /(?<![\w.-])\d*\.?\d+m?s\b/;
const EASING = /(?<![\w-])(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)(?![\w-])|\b(steps|cubic-bezier|linear)\(/;
/** Replaces each var(...) (nested) with a marker; a fallback after the name stays and is checked. */
function stripVars(value) {
  let out = '';
  for (let i = 0; i < value.length; i++) {
    if (value.startsWith('var(', i)) {
      let depth = 0;
      let j = i + 3;
      for (; j < value.length; j++) {
        if (value[j] === '(') depth++;
        else if (value[j] === ')' && --depth === 0) break;
      }
      const inner = value.slice(i + 4, j);
      const fallback = inner.includes(',') ? inner.slice(inner.indexOf(',') + 1) : '';
      out += ` VAR ${fallback ? stripVars(fallback) : ''} `;
      i = j;
    } else out += value[i];
  }
  return out;
}

/** Problems of one transition / animation value (empty = only tokens and keywords). */
function problems(value) {
  const rest = stripVars(value);
  const found = [];
  const time = rest.match(TIME);
  if (time) found.push(`時間 ${time[0]}`);
  const easing = rest.match(EASING);
  if (easing) found.push(`緩急 ${easing[0]}`);
  return found;
}

const results = [];
let checked = 0;
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const lineOf = (index) => text.slice(0, index).split('\n').length;
  if (file.endsWith('.css')) {
    const css = text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
    const decl = /(?<=[{;\s])(--[\w-]+|[a-z-]+)\s*:\s*([^;{}]+)/g;
    for (const m of css.matchAll(decl)) {
      if (!MOTION_PROP.test(m[1]) && !m[1].startsWith('--')) continue;
      checked++;
      for (const p of problems(m[2])) results.push(`${relative('.', file)}:${lineOf(m.index)}  ${m[1]}: ${m[2].trim()}  → ${p}`);
    }
  } else {
    const style = /\b(transition|animation)(Duration|Delay|TimingFunction)?\s*:\s*(['"`])([^'"`]*)\3/g;
    for (const m of text.matchAll(style)) {
      checked++;
      for (const p of problems(m[4])) results.push(`${relative('.', file)}:${lineOf(m.index)}  style ${m[1]}${m[2] ?? ''}: ${m[4]}  → ${p}`);
    }
    for (const m of text.matchAll(/['"](--[\w-]+)['"]\s*:\s*(['"`])([^'"`]*)\2/g)) {
      checked++;
      for (const p of problems(m[3])) results.push(`${relative('.', file)}:${lineOf(m.index)}  style ${m[1]}: ${m[3]}  → ${p}`);
    }
    for (const m of text.matchAll(/\.animate\(/g)) results.push(`${relative('.', file)}:${lineOf(m.index)}  element.animate()  → 時間・緩急を JS で直書き`);
  }
}

console.log(`check:demo-motion — ${files.length} files, ${checked} declarations`);
if (results.length) {
  console.log(`直書きの時間・緩急: ${results.length}`);
  for (const r of results) console.log(`  ${r}`);
  process.exit(1);
}
console.log('直書きの時間・緩急: 0');
