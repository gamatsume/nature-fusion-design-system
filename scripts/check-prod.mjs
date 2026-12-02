// After a push: waits until the live site serves this build, then opens every page there and reports runtime errors.
//   1. Wait: the live index.html references the same JS file as the local site-dist/index.html (up to 10 min),
//      then 30s more (right after the switch, some edges still answer old asset URLs with index.html)
//   2. Pages: every site/src/pages/**/*.mdx route + STANDALONE from check-pages.mjs, in headless Chrome
//      (exceptions, console errors, failed loads, "Unexpected Application Error")
// Needs a local Chrome (CHROME_PATH). Exits 1 on any error. Run: npm run check:prod
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync, mkdtempSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { tmpdir } from 'node:os';

const BASE = process.env.SITE_URL || 'https://nature-fusion-design-system.ga-matsu-me.workers.dev';
const root = new URL('..', import.meta.url).pathname;
const jsOf = (html) => html.match(/assets\/index-[^"]+\.js/)?.[0];
const local = jsOf(readFileSync(join(root, 'site-dist/index.html'), 'utf8'));
if (!local) { console.error('check:prod — run npm run site:build first'); process.exit(1); }
const until = Date.now() + 10 * 60_000;
for (;;) {
  const live = jsOf(await (await fetch(`${BASE}/`, { cache: 'no-store' })).text());
  if (live === local) { console.log(`deployed: ${live} (waiting 30s for every edge to serve it)`); await new Promise((r) => setTimeout(r, 30_000)); break; }
  if (Date.now() > until) { console.error(`check:prod — live ${live} ≠ local ${local} after 10 min`); process.exit(1); }
  await new Promise((r) => setTimeout(r, 20_000));
}

const pagesDir = join(root, 'site/src/pages');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const routes = walk(pagesDir).filter((f) => f.endsWith('.mdx')).map((f) => `/${relative(pagesDir, f).replace(/\.mdx$/, '')}`);
const standalone = readFileSync(join(root, 'scripts/check-pages.mjs'), 'utf8').match(/const STANDALONE = \[([^\]]*)\]/)[1].match(/'[^']*'/g).map((s) => s.slice(1, -1));
const all = [...new Set([...standalone, ...routes])];

const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'nf-prod-'))}`, '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const endpoint = await new Promise((r) => { let b = ''; proc.stderr.on('data', (d) => { b += d; const m = b.match(/DevTools listening on (ws:\/\/\S+)/); if (m) r(m[1]); }); });
const ws = new WebSocket(endpoint);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pend = new Map(); const errs = [];
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.j(new Error(m.error.message)) : p.r(m.result); }
  if (m.method === 'Runtime.exceptionThrown') errs.push(`exception: ${m.params.exceptionDetails.exception?.description?.slice(0, 200)}`);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push(`console: ${JSON.stringify(m.params.args.map((a) => a.value ?? a.description)).slice(0, 200)}`);
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errs.push(`log: ${m.params.entry.text.slice(0, 200)} ${m.params.entry.url ?? ''}`);
});
const send = (method, params = {}, sessionId) => new Promise((r, j) => { const i = ++id; pend.set(i, { r, j }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
for (const d of ['Runtime', 'Log', 'Page']) await send(`${d}.enable`, {}, sessionId);
let bad = 0;
for (const r of all) {
  errs.length = 0;
  await send('Page.navigate', { url: BASE + r }, sessionId);
  await new Promise((x) => setTimeout(x, 2500));
  const { result } = await send('Runtime.evaluate', { expression: "document.body.innerText.includes('Unexpected Application Error')", returnByValue: true }, sessionId);
  if (result.value) errs.push('Unexpected Application Error');
  if (errs.length) { bad++; console.log(`✗ ${r}\n    ${errs.join('\n    ')}`); }
}
proc.kill();
console.log(`check:prod — ${all.length} pages, ${bad} with errors`);
process.exit(bad ? 1 : 0);
