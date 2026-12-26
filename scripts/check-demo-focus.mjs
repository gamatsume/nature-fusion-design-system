// Tab in the full-screen demos (site/src/demos/DemoShell.tsx): the focused control is on the screen right after the key,
// not after a smooth scroll (WCAG 2.4.7; Codex N-005).
//
//   5 demos (the 4 Themes) × 375×667・568×320・1280×800 × reduced motion and motion:
//   1. Tab from the top, 40 stops (a short page: round to its first control again): 2 frames after each key the middle of the focused control is on the screen
//      (a control taller than the screen: a part of it). What lies over it is not looked at.
//      In Header (it slides back in on focus, and so does its skip link): on the screen within 500ms, the page itself still.
//   2. Enter on an in-page link: with motion the page still scrolls smoothly (several steps), with reduced motion it jumps.
//      Tab 100ms into that scroll: the focused control is on the screen right away.
//   3. Whale Song's 5 pages below pc (375×667・568×320, and with the text at 200%), round the page by Tab: the depth gauge
//      fixed to the bottom edge never covers the whole of the focused control (2.4.11).
//   4. A result that comes later, or right after a press, leaves the next control where it is (text at 100% and 200%):
//      Kokeniwa's feed (更新 → fails after 1.2s → 再試行 → the news): the tabs under the Alert, from 更新中 to the result;
//      the dialogs of Kikyo (カートに入れる) and Hidamari (包む): the buttons under the result line.
//   WebGL is off (the Effects draw their still look): the check is about scroll and focus, and runs beside others.
//
// Chrome: CHROME_PATH, else the usual install paths. Needs site-dist (npm run site:build). Exits 1 on a failure.
// Run: npm run check:demo-focus (DEMOS=kikyo, MOTION=reduce limit a run)
import { only, pool, sleep, startSite } from './site-browser.mjs';

const DEMOS = ['kikyo', 'hidamari', 'asagiri', 'whale-song', 'kokeniwa'];
const INIT = `{ const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { return /webgl|webgpu/.test(kind) ? null : get.call(this, kind, ...rest); }; }`;
const failures = [];
let stops = 0;
let links = 0;
let rounds = 0;
const site = await startSite('check-demo-focus');

const STATE = `(() => {
  const a = document.activeElement;
  if (!a || a === document.body) return null;
  const r = a.getBoundingClientRect(), y = r.top + r.height / 2, x = r.left + r.width / 2;
  const tall = r.height > innerHeight;
  return { name: (a.getAttribute('aria-label') || a.textContent.trim() || a.getAttribute('name') || a.tagName).slice(0, 24),
    seen: x >= 0 && x <= innerWidth && (tall ? r.bottom > 0 && r.top < innerHeight : y >= 0 && y <= innerHeight), top: Math.round(r.top), header: !!a.closest('.nf-header') };
})()`;
async function key(page, name, code, text) {
  await page.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: name, code: name, windowsVirtualKeyCode: code, text });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code: name, windowsVirtualKeyCode: code });
}
const frames = (page) => page.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
// focuses the first in-page link whose target is off its place and near enough to scroll smoothly (2 viewport heights)
const LINK = `(() => {
  for (const a of document.querySelectorAll('.demo a[href^="#"]')) {
    const target = document.getElementById(a.hash.slice(1));
    if (!target || a.closest('[inert]') || !a.getClientRects().length || getComputedStyle(a).visibility === 'hidden') continue;
    a.focus({ preventScroll: true });
    a.scrollIntoView({ block: 'center', behavior: 'instant' });
    const far = Math.abs(target.getBoundingClientRect().top);
    if (document.activeElement === a && far > 150 && far < innerHeight * 1.9) {
      window.steps = new Set([scrollY]);
      addEventListener('scroll', () => steps.add(scrollY));
      return a.hash;
    }
  }
  return null;
})()`;

