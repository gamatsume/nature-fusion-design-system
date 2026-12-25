// The saved pause of motion when back / forward restores a page from bfcache (N-009).
//
//   The page: scripts/fixtures/motion-bfcache.tsx, bundled here with esbuild into a temp dir, once per set-up:
//             script (motionScript alone), script-key (its own storageKey), react (<MotionPreference> alone, its own key),
//             both, twice (motionScript twice, <MotionPreference> three times).
//   1. Each set-up: open, choose, leave for a plain page of the same origin, change the choice there, history.back().
//      play → stop, stop → play (key removed, and another value), no change, both ways: <html data-motion>, the label
//      of the toggle, useMotionPaused and the saved value agree; one notice per change, none without a change.
//   2. The first render: data-motion is there before <body> is parsed (motionScript), saved "paused" or not.
//   3. Storage: not readable → the page stays as it was; a pause that could not be saved stays after back.
//   4. Another tab changes the choice while the page is shown (<MotionPreference>) and while it is in bfcache.
//      Chrome hands the storage events of that time to the restored page; without them pageshow alone does the same.
//   5. <MotionPreference> unmounted: no listener left, the page is not changed; another storageKey: the new key is read.
//   6. prefers-reduced-motion turned on meanwhile: motionAllowed() is false although the saved choice is to play.
//   Only a return with pageshow.persisted counts (a reload is tried again, 4 times at most).
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:motion-bfcache
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { root, sleep, startSite } from './site-browser.mjs';

const dist = mkdtempSync(join(tmpdir(), 'nf-motion-bfcache-'));
const bundle = (options) => build({ bundle: true, outdir: dist, format: 'esm', logLevel: 'error', ...options });
await bundle({
  entryPoints: [join(root, 'scripts/fixtures/motion-bfcache.tsx')],
  entryNames: 'fixture',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
});
await bundle({ entryPoints: [join(root, 'src/components/MotionPreference/motionScriptCore.ts')], entryNames: 'core', outExtension: { '.js': '.mjs' } });
const { buildMotionScript } = await import(pathToFileURL(join(dist, 'core.mjs')).href);

const SETUPS = {
  script: { key: 'nf-motion', scripts: [buildMotionScript()], prefs: [] },
  'script-key': { key: 'my-motion', scripts: [buildMotionScript({ storageKey: 'my-motion' })], prefs: [] },
  react: { key: 'my-motion', scripts: [], prefs: ['my-motion'] },
  both: { key: 'nf-motion', scripts: [buildMotionScript()], prefs: ['nf-motion'] },
  twice: { key: 'nf-motion', scripts: [buildMotionScript(), buildMotionScript()], prefs: ['nf-motion', 'nf-motion', 'nf-motion'] },
};
// before the page's own scripts: counts the pageshow listeners, and writes down a return
const PROBE = `(() => { const add = window.addEventListener, off = window.removeEventListener; window.__listeners = 0;
  window.addEventListener = function (t, ...a) { if (t === 'pageshow') window.__listeners++; return add.call(window, t, ...a); };
  window.removeEventListener = function (t, ...a) { if (t === 'pageshow') window.__listeners--; return off.call(window, t, ...a); };
  add.call(window, 'storage', (e) => { if (window.__noStorageEvents) e.stopImmediatePropagation(); });
  add.call(window, 'pageshow', (e) => { if (e.persisted) window.__restored = true; }); })()`;
for (const [name, s] of Object.entries(SETUPS)) {
  writeFileSync(
    join(dist, `${name}.html`),
    `<!DOCTYPE html><html lang="ja" data-prefs="${s.prefs.join(',')}" data-toggle="${s.key}"><head><meta charset="utf-8"><title>${name}</title><link rel="stylesheet" href="/fixture.css"><script>${PROBE}</script>${s.scripts.map((x) => `<script>${x}</script>`).join('')}</head><body><script>window.__first = document.documentElement.dataset.motion ?? 'play'</script><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>`,
  );
}
writeFileSync(join(dist, 'index.html'), '<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>away</title></head><body>away</body></html>');
// another tab: writes what its address says
writeFileSync(join(dist, 'tab.html'), `<!DOCTYPE html><title>tab</title><script>const q = new URLSearchParams(location.search); q.get('v') ? localStorage.setItem(q.get('k'), q.get('v')) : localStorage.removeItem(q.get('k'));</script>`);
process.env.SITE_DIST = dist;

