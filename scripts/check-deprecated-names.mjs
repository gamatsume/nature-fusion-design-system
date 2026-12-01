// Counts old token names (V1 aliases: tokenAliases in src/tokens/tokens.ts, from tokens/aliases.json) in hand-written files.
//
//   Scans:    src, site/src, README.md, .claude/skills
//   Skips:    generated files (src/tokens), the places listed in EXCLUDE
//   Finds:    each old CSS name (--nf-spacing-m …, not --nf-spacing-md), and an old prefix built at run time
//             (`--nf-spacing-${…}`) when every name under that prefix is old
//   Allowed:  a table row that pairs an old name with its new name (the migration tables in the guide)
//   Exit:     1 on any use (REQUIRE_ZERO = true since V2-01c); with REQUIRE_ZERO = false it only counts
//
// Run: npm run check:deprecated-names (after npm run tokens)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/** True since V2-01c (every hand-written use replaced): any use fails. Remove this check with the aliases in V2. */
const REQUIRE_ZERO = true;
const strict = REQUIRE_ZERO || process.argv.includes('--strict');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCAN = ['src', 'site/src', 'README.md', '.claude/skills'];
/** Paths (relative to the repo, prefix match) where old names are allowed. */
const EXCLUDE = [
  'src/tokens/', // generated (npm run tokens)
];
const EXT = /\.(tsx?|mjs|js|css|mdx?|json|html)$/;

const ts = readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8');
const aliases = JSON.parse(ts.match(/export const tokenAliases = (\[[\s\S]*?\]) as const/)[1]);
const oldNames = aliases.map((a) => a.old);
const newOf = new Map(aliases.map((a) => [a.old, a.new]));
const currentNames = new Set(
  [...readFileSync(join(root, 'src/tokens/tokens.css'), 'utf8').matchAll(/(--nf-[\w-]+)\s*:/g)].map((m) => m[1]).filter((n) => !oldNames.includes(n)),
);
// a prefix such as --nf-spacing- where every name is old (a name built in code: `--nf-spacing-${name}`)
const oldPrefixes = [...new Set(oldNames.map((n) => n.replace(/-[^-]+$/, '-')))].filter(
  (p) => ![...currentNames].some((n) => n.startsWith(p)),
);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const nameRe = new RegExp(`(?<![\\w-])(${oldNames.map(esc).sort((a, b) => b.length - a.length).join('|')})(?![\\w-])`, 'g');
const prefixRe = oldPrefixes.length ? new RegExp(`(?<![\\w-])(${oldPrefixes.map(esc).join('|')})\\$\\{`, 'g') : null;

const walk = (p) => {
  if (!existsSync(p)) return [];
  if (statSync(p).isDirectory()) return readdirSync(p).flatMap((f) => (f === 'node_modules' ? [] : walk(join(p, f))));
  return EXT.test(p) ? [p] : [];
};
const files = SCAN.flatMap((s) => walk(join(root, s)))
  .map((f) => relative(root, f))
  .filter((f) => !EXCLUDE.some((e) => f.startsWith(e)));

const hits = []; // { file, line, name }
for (const file of files) {
  const lines = readFileSync(join(root, file), 'utf8').split('\n');
  lines.forEach((text, i) => {
    const migrationRow = /^\s*\|/.test(text);
    for (const m of text.matchAll(nameRe)) {
      if (migrationRow && text.includes(newOf.get(m[1]))) continue;
      hits.push({ file, line: i + 1, name: m[1] });
    }
    if (prefixRe) for (const m of text.matchAll(prefixRe)) hits.push({ file, line: i + 1, name: `${m[1]}\${…}` });
  });
}

const byName = new Map();
for (const h of hits) byName.set(h.name, (byName.get(h.name) ?? 0) + 1);
const byFile = new Map();
for (const h of hits) byFile.set(h.file, (byFile.get(h.file) ?? 0) + 1);

if (strict) for (const h of hits) console.error(`${h.file}:${h.line}  ${h.name}`);
if (hits.length) {
  console.log('old name                                  uses');
  for (const [n, c] of [...byName].sort((a, b) => b[1] - a[1])) console.log(`${n.padEnd(42)}${c}`);
  console.log(`\nfiles: ${byFile.size}`);
}
const summary = `check:deprecated-names: ${hits.length} use(s) of ${byName.size} old name(s) in ${byFile.size} file(s) (${oldNames.length} aliases, ${files.length} files scanned)`;
if (strict && hits.length) {
  console.error(`\n${summary}`);
  process.exit(1);
}
console.log(`${summary}${strict ? '' : ' — count only (REQUIRE_ZERO = false)'}`);
