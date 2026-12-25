// WebGL effects change between still and moving after mount, without a new canvas or context (N-011).
//
//   The page: scripts/fixtures/webgl-still.tsx, bundled here with esbuild into a temp dir (ocean dark, base light).
//   Moving = WebGL draws of each effect counted over 0.5s (0 = still). In every state the canvas elements, the
//   contexts and the programs are the ones made at first.
//   1. data-motion="paused" put on / taken off an ancestor, nested ancestors one at a time, a sample paused from the
//      start, together with the page's own pause.
//   2. The `still` prop turned on and off (Shinkai, Bubble Net), alone and with the page paused.
//   3. `still` and prefers-reduced-motion stay stronger than an ancestor that is resumed.
//   4. Unmounted: no MutationObserver is left, every context is given back, and nothing draws.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:webgl-still
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { pool, root, sleep, startSite } from './site-browser.mjs';

const dist = mkdtempSync(join(tmpdir(), 'nf-webgl-still-'));
await build({
  bundle: true,
  outdir: dist,
  format: 'esm',
  logLevel: 'error',
  entryPoints: [join(root, 'scripts/fixtures/webgl-still.tsx')],
  entryNames: 'fixture',
  jsx: 'automatic',
  alias: { '@nf/effects': join(root, 'src/effects') },
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' },
});

const IDS = ['melt', 'deep', 'free', 'fixed', 'sample', 'prop', 'net'];
// before the page's own scripts: counts draws, contexts and programs of each effect, and the observers in use
const PROBE = `window.__n = Object.fromEntries(${JSON.stringify(IDS)}.map((id) => [id, { draws: 0, contexts: 0, programs: 0 }]));
window.__gl = []; window.__observers = new Set(); window.__errors = [];
addEventListener('error', (e) => window.__errors.push(e.message));
const count = (canvas, key) => { const n = window.__n[canvas.closest?.('[id]')?.id]; if (n) n[key]++; };
const get = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (type, ...a) { const c = get.call(this, type, ...a); if (type === 'webgl2') { count(this, 'contexts'); window.__gl.push(c); } return c; };
for (const [name, key] of [['drawArrays', 'draws'], ['drawArraysInstanced', 'draws'], ['drawElements', 'draws'], ['createProgram', 'programs']]) {
  const f = WebGL2RenderingContext.prototype[name];
  WebGL2RenderingContext.prototype[name] = function (...a) { count(this.canvas, key); return f.apply(this, a); };
}
const { observe, disconnect } = MutationObserver.prototype;
MutationObserver.prototype.observe = function (...a) { window.__observers.add(this); return observe.apply(this, a); };
MutationObserver.prototype.disconnect = function () { window.__observers.delete(this); return disconnect.call(this); };`;
const combos = [['ocean', 'dark'], ['base', 'light']];
for (const [theme, mode] of combos) {
  writeFileSync(
    join(dist, `${theme}.html`),
    `<!DOCTYPE html><html lang="ja" data-theme="${theme}" data-mode="${mode}"><head><meta charset="utf-8"><title>${theme}</title><link rel="stylesheet" href="/fixture.css"><script>${PROBE}</script></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>`,
  );
}
writeFileSync(join(dist, 'index.html'), '<!DOCTYPE html><title>index</title>');
process.env.SITE_DIST = dist;

const site = await startSite('check:webgl-still');
const fails = [];
let passed = 0;
const READY = `!!window.__n && Object.values(window.__n).every((n) => n.draws > 0)`;
const STATE = `(async () => { const from = structuredClone(window.__n); await new Promise((r) => setTimeout(r, 500));
  return Object.fromEntries(Object.entries(window.__n).map(([id, n]) => [id, { ...n, moved: n.draws - from[id].draws }])); })()`;
const MADE = `document.querySelectorAll('canvas').forEach((c) => { c.dataset.made = 'first'; }); true`;