const site = await startSite('check:motion-bfcache');
const fails = [];
let passed = 0;
const STATE = `(() => { const label = [...document.querySelectorAll('.nf-motion-toggle span')].filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.textContent).join('');
  return { motion: document.documentElement.dataset.motion ?? 'play', label: label === '動かす' ? 'paused' : label === '動きを止める' ? 'play' : label,
    hook: document.querySelector('output')?.textContent, first: window.__first, notices: window.__notices, listeners: window.__listeners, allowed: window.__allowed?.() }; })()`;
const until = async (page, test) => {
  for (let i = 0; i < 100; i++) {
    if (await page.eval(test).catch(() => false)) return true;
    await sleep(50);
  }
  return false;
};
const save = (key, v) => (v === null ? `localStorage.removeItem('${key}')` : `localStorage.setItem('${key}', '${v}')`);
const press = `document.querySelector('.nf-motion-toggle').click()`;

function expect(where, state, want) {
  const bad = Object.entries(want).filter(([k, v]) => state[k] !== v).map(([k, v]) => `${k} ${JSON.stringify(state[k])}, want ${JSON.stringify(v)}`);
  if (bad.length) fails.push(`${where}: ${bad.join('; ')}`);
  else passed++;
}
const all = (v) => ({ motion: v, label: v, hook: v });

async function open(page, name, saved) {
  await page.send('Page.navigate', { url: `${site.origin}/index.html?${Math.random()}` });
  await until(page, `document.body?.textContent === 'away'`);
  await page.eval(`localStorage.clear(); ${save(SETUPS[name].key, saved)}; true`);
  await page.send('Page.navigate', { url: `${site.origin}/${name}.html` });
  if (!(await until(page, `!!document.querySelector('.nf-motion-toggle')`))) throw new Error(`${name}: the page did not render`);
  await sleep(100);
}

/** Opens, runs `here` on the page, leaves, runs `away` there, comes back from bfcache. Returns the state. */
async function visit(page, where, name, { saved = null, here = 'true', away = 'true', meanwhile } = {}) {
  for (let i = 0; i < 4; i++) {
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    await open(page, name, saved);
    await page.eval(`${here}; true`);
    await sleep(100);
    await page.eval('window.__notices = 0; setTimeout(() => { location.href = "/index.html"; }, 0); true');
    if (!(await until(page, `document.body?.textContent === 'away' && document.readyState === 'complete'`))) throw new Error(`${where}: did not leave`);
    await page.eval(`${away}; true`);
    await meanwhile?.();
    await sleep(100);
    await page.eval('setTimeout(() => history.back(), 0); true');
    if (!(await until(page, `!!document.querySelector('.nf-motion-toggle')`))) throw new Error(`${where}: did not come back`);
    await sleep(200);
    if (await page.eval('window.__restored === true')) return page.eval(STATE);
  }
  throw new Error(`${where}: never restored from bfcache`);
}
/** Another tab of the same browser context writes the choice. */
async function otherTab(page, key, v) {
  await page.send('Runtime.evaluate', { expression: `window.open('/tab.html?k=${key}&v=${v ?? ''}', '_blank', 'noopener'); true`, userGesture: true });
  if (!(await until(page, `localStorage.getItem('${key}') === ${v === null ? 'null' : `'${v}'`}`))) throw new Error('the other tab did not write');
  await sleep(200);
}

