// Calendar dayId: an ErrorSummary link leads to a day of the Calendar, also in another month (N-007).
//
//   The page: scripts/fixtures/calendar-day-id.tsx (Ocean dark), bundled here with esbuild into a temp dir.
//   1. ids: every day of the shown month has an id, stay-… and other-… in two Calendars that show the same month, none
//      twice in the page; a Calendar without dayId has none.
//   2. Full night, across months: range 2026-12-30 → 2027-01-02 with January shown. The check shows December, the link
//      (Enter on it) focuses the button of 2026-12-31: one Tab stop of the grid (tabindex 0), its name says the date.
//   3. Closed day inside a range: 2027-01-04 → 2027-01-07. The link focuses 2027-01-05 (aria-disabled, still focusable).
//   4. Arrow keys from the focused day move on (→ = the next day), so the keyboard goes on from the error.
//   5. The keyboard only, from the top of the page: pick 潮の間 and a range, 空室を確認 → the summary has the focus →
//      Tab, Enter: the day → pick another range → the old error goes → 空室を確認 → the answer has the focus.
//      潮の間 stays pressed all the way. Once over the full night of 12-31 (January shown), once over the closed
//      01-05 (December shown): Enter on the closed day itself changes nothing.
//   Each at 1280 × 800 and 320 × 640, and 320 × 640 with the default text size 32px (Page.setFontSizes): no sideways
//   overflow.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:calendar-day-id
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { root, sleep, startSite } from './site-browser.mjs';

const failures = [];
const fail = (where, what) => failures.push(`${where}  ${what}`);

const dist = mkdtempSync(join(tmpdir(), 'nf-calendar-day-id-'));
await build({
  entryPoints: [join(root, 'scripts/fixtures/calendar-day-id.tsx')],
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
  '<!DOCTYPE html><html lang="ja" data-theme="ocean" data-mode="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>calendar dayId</title><link rel="stylesheet" href="/fixture.css"></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>',
);
process.env.SITE_DIST = dist;
const site = await startSite('check-calendar-day-id');

const FOCUS = `(() => { const a = document.activeElement; return { id: a.id, name: a.getAttribute('aria-label') ?? '', tab: a.tabIndex,
  month: document.querySelector('.stay .nf-calendar__title')?.textContent, over: document.documentElement.scrollWidth - document.documentElement.clientWidth } })()`;
const key = async (page, k, code, vk) => {
  await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk, text: k === 'Enter' ? '\r' : undefined });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk });
  await sleep(150);
};

const STATE = `(() => { const a = document.activeElement; const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
  return { id: a.id, text: a.textContent.trim(), summary: a.classList.contains('nf-error-summary'), link: a.getAttribute('href'), free: a.classList.contains('free'),
    room: document.querySelector('[aria-label="客室"] [aria-pressed="true"]')?.textContent, errors: document.querySelectorAll('.nf-error-summary__link').length,
    twice: ids.length - new Set(ids).size, month: document.querySelector('.stay .nf-calendar__title').textContent,
    ends: [...document.querySelectorAll('.stay .nf-calendar__day[data-selected]')].map((b) => b.id.slice(5)).join(' '),
    seen: (() => { const r = a.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })(),
    over: document.documentElement.scrollWidth - document.documentElement.clientWidth } })()`;
const KEYS = { Tab: 9, Enter: 13, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };

/** 5. first / again = the keys that pick the range (from today, from the day of the error); back = show the month before, then confirm. */
async function byKeyboard(page, where, { first, back, want, month, again, ends, answer }) {
  const press = async (list) => { for (const k of list) await key(page, k, k, KEYS[k]); };
  const expect = async (step, checks) => {
    await sleep(300);
    const s = await page.eval(STATE);
    for (const [name, value] of Object.entries({ room: '潮の間', twice: 0, seen: true, ...checks })) {
      if (s[name] !== value) fail(`${where} ${step}`, `${name} ${JSON.stringify(s[name])}, want ${JSON.stringify(value)}`);
    }
    if (s.over > 0) fail(`${where} ${step}`, `${s.over}px sideways overflow`);
  };
  const tabTo = async (test) => {
    for (let i = 0; i < 12; i++) {
      await press(['Tab']);
      if (await page.eval(`(() => { const a = document.activeElement; return !!(${test}); })()`)) return;
    }
    fail(where, `Tab does not reach ${test}`);
  };
  await page.send('Page.navigate', { url: `${site.origin}/index.html` });
  await sleep(1200);
  await tabTo(`a.textContent === '潮の間'`);
  await press(['Enter']);
  await tabTo(`a.id.startsWith('stay-')`);
  await press(first);
  if (back) {
    // Shift+Tab: next month, today, previous month
    for (let i = 0; i < 3; i++) {
      await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers: 8 });
      await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers: 8 });
    }
    await press(['Enter']);
    await expect('previous month', { month: '2026年12月' });
  }
  await tabTo(`a.classList.contains('confirm')`);
  await press(['Enter']);
  await expect('confirmed', { summary: true, errors: 1, month });
  await press(['Tab']);
  await expect('link', { link: `#stay-${want}` });
  await press(['Enter']);
  await expect('the day', { id: `stay-${want}`, errors: 1 });
  if (back) {
    // the closed day is not picked: the range and the error stay
    await press(['Enter']);
    await expect('Enter on the closed day', { id: `stay-${want}`, errors: 1, ends: '2027-01-04 2027-01-07' });
  }
  await press(again);
  await expect('picked again', { errors: 0, ends });
  await tabTo(`a.classList.contains('confirm')`);
  await press(['Enter']);
  await expect('confirmed again', { free: true, errors: 0, text: answer });
}

