// The open list of a Select: the option under the keys is whole, in the list and on the screen, and the page stays (N-005).
//
//   The page: scripts/fixtures/select-list.tsx (Ocean dark), bundled here with esbuild into a temp dir. Its root has a
//   scroll-padding at both ends: an option scrolled into view must not scroll the page too (the list then gets less
//   room, shrinks, and cuts the option off).
//   568×320 · 320×568 · 1280×800 × text at 100% and 200% × the field at 5 heights of the screen, and in a Dialog:
//   Enter opens it, ↓ to the end, ↑ back, End, Home. After each key: the option is inside the list and the screen,
//   the page has not moved, the list is on the screen and 4px from the field.
//   Then the page scrolls 24px with the list open: it stays 4px from the field. Enter picks, Escape closes.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:select-list
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { pool, root, sleep, startSite } from './site-browser.mjs';

const failures = [];
let checks = 0;

const dist = mkdtempSync(join(tmpdir(), 'nf-select-list-'));
await build({
  entryPoints: [join(root, 'scripts/fixtures/select-list.tsx')],
  bundle: true,
  outdir: dist,
  entryNames: 'fixture',
  format: 'esm',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' },
  logLevel: 'error',
});
writeFileSync(
  join(dist, 'index.html'),
  '<!DOCTYPE html><html lang="ja" data-theme="ocean" data-mode="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Select list</title><link rel="stylesheet" href="/fixture.css"></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>',
);
process.env.SITE_DIST = dist;
const site = await startSite('check-select-list');

const KEYS = { Enter: 13, Escape: 27, End: 35, Home: 36, ArrowUp: 38, ArrowDown: 40 };
// cut / off = px of the option outside the list / the screen, out = px of the list's surface outside the screen
const STATE = `(() => {
  const a = document.activeElement, list = a.closest('.nf-select__list'), field = document.querySelector('[data-popup-open].nf-select__trigger');
  if (!list || !field) return { open: false, id: a.id, value: a.textContent.trim(), y: scrollY };
  const [r, l, p, t] = [a, list, list.closest('.nf-select__popup'), field].map((e) => e.getBoundingClientRect());
  const over = (x, top, bottom) => Math.max(0, x.bottom - bottom, top - x.top);
  return { open: true, n: [...list.querySelectorAll('[role=option]')].indexOf(a), y: scrollY,
    cut: over(r, l.top, l.bottom), off: over(r, 0, innerHeight), out: over(p, 0, innerHeight), gap: p.top >= t.bottom ? p.top - t.bottom : t.top - p.bottom };
})()`;

const jobs = [[568, 320], [320, 568], [1280, 800]].flatMap((size) => [100, 200].flatMap((text) => [0.25, 0.4, 0.55, 0.7, 0.85, 'dialog'].map((at) => ({ size, text, at }))));
try {
  await pool(site, jobs, 6, {}, async ({ size, text, at }, page) => {
    const where = `${size.join('×')} text ${text}% ${at === 'dialog' ? 'in a Dialog' : `field at ${Math.round(at * 100)}%`}`;
    const check = (ok, step, what) => { checks++; if (!ok) failures.push(`${where} ${step}  ${what}`); };
    const key = async (k) => {
      const p = { key: k, code: k, windowsVirtualKeyCode: KEYS[k] };
      await page.send('Input.dispatchKeyEvent', { type: 'keyDown', text: k === 'Enter' ? '\r' : undefined, ...p });
      await page.send('Input.dispatchKeyEvent', { type: 'keyUp', ...p });
      await sleep(120);
    };
    await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await page.resize(...size);
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await page.send('Page.navigate', { url: `${site.origin}/` });
    let ready = false;
    for (let i = 0; i < 50 && !ready; i++) { await sleep(100); ready = await page.eval(`document.fonts.ready.then(() => !!document.getElementById('open'))`).catch(() => false); }
    if (!ready) return failures.push(`${where}  the page did not render`);
    await page.eval(`document.documentElement.style.fontSize = '${text}%'; true`);
    const id = at === 'dialog' ? 'dialog' : 'page';
    if (at === 'dialog') { await page.eval(`document.getElementById('open').click()`); await sleep(500); }
    await page.eval(`(() => { const e = document.getElementById('${id}'); e.focus(); ${at === 'dialog' ? '' : `scrollBy({ top: e.getBoundingClientRect().top - ${Math.round(at * size[1])}, behavior: 'instant' });`} })()`);
    await sleep(200);
    const { y } = await page.eval(STATE);
    const look = async (step, n) => {
      const s = await page.eval(STATE);
      check(s.open, step, 'the list is not open');
      if (!s.open) return;
      if (n !== undefined) check(s.n === n, step, `option ${s.n}, want ${n}`);
      check(s.cut <= 1, step, `the list cuts off ${s.cut.toFixed(1)}px of the option`);
      check(s.off <= 1, step, `${s.off.toFixed(1)}px of the option is off the screen`);
      check(s.out <= 1, step, `${s.out.toFixed(1)}px of the list is off the screen`);
      check(Math.abs(s.y - y) <= 1, step, `the page moves ${Math.round(s.y - y)}px`);
      check(Math.abs(s.gap - 4) <= 1, step, `${s.gap.toFixed(1)}px between the field and the list, want 4`);
    };
    await key('Enter');
    await sleep(250);
    await look('open', 0);
    for (let i = 1; i < 8; i++) { await key('ArrowDown'); await look(`↓ ${i}`, i); }
    for (let i = 6; i >= 0; i--) { await key('ArrowUp'); await look(`↑ ${i}`, i); }
    await key('End');
    await look('End', 7);
    await key('Home');
    await look('Home', 0);
    if (at !== 'dialog') {
      await page.eval(`scrollBy({ top: 24, behavior: 'instant' }); true`);
      await sleep(200);
      const s = await page.eval(STATE);
      check(s.open && Math.abs(s.gap - 4) <= 1, 'the page scrolls', s.open ? `${s.gap.toFixed(1)}px between the field and the list, want 4` : 'the list closes');
      await page.eval(`scrollBy({ top: -24, behavior: 'instant' }); true`);
      await sleep(200);
    }
    await key('ArrowDown');
    await key('Enter');
    await sleep(250);
    let s = await page.eval(STATE);
    check(!s.open && s.id === id && s.value === '2027年3月7日', 'Enter', `focus on ${s.id || 'an option'}, value ${s.value}`);
    await key('Enter');
    await sleep(250);
    await look('open again', 1);
    await key('Escape');
    await sleep(250);
    s = await page.eval(STATE);
    check(!s.open && s.id === id && s.value === '2027年3月7日', 'Escape', `focus on ${s.id || 'an option'}, value ${s.value}`);
  });
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`check:select-list: ${failures.length} failure(s) of ${checks}`);
  for (const f of failures.sort()) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`check:select-list: ${checks} checks passed`);