const jobs = only(DEMOS, 'DEMOS').flatMap((demo) => [[375, 667], [568, 320], [1280, 800]].flatMap((size) => only(['reduce', 'no-preference'], 'MOTION').map((motion) => ({ demo, size, motion }))));
await pool(site, jobs, 4, {}, async ({ demo, size, motion }, page) => {
  const fail = (what) => failures.push(`${demo} ${size.join('×')} ${motion === 'reduce' ? 'reduced motion' : 'motion'}  ${what}`);
  await page.resize(...size);
  const load = () => page.load(`/demos/${demo}`, 'base', 'light', { motion, init: INIT });
  let loaded = await load();
  if (!loaded.ok) return fail(loaded.reason);
  let n = 0;
  for (let i = 0; i < 40; i++) {
    await key(page, 'Tab', 9);
    await frames(page);
    let s = await page.eval(STATE);
    if (!s) { // past the last control: the next Tab goes round to the first one, and its focus comes a little later
      await key(page, 'Tab', 9);
      for (let w = 0; w < 50 && !(await page.eval(STATE)); w++) await sleep(5);
      await frames(page);
      s = await page.eval(STATE);
      if (!s) { fail('Tab does not come back to the page'); break; }
      rounds++;
    }
    n++;
    if (!s.seen && s.header) {
      const y = await page.eval('scrollY');
      for (let w = 0; w < 20 && !s.seen; w++) { await sleep(25); s = await page.eval(STATE); }
      if ((await page.eval('scrollY')) !== y) fail(`Tab ${n}: the page still scrolls under ${s.name}`);
    }
    if (!s.seen) fail(`Tab ${n}: ${s.name} is off the screen right after the key (top ${s.top})`);
  }
  stops += n;
  if (n < 5) fail(`Tab reaches ${n} controls only`);

  for (const tab of [false, true]) {
    loaded = await load();
    if (!loaded.ok) return fail(loaded.reason);
    const hash = await page.eval(LINK);
    if (!hash) return fail('no in-page link to try');
    links++;
    await frames(page);
    await key(page, 'Enter', 13, '\r');
    await sleep(tab ? 100 : 1200);
    if (tab) {
      await key(page, 'Tab', 9);
      await frames(page);
      const s = await page.eval(STATE);
      if (s && !s.seen) fail(`Tab while the page scrolls to ${hash}: ${s.name} is off the screen (top ${s.top})`);
    } else {
      const steps = await page.eval('steps.size - 1');
      if (motion === 'reduce' ? steps > 2 : steps < 4) fail(`${hash}: the page moves in ${steps} steps`);
    }
  }
});

// 3. the depth gauge over the bottom edge. Reduced motion: it is in its place right after the scroll
const COVER = `(() => {
  const a = document.activeElement, g = document.querySelector('.nf-depth-gauge');
  if (!a || a === document.body) return null;
  const r = a.getBoundingClientRect(), b = g.getBoundingClientRect();
  return { name: (a.getAttribute('aria-label') || a.textContent.trim() || a.getAttribute('name') || a.tagName).slice(0, 24), first: a === window.firstStop,
    covered: !g.contains(a) && r.right > b.left && r.left < b.right && r.top >= b.top - 1 && r.top < innerHeight, top: Math.round(r.top), gauge: Math.round(b.top) };
})()`;
const gaugeJobs = only(DEMOS, 'DEMOS').includes('whale-song') ? ['', '/research', '/whales', '/tours', '/about'].flatMap((path) => [[375, 667], [568, 320]].flatMap((size) => [100, 200].map((text) => ({ path, size, text })))) : [];
let gaugeStops = 0;
await pool(site, gaugeJobs, 4, {}, async ({ path, size, text }, page) => {
  const fail = (what) => failures.push(`whale-song${path} ${size.join('×')} text ${text}%  ${what}`);
  await page.resize(...size);
  const loaded = await page.load(`/demos/whale-song${path}`, 'base', 'dark', { init: INIT });
  if (!loaded.ok) return fail(loaded.reason);
  if (text !== 100) await page.eval(`document.documentElement.style.fontSize = '${text}%'; true`);
  let n = 0;
  for (let i = 0; i < 100; i++) {
    await key(page, 'Tab', 9);
    await frames(page);
    await frames(page); // the gauge's own frame after the scroll
    const s = await page.eval(COVER);
    if (!s || s.first) { if (n) break; continue; }
    if (!n) await page.eval('window.firstStop = document.activeElement; true');
    n++;
    if (s.covered) fail(`${s.name} is under the depth gauge (top ${s.top}, gauge ${s.gauge})`);
  }
  if (n < 15) fail(`Tab reaches ${n} controls only`);
  gaugeStops += n;
});