async function setup(name) {
  const page = await site.newPage({ width: 800, height: 600 });
  const { key, scripts, prefs } = SETUPS[name];
  const step = async (label, run) => {
    try { await run(`${name}, ${label}`); } catch (e) { fails.push(`${name}, ${label}: ${e.message}`); }
  };
  try {
    // 1. both ways, and no change
    for (const [label, how, want, notices] of [
      ['play → stop', { away: save(key, 'paused') }, 'paused', 1],
      ['stop → play', { saved: 'paused', away: save(key, null) }, 'play', 1],
      ['stop → another value', { saved: 'paused', away: save(key, 'x') }, 'play', 1],
      ['play, no change', {}, 'play', 0],
      ['stop with the toggle, no change', { here: press }, 'paused', 0],
      ['stop, play again with the toggle, stop away', { here: `${press}; ${press}`, away: save(key, 'paused') }, 'paused', 1],
      ['another key changed', { away: save('other', 'paused') }, 'play', 0],
    ]) await step(label, async (w) => expect(w, await visit(page, w, name, how), { ...all(want), notices, listeners: scripts.length + prefs.length }));

    // 2. the first render
    for (const saved of ['paused', null]) await step(`first render, saved ${saved}`, async (w) => {
      await open(page, name, saved);
      expect(w, await page.eval(STATE), { ...all(saved ?? 'play'), ...(scripts.length && { first: saved ?? 'play' }) });
    });

    // 3. storage
    const noRead = `Storage.prototype.getItem = () => { throw new DOMException('blocked', 'SecurityError'); }`;
    const noWrite = `Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }`;
    await step('stop, storage not readable', async (w) => expect(w, await visit(page, w, name, { saved: 'paused', here: noRead, away: save(key, null) }), all('paused')));
    await step('play, storage not readable', async (w) => expect(w, await visit(page, w, name, { here: noRead, away: save(key, 'paused') }), all('play')));
    await step('stop not saved', async (w) => {
      expect(w, await visit(page, w, name, { here: `${noWrite}; ${press}` }), all('paused'));
      await page.eval(`${press}; true`);
      await sleep(100);
      expect(`${w}, then played`, await page.eval(STATE), all('play'));
    });

    // 4. another tab
    for (const [saved, v] of [[null, 'paused'], ['paused', null]]) {
      await step(`another tab, ${saved ?? 'play'} → ${v ?? 'play'}, in bfcache`, async (w) => expect(w, await visit(page, w, name, { saved, meanwhile: () => otherTab(page, key, v) }), all(v ?? 'play')));
      if (prefs.length) await step(`another tab, ${saved ?? 'play'} → ${v ?? 'play'}, shown`, async (w) => {
        await open(page, name, saved);
        await otherTab(page, key, v);
        expect(w, await page.eval(STATE), all(v ?? 'play'));
      });
    }

    for (const [saved, v] of [[null, 'paused'], ['paused', null]]) {
      await step(`${saved ?? 'play'} → ${v ?? 'play'} without storage events`, async (w) => expect(w, await visit(page, w, name, { saved, here: 'window.__noStorageEvents = true', away: save(key, v) }), all(v ?? 'play')));
    }

    // 5. mounted again, unmounted, another key
    if (prefs.length) {
      const again = `for (let i = 0; i < 5; i++) { window.__prefs(null); window.__prefs(${JSON.stringify(prefs)}); }`;
      await step('mounted 5 times', async (w) => expect(w, await visit(page, w, name, { here: again, away: save(key, 'paused') }), { ...all('paused'), notices: 1, listeners: scripts.length + prefs.length }));
      await step('unmounted', async (w) => {
        const want = scripts.length ? 'paused' : 'play';
        expect(w, await visit(page, w, name, { here: 'window.__prefs(null)', away: save(key, 'paused') }), { ...all(want), listeners: scripts.length });
      });
      if (!scripts.length) await step('another storageKey', async (w) => expect(w, await visit(page, w, name, { here: `window.__prefs(['second'])`, away: save('second', 'paused') }), { ...all('paused'), listeners: 1 }));
    }

    // 6. reduced motion
    await step('stop → play, reduced motion on', async (w) => expect(w, await visit(page, w, name, {
      saved: 'paused', away: save(key, null), meanwhile: () => page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }),
    }), { ...all('play'), allowed: false }));
  } finally {
    await page.close();
  }
}

try {
  await Promise.all(Object.keys(SETUPS).map(setup));
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}
if (fails.length) {
  console.error(`check:motion-bfcache: ${fails.length} failed, ${passed} passed`);
  for (const f of fails.sort()) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`check:motion-bfcache: ${passed} states in ${Object.keys(SETUPS).length} set-ups passed`);
