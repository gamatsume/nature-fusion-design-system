// Footer layout="stage" at the bottom of a page: no ResizeObserver loop when the window turns (N-006).
//
//   The page: scripts/fixtures/footer-stage-bottom.tsx (Ocean dark), bundled here with esbuild into a temp dir. From
//   768px the scene's height reads --nf-footer-band and --nf-footer-content (Footer.ocean.css), so a write of those
//   inside the observer resizes the scene after the band's notice, and Chrome reports
//   "ResizeObserver loop completed with undelivered notifications". The docs samples do not reach this case.
//   1. Turns: 1280×800 → 375×812 → 812×375 → 375×812 → 1280×800 (1.5s each): no error on window, and the measured
//      values match the band and the scene (content width, band height without its top room, scene height).
//   2. Fast turns: 375×812 ↔ 812×375 every 80ms, 16 times, then 1280×800: no error, the values match.
//   3. Text size: html font-size 22px, then back: no error, the values match.
//   4. Removed while a frame is booked (the band grows, the footer goes in the same frame): the booked frames that
//      have not run are cancelled, no write to the removed footer, no error.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:footer-stage
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { root, sleep, startSite } from './site-browser.mjs';

const failures = [];
const fail = (where, what) => failures.push(`${where}  ${what}`);

const dist = mkdtempSync(join(tmpdir(), 'nf-footer-stage-'));
await build({
  entryPoints: [join(root, 'scripts/fixtures/footer-stage-bottom.tsx')],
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
  '<!DOCTYPE html><html lang="ja" data-theme="ocean" data-mode="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>footer stage</title><link rel="stylesheet" href="/fixture.css"></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>',
);
process.env.SITE_DIST = dist;
const site = await startSite('check-footer-stage');

// errors on window (the ResizeObserver loop is reported there), page exceptions
// and the frames booked (requestAnimationFrame), run and cancelled, by id
const INIT = `window.__errors = []; addEventListener('error', (e) => window.__errors.push(String(e.message)));
window.__frames = { booked: [], ran: new Set(), cancelled: new Set() };
const raf = requestAnimationFrame, caf = cancelAnimationFrame;
window.requestAnimationFrame = (cb) => { const id = raf((t) => { __frames.ran.add(id); cb(t); }); __frames.booked.push(id); return id; };
window.cancelAnimationFrame = (id) => { __frames.cancelled.add(id); caf(id); };`;
/** The footer's measured values against the band and the scene now. */
const STATE = `(() => {
  const f = document.querySelector('.nf-footer-ocean[data-layout="stage"]');
  if (!f) return null;
  const band = f.querySelector('.nf-footer-ocean__band'), scene = f.querySelector('.nf-footer__scene');
  const cs = getComputedStyle(band);
  const content = Math.round(band.clientWidth - parseFloat(cs.paddingInlineStart) - parseFloat(cs.paddingInlineEnd));
  const height = Math.round(band.offsetHeight - parseFloat(cs.paddingBlockStart));
  const v = (n) => f.style.getPropertyValue(n);
  return {
    errors: window.__errors.splice(0),
    want: { content: content + 'px', band: height + 'px', unit: scene.offsetHeight + 'px' },
    got: { content: v('--nf-footer-content'), band: v('--nf-footer-band'), unit: v('--nf-scene-unit') },
  };
})()`;

async function settled(page, where) {
  await sleep(1500);
  const s = await page.eval(STATE);
  if (!s) return fail(where, 'no footer');
  if (s.errors.length) fail(where, `${s.errors.length} error(s): ${s.errors[0]}`);
  for (const k of Object.keys(s.want)) if (s.got[k] !== s.want[k]) fail(where, `${k} ${s.got[k] || '(none)'}, the page shows ${s.want[k]}`);
  return s;
}

try {
  const page = await site.newPage({ width: 1280, height: 800 });
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: INIT });
  await page.send('Page.navigate', { url: `${site.origin}/` });
  for (let i = 0; i < 100; i++) {
    await sleep(100);
    if (await page.eval(`!!document.querySelector('.nf-footer-ocean[data-layout="stage"]')`).catch(() => false)) break;
  }
  await page.eval('document.fonts.ready.then(() => true)');
  await page.eval('scrollTo(0, document.documentElement.scrollHeight)');
  await settled(page, 'load 1280x800');

  // 1. turns
  for (const [w, h] of [[375, 812], [812, 375], [375, 812], [1280, 800]]) {
    await page.resize(w, h);
    await settled(page, `turn ${w}x${h}`);
  }
  // 2. fast turns
  for (let i = 0; i < 16; i++) {
    await page.resize(i % 2 ? 812 : 375, i % 2 ? 375 : 812);
    await sleep(80);
  }
  await page.resize(1280, 800);
  await settled(page, 'fast turns ×16 → 1280x800');
  // 3. text size
  await page.eval(`document.documentElement.style.fontSize = '22px'`);
  await settled(page, 'html font-size 22px');
  await page.eval(`document.documentElement.style.fontSize = ''`);
  await settled(page, 'html font-size back');
  // 4. removed while a frame is booked: the band grows (text size), and in the same frame, after the footer's observer,
  //    the footer is removed. A frame it booked and that has not run is cancelled; no write to it, no error.
  const removed = await page.eval(`new Promise((done) => {
    const f = document.querySelector('.nf-footer-ocean[data-layout="stage"]');
    const band = f.querySelector('.nf-footer-ocean__band');
    const start = band.offsetHeight;
    let from = 0, before = '';
    setTimeout(() => done({ timeout: true }), 5000);
    const ro = new ResizeObserver(([e]) => {
      if (Math.round(e.borderBoxSize[0].blockSize) === start) return;
      ro.disconnect();
      const open = __frames.booked.slice(from).filter((id) => !__frames.ran.has(id) && !__frames.cancelled.has(id));
      before = f.getAttribute('style');
      window.__unmount();
      const left = open.filter((id) => !__frames.cancelled.has(id));
      setTimeout(() => done({ open: open.length, left: left.length, same: f.getAttribute('style') === before, gone: !f.isConnected, errors: window.__errors.splice(0) }), 300);
    });
    ro.observe(band);
    requestAnimationFrame(() => { from = __frames.booked.length; document.documentElement.style.fontSize = '24px'; });
  })`);
  await page.eval(`document.documentElement.style.fontSize = ''`);
  if (removed.timeout) fail('removed', 'the band did not grow with the text size');
  else if (!removed.gone) fail('removed', 'the footer is still in the page');
  if (removed.left) fail('removed', `${removed.left} of ${removed.open} booked frame(s) not cancelled when the footer was removed`);
  if (!removed.same) fail('removed', 'the removed footer was written after it was removed');
  if (removed.errors.length) fail('removed', `${removed.errors.length} error(s): ${removed.errors[0]}`);
  console.log(`check-footer-stage: removal with ${removed.open} frame(s) booked`);
  await page.close();
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`check-footer-stage: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log('check-footer-stage: the stage at the bottom turns without a ResizeObserver loop (4 turns, 16 fast turns, text size, removal)');