try {
  await pool(site, combos, 2, { width: 800, height: 700 }, async ([theme], page) => {
    const check = (ok, message) => { if (ok) passed++; else fails.push(`${theme}, ${message}`); };
    const reduce = (on) => page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : 'no-preference' }] });
    const pause = (id, on) => page.eval(`document.getElementById('${id}').${on ? `setAttribute('data-motion', 'paused')` : `removeAttribute('data-motion')`}; true`);
    const press = () => page.eval(`document.querySelector('.nf-motion-toggle').click(); true`);
    const still = (on) => page.eval(`window.show({ still: ${on}, mounted: true }); true`);
    let first;
    const expect = async (where, moving) => {
      await sleep(250);
      const now = await page.eval(STATE);
      for (const id of IDS) {
        const want = moving.split(' ').includes(id);
        // still = no draw at all: a frame drawn again would show as a jump
        check(want ? now[id].moved > 2 : now[id].moved === 0, `${where}: ${id} drew ${now[id].moved} times, want ${want ? 'moving' : 'still'}`);
      }
      first ??= now;
      const made = await page.eval(`[...document.querySelectorAll('canvas')].filter((c) => c.dataset.made === 'first').length`);
      const rebuilt = IDS.filter((id) => now[id].contexts !== first[id].contexts || now[id].programs !== first[id].programs);
      check(made === IDS.length && !rebuilt.length, `${where}: made again (${rebuilt.join(' ') || `${made} canvases kept`})`);
    };
    await reduce(false);
    await page.send('Page.navigate', { url: `${site.origin}/${theme}.html` });
    let ready = false;
    for (let i = 0; i < 200 && !ready; i++) { await sleep(50); ready = await page.eval(READY).catch(() => false); }
    if (!ready) throw new Error(`${theme}: the effects did not draw`);
    await page.eval(MADE);

    const all = 'melt deep free prop net';
    await expect('opened', all);
    check(IDS.every((id) => first[id].contexts === 1), `opened: contexts ${IDS.map((id) => `${id} ${first[id].contexts}`).join(', ')}, want 1 each`);
    await pause('inner', true);
    await expect('parent paused', 'prop net');
    await pause('inner', false);
    await expect('parent resumed', all);
    await pause('outer', true);
    await pause('inner', true);
    await expect('both ancestors paused', 'prop net');
    await pause('outer', false);
    await expect('only the outer one resumed', 'prop net');
    await pause('outer', true);
    await pause('inner', false);
    await expect('only the inner one resumed', 'prop net');
    await pause('outer', false);
    await expect('both ancestors resumed', all);
    await pause('sample', false);
    await expect('sample resumed', `${all} sample`);
    await press();
    await expect('page paused', '');
    await pause('inner', true);
    await press();
    await expect('page resumed, parent paused meanwhile', 'sample prop net');
    await pause('inner', false);
    await still(true);
    await expect('still on', 'melt deep free sample');
    await press();
    await still(false);
    await expect('still off, page paused', '');
    await press();
    await expect('page resumed', `${all} sample`);
    await pause('inner', true);
    await reduce(true);
    await expect('reduced motion, parent paused', '');
    await pause('inner', false);
    await expect('reduced motion, parent resumed', 'free');
    await still(true);
    await reduce(false);
    await expect('reduced motion off, still on', 'melt deep free sample');
    await still(false);
    await expect('all moving again', `${all} sample`);

    // left mounted: what the page itself (MotionPreference) observes
    await page.eval(`window.__kept = document.getElementById('inner'); window.show({ still: false, mounted: false }); true`);
    await sleep(250);
    await page.eval(`window.__kept.setAttribute('data-motion', 'paused'); true`);
    const now = await page.eval(`(async () => { const from = Object.values(window.__n).map((n) => n.draws).join(); await new Promise((r) => setTimeout(r, 500));
      return { quiet: from === Object.values(window.__n).map((n) => n.draws).join(), lost: window.__gl.filter((g) => g.isContextLost()).length, gl: window.__gl.length, observers: window.__observers.size, errors: window.__errors, canvases: document.querySelectorAll('canvas').length }; })()`);
    check(now.quiet, 'unmounted: still drawing');
    check(now.lost === now.gl && now.canvases === 0, `unmounted: ${now.gl - now.lost} of ${now.gl} contexts kept, ${now.canvases} canvases`);
    check(now.observers === 0, `unmounted: ${now.observers} MutationObserver left`);
    check(!now.errors.length, `errors: ${now.errors.join(' / ')}`);
  });
} catch (e) {
  fails.push(e.message);
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}
if (fails.length) {
  console.error(`check:webgl-still: ${fails.length} failed, ${passed} passed`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`check:webgl-still: ${passed} passed (${IDS.length} effects, ${combos.length} Themes)`);