// 4. the place of the next control when a result comes
const FIND = `window.byText = (t, root) => [...root.querySelectorAll('button')].find((b) => b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden' && b.textContent.trim() === t);
window.topOf = (el) => Math.round(el.getBoundingClientRect().top);`;
const RESULTS = [
  { demo: 'kokeniwa', name: '更新 (fails)', root: '#feed', press: ['更新'], next: '[role=tab]', wait: 700, result: '再試行' },
  { demo: 'kokeniwa', name: '再試行 (succeeds)', root: '#feed', press: ['更新', '再試行'], next: '[role=tab]', wait: 700, result: '閉じる' },
  { demo: 'kikyo', name: 'カートに入れる', open: '.kikyo-tools__grid button', root: '[role=dialog]', press: ['カートに入れる'], next: '.nf-dialog__footer button', status: true },
  { demo: 'hidamari', name: '包む', openText: '器を包む', root: '[role=dialog]', press: ['包む'], next: '.nf-dialog__footer button', status: true },
];
const resultJobs = RESULTS.filter((r) => only(DEMOS, 'DEMOS').includes(r.demo)).flatMap((r) => [[320, 568], [375, 667], [568, 320], [1280, 800]].flatMap((size) => [100, 200].map((text) => ({ ...r, size, text }))));
let results = 0;
await pool(site, resultJobs, 4, {}, async (job, page) => {
  const fail = (what) => failures.push(`${job.demo} ${job.size.join('×')} text ${job.text}%  ${job.name}: ${what}`);
  await page.resize(...job.size);
  const loaded = await page.load(`/demos/${job.demo}`, 'base', 'light', { init: INIT });
  if (!loaded.ok) return fail(loaded.reason);
  await page.eval(`${FIND} document.documentElement.style.fontSize = '${job.text}%'; true`);
  await sleep(300);
  if (job.open || job.openText) {
    await page.eval(job.open ? `document.querySelector('${job.open}').click()` : `byText('${job.openText}', document).click()`);
    await sleep(700);
  }
  const at = () => page.eval(`topOf(document.querySelector('${job.root}').querySelector('${job.next}'))`);
  const press = (label) => page.eval(`(() => { const b = byText('${label}', document.querySelector('${job.root}')); b?.focus(); b?.click(); return !!b; })()`);
  for (const label of job.press.slice(0, -1)) {
    if (!(await press(label))) return fail(`no button ${label}`);
    await sleep(1500);
  }
  const last = job.press.at(-1);
  // in a dialog the press itself brings the result; on the feed it opens 更新中, and the result comes later
  let before = await at();
  if (!(await press(last))) return fail(`no button ${last}`);
  if (job.wait) { await sleep(job.wait); before = await at(); await sleep(900); } else await sleep(300);
  const came = await page.eval(job.status ? `document.querySelector('${job.root} [role=status]').textContent.trim().length > 0` : `!!byText('${job.result}', document.querySelector('${job.root}'))`);
  if (!came) return fail('the result did not come');
  const moved = (await at()) - before;
  if (Math.abs(moved) > 1) fail(`the next control moves ${moved}px when the result comes`);
  results++;
});

await site.close();
for (const f of failures.sort()) console.log(`FAIL ${f}`);
console.log(failures.length ? `check-demo-focus: ${failures.length} failure(s)` : `check-demo-focus: ${stops} stops of Tab (${rounds} times round the page) and ${links} in-page links stay on the screen, ${gaugeStops} stops clear of the depth gauge, ${results} results leave the next control in its place`);
process.exit(failures.length ? 1 : 0);
