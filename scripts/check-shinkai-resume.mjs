// Shinkai on a page that opens with motion paused: it moves again when the page's motion is resumed (N-010).
//
//   The page: scripts/fixtures/shinkai-resume.tsx, bundled here with esbuild into a temp dir, in every Theme × mode.
//   Moving = WebGL draws of each Shinkai counted over 0.5s (0 = still). Every Shinkai has drawn at least one frame.
//   1. Opened with the pause saved: still. Resumed with the toggle: moves. Paused: still. Resumed again: moves.
//   2. Opened playing: moves. Paused: still. Resumed: moves.
//   3. Back / forward (pageshow.persisted), the choice changed on another page meanwhile, both ways, then the toggle.
//   4. prefers-reduced-motion with the pause saved: resumed, only `allowReducedMotion` moves; the setting turned off:
//      both move.
//   In every state the samples stay still: data-motion="paused" on an ancestor other than <html>, and `still`.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:shinkai-resume
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { pool, root, sleep, startSite, themeModes } from './site-browser.mjs';

const dist = mkdtempSync(join(tmpdir(), 'nf-shinkai-resume-'));
const bundle = (options) => build({ bundle: true, outdir: dist, format: 'esm', logLevel: 'error', ...options });
await bundle({
  entryPoints: [join(root, 'scripts/fixtures/shinkai-resume.tsx')],
  entryNames: 'fixture',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' },
});
await bundle({ entryPoints: [join(root, 'src/components/MotionPreference/motionScriptCore.ts')], entryNames: 'core', outExtension: { '.js': '.mjs' } });
const { buildMotionScript } = await import(pathToFileURL(join(dist, 'core.mjs')).href);

const IDS = ['page', 'free', 'sample', 'still'];
// before the page's own scripts: counts the draws of each Shinkai, and writes down a return from bfcache
const PROBE = `window.__draws = ${JSON.stringify(Object.fromEntries(IDS.map((id) => [id, 0])))};
const draw = WebGL2RenderingContext.prototype.drawArrays;
WebGL2RenderingContext.prototype.drawArrays = function (...a) { const id = this.canvas.closest('[id]')?.id; if (id in window.__draws) window.__draws[id]++; return draw.apply(this, a); };
addEventListener('pageshow', (e) => { if (e.persisted) window.__restored = true; });`;
const combos = Object.entries(themeModes).flatMap(([theme, modes]) => modes.map((mode) => ({ theme, mode })));
for (const { theme, mode } of combos) {
  writeFileSync(
    join(dist, `${theme}-${mode}.html`),
    `<!DOCTYPE html><html lang="ja" data-theme="${theme}" data-mode="${mode}"><head><meta charset="utf-8"><title>${theme} ${mode}</title><link rel="stylesheet" href="/fixture.css"><script>${PROBE}</script><script>${buildMotionScript()}</script></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>`,
  );
}
writeFileSync(join(dist, 'index.html'), '<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>away</title></head><body>away</body></html>');
process.env.SITE_DIST = dist;

const site = await startSite('check:shinkai-resume');
const fails = [];
let passed = 0;
const until = async (page, test) => {
  for (let i = 0; i < 200; i++) {
    if (await page.eval(test).catch(() => false)) return;
    await sleep(50);
  }
  throw new Error(`not reached: ${test}`);
};
const AWAY = `document.body?.textContent === 'away' && document.readyState === 'complete'`;
const READY = `!!document.querySelector('.nf-motion-toggle') && Object.values(window.__draws).every((n) => n > 0)`;
const STATE = `(async () => { const from = { ...window.__draws }; await new Promise((r) => setTimeout(r, 500));
  return { moving: Object.keys(from).filter((id) => window.__draws[id] - from[id] > 2).join(' '), html: document.documentElement.dataset.motion ?? 'play' }; })()`;
const save = (paused) => (paused ? `localStorage.setItem('nf-motion', 'paused'); true` : `localStorage.removeItem('nf-motion'); true`);
const reduce = (page, on) => page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : 'no-preference' }] });

try {
  await pool(site, combos, 3, { width: 800, height: 700 }, async ({ theme, mode }, page) => {
    const at = `${theme} ${mode}`;
    const expect = async (where, moving, html = moving ? 'play' : 'paused') => {
      await sleep(150);
      const s = await page.eval(STATE);
      if (s.moving === moving && s.html === html) passed++;
      else fails.push(`${at}, ${where}: moving "${s.moving}" (<html> ${s.html}), want "${moving}" (${html})`);
    };
    const press = () => page.eval(`document.querySelector('.nf-motion-toggle').click(); true`);
    const open = async (paused, reduced = false) => {
      await reduce(page, reduced);
      await page.send('Page.navigate', { url: `${site.origin}/index.html` });
      await until(page, AWAY);
      await page.eval(save(paused));
      await page.send('Page.navigate', { url: `${site.origin}/${theme}-${mode}.html` });
      await until(page, READY);
    };
    /** Leaves for another page, changes the choice there, comes back from bfcache (tried 4 times at most). */
    const visit = async (from, to) => {
      for (let i = 0; i < 4; i++) {
        await open(from);
        await page.eval(`setTimeout(() => { location.href = '/index.html'; }, 0); true`);
        await until(page, AWAY);
        await page.eval(save(to));
        await page.eval('setTimeout(() => history.back(), 0); true');
        await until(page, READY);
        if (await page.eval('window.__restored === true')) return;
      }
      throw new Error('never restored from bfcache');
    };
    const step = async (name, run) => {
      try { await run(); } catch (e) { fails.push(`${at}, ${name}: ${e.message}`); }
    };
    const both = 'page free';
    await step('opened paused', async () => {
      await open(true);
      await expect('opened paused', '');
      await press();
      await expect('opened paused, resumed', both);
      await press();
      await expect('opened paused, resumed, paused', '');
      await press();
      await expect('opened paused, resumed twice', both);
    });
    await step('opened playing', async () => {
      await open(false);
      await expect('opened playing', both);
      await press();
      await expect('opened playing, paused', '');
      await press();
      await expect('opened playing, paused, resumed', both);
    });
    await step('back, resumed away', async () => {
      await visit(true, false);
      await expect('back, resumed away', both);
      await press();
      await expect('back, resumed away, paused', '');
    });
    await step('back, paused away', async () => {
      await visit(false, true);
      await expect('back, paused away', '');
      await press();
      await expect('back, paused away, resumed', both);
    });
    await step('reduced motion', async () => {
      await open(true, true);
      await expect('reduced motion, opened paused', '');
      await press();
      await expect('reduced motion, resumed', 'free');
      await reduce(page, false);
      await expect('reduced motion turned off', both);
    });
  });
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}
if (fails.length) {
  console.error(`check:shinkai-resume: ${fails.length} failed, ${passed} passed`);
  for (const f of fails.sort()) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`check:shinkai-resume: ${passed} states of ${IDS.length} Shinkai in ${combos.length} Theme × mode passed`);
