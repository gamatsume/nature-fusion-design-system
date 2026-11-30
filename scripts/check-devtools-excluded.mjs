// Fails when the dev tools (site/src/devtools) reach the production build of the site.
//
//   How:   production build of the site into a temp dir, then search every output file
//   Looks: devtools-only identifiers (class / attribute prefix nf-devtools) and file names;
//          licenses.txt lists react / react-dom / @base-ui/react and no dev-only package (axe-core, storybook, typescript …; vite is listed for its output helper)
//
// Exits 1 on any hit. Run: npm run check:devtools-excluded
import { build } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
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
  // third-party licenses (site/vite.config.ts): present, with the bundled runtime, without dev-only packages
  const licenses = join(out, 'licenses.txt');
  if (!existsSync(licenses)) {
    hits++;
    console.log('✖ licenses.txt: missing');
  } else {
    const text = readFileSync(licenses, 'utf8');
    const ids = [...text.matchAll(/^(\S+)@\d\S* - /gm)].map((m) => m[1]);
    for (const need of ['react', 'react-dom', '@base-ui/react']) if (!ids.includes(need)) (hits++, console.log(`✖ licenses.txt: no entry for ${need}`));
    for (const dev of ids.filter((id) => /^(axe-core|storybook|@storybook\/|@vitejs\/|typescript|@mdx-js\/|remark-)/.test(id)))
      (hits++, console.log(`✖ licenses.txt: dev-only package ${dev}`));
    console.log(`licenses.txt: ${ids.length} packages (${ids.join(', ')})`);
  }
  console.log(`check:devtools-excluded: ${files.length} files searched, ${hits} hit(s)`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
process.exit(hits ? 1 : 0);
