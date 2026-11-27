// Fails when the dev tools (site/src/devtools) reach the production build of the site.
//
//   How:   production build of the site into a temp dir, then search every output file
//   Looks: devtools-only identifiers (class / attribute prefix nf-devtools) and file names
//
// Exits 1 on any hit. Run: npm run check:devtools-excluded
import { build } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = mkdtempSync(join(tmpdir(), 'nf-devtools-check-'));

// nf-devtools also covers data-nf-devtools and data-nf-devtools-ignore
const NEEDLES = ['nf-devtools'];
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));

let hits = 0;
try {
  await build({ configFile: join(root, 'site/vite.config.ts'), logLevel: 'error', build: { outDir: out, emptyOutDir: true } });
  const files = walk(out);
  for (const f of files) {
    const name = relative(out, f);
    if (/devtools/i.test(name)) {
      hits++;
      console.log(`✖ file name: ${name}`);
    }
    if (!/\.(js|css|html|json|map|txt|svg)$/.test(f)) continue;
    const text = readFileSync(f, 'utf8');
    for (const n of NEEDLES)
      if (text.includes(n)) {
        hits++;
        console.log(`✖ ${name}: "${n}"`);
      }
  }
  console.log(`check:devtools-excluded: ${files.length} files searched, ${hits} hit(s)`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
process.exit(hits ? 1 : 0);