async function toError(page, where, range, want) {
  await page.eval(`window.__set(${range.join(',')})`);
  await sleep(200);
  await page.eval('window.__check()');
  await sleep(300);
  const link = await page.eval(`(() => { const a = document.querySelector('.nf-error-summary__link'); if (!a) return null; a.focus(); return a.getAttribute('href') })()`);
  if (link !== `#stay-${want}`) return fail(where, `link ${link ?? '(none)'}, want #stay-${want}`);
  await key(page, 'Enter', 'Enter', 13);
  await sleep(300);
  const f = await page.eval(FOCUS);
  if (f.id !== `stay-${want}`) fail(where, `focus on ${f.id || f.name || '(no id)'} after the link, want stay-${want}`);
  if (f.tab !== 0) fail(where, `the focused day is not the grid's Tab stop (tabindex ${f.tab})`);
  const [y, m, d] = want.split('-').map(Number);
  if (!f.name.includes(`${y}年${m}月${d}日`)) fail(where, `name "${f.name}" does not say ${y}年${m}月${d}日`);
  if (f.over > 0) fail(where, `${f.over}px sideways overflow`);
  return f;
}

try {
  for (const [w, h, big] of [[1280, 800, false], [320, 640, false], [320, 640, true]]) {
    const where = `${w}×${h}${big ? ' text 32px' : ''}`;
    const page = await site.newPage({ width: w, height: h });
    const before = failures.length;
    try {
      if (big) await page.send('Page.setFontSizes', { fontSizes: { standard: 32 } });
      await page.send('Page.navigate', { url: `${site.origin}/index.html` });
      await sleep(1500);
      // 1. ids
      const ids = await page.eval(`(() => { const all = [...document.querySelectorAll('.nf-calendar__day[id]')].map((b) => b.id);
        return { all: all.length, unique: new Set(all).size, plain: document.querySelectorAll('.plain .nf-calendar__day[id]').length,
          days: document.querySelectorAll('.nf-calendar:not(.plain) .nf-calendar__day').length, stay: document.querySelectorAll('.stay [id^="stay-"]').length, other: document.querySelectorAll('.other [id^="other-"]').length, first: all[0] } })()`);
      if (ids.all !== ids.days || ids.unique !== ids.all) fail(where, `${ids.all} ids (${ids.unique} unique) on ${ids.days} days`);
      if (ids.stay !== 31 || ids.other !== 31) fail(where, `${ids.stay} stay- and ${ids.other} other- ids, want 31 each`);
      if (ids.plain) fail(where, `${ids.plain} ids in the Calendar without dayId`);
      if (ids.first !== 'stay-2026-12-01') fail(where, `first id ${ids.first}, want stay-2026-12-01`);
      // 2. full night across months (January shown first)
      await page.eval(`document.querySelector('.stay .nf-calendar__step[aria-label="次の月"]').click()`);
      await sleep(300);
      const f2 = await toError(page, `${where} full night`, [2026, 12, 30, 2027, 1, 2], '2026-12-31');
      if (f2 && !String(f2.month).includes('12月')) fail(`${where} full night`, `month ${f2.month}, want 12月`);
      // 4. arrow keys go on from there
      await key(page, 'ArrowRight', 'ArrowRight', 39);
      await sleep(300);
      const f4 = await page.eval(FOCUS);
      if (f4.id !== 'stay-2027-01-01') fail(`${where} arrow`, `→ moved to ${f4.id || '(no id)'}, want stay-2027-01-01`);
      // 3. closed day inside a range
      await toError(page, `${where} closed day`, [2027, 1, 4, 2027, 1, 7], '2027-01-05');
      // 5. the keyboard only
      const right = (n) => Array(n).fill('ArrowRight');
      const left = (n) => Array(n).fill('ArrowLeft');
      await byKeyboard(page, `${where} keyboard, full night`, {
        first: [...right(10), 'Enter', ...right(3), 'Enter'], want: '2026-12-31', month: '2026年12月',
        again: [...left(3), 'Enter', ...right(2), 'Enter'], ends: '2026-12-28 2026-12-30', answer: '潮の間　12月28日〜12月30日は空室です。',
      });
      await byKeyboard(page, `${where} keyboard, closed day`, {
        first: ['ArrowDown', 'ArrowDown', 'ArrowRight', 'Enter', ...right(3), 'Enter'], back: true, want: '2027-01-05', month: '2027年1月',
        again: ['ArrowRight', 'Enter', ...right(2), 'Enter'], ends: '2027-01-06 2027-01-08', answer: '潮の間　1月6日〜1月8日は空室です。',
      });
      console.log(`${failures.length === before ? '✓' : '✗'} ${where}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`check:calendar-day-id: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log('check:calendar-day-id: passed');
