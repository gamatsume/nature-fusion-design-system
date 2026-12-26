// The site's menu below pc (site/src/Layout.tsx): the page is reached by Tab, and the menu never hides the focus (N-005).
//
//   4 Themes × 375×667・568×320, /principles/about, at the top of the page and scrolled down. From the open menu:
//   1. Esc, and the menu button: closed, the focus is on the menu button.
//   2. Tab past the last item: closed when the focus reaches the page.
//   3. Enter on the link of this same page: closed, the focus is on the menu button.
//   4. Enter on the link of another page: that page, closed.
//   After each, Tab reaches a control of <main> that is on the screen, with nothing over it (the bar, the menu, the scrim).
//   While the menu is open, every item reached by Tab is on the screen too.
//
// Chrome: CHROME_PATH, else the usual install paths. Needs site-dist (npm run site:build). Exits 1 on a failure.
// Run: npm run check:site-menu (THEMES=moss limits a run)
import { only, pool, sleep, startSite, themeModes } from './site-browser.mjs';

const PAGE = '/principles/about';
const OTHER = '/principles/getting-started';
const failures = [];
let count = 0;
const site = await startSite('check-site-menu');

// the focused control: where it is, and whether its middle and its ends are on top
const STATE = `(() => {
  const a = document.activeElement, open = document.querySelector('#site-nav').dataset.open === 'true';
  if (!a || a === document.body) return { open, where: 'body', name: 'body' };
  const r = a.getBoundingClientRect(), y = r.top + r.height / 2;
  const seen = [r.left + 3, r.left + r.width / 2, r.right - 3].every((x) => { const e = document.elementFromPoint(x, y); return !!e && (a.contains(e) || e.contains(a) && !!e.closest('main, .site-header')); });
  return { open, seen, path: location.pathname, name: (a.textContent.trim() || a.getAttribute('aria-label') || a.tagName).slice(0, 24),
    where: a.closest('main') ? 'main' : a.matches('.site-menu-button') ? 'button' : a.closest('#site-nav') ? 'menu' : 'other' };
})()`;
async function key(page, name, code, text) {
  await page.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: name, code: name, windowsVirtualKeyCode: code, text });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code: name, windowsVirtualKeyCode: code });
  await page.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
}
const enter = (page) => key(page, 'Enter', 13, '\r');

const jobs = only(Object.keys(themeModes), 'THEMES').flatMap((theme) => [[375, 667], [568, 320]].flatMap((size) => [0, 600].map((y) => ({ theme, size, y }))));
await pool(site, jobs, 4, {}, async ({ theme, size, y }, page) => {
  await page.resize(...size);
  // the page's scroll bar shows for a moment after a scroll, over the right end of a link
  await page.send('Emulation.setScrollbarsHidden', { hidden: true });
  for (const how of ['Esc', 'button', 'Tab', 'same page', 'other page']) {
    const where = `${theme} ${size.join('×')} y${y} ${how}`;
    const fail = (what) => failures.push(`${where}  ${what}`);
    count++;
    const loaded = await page.load(PAGE, theme, themeModes[theme][0]);
    if (!loaded.ok) { fail(loaded.reason); continue; }
    await page.eval(`scrollTo({ top: ${y}, behavior: 'instant' }); document.querySelector('.site-menu-button').focus({ preventScroll: true }); true`);
    await enter(page);
    if (!(await page.eval(STATE)).open) { fail('the menu did not open'); continue; }
    let s;
    if (how === 'Esc') await key(page, 'Escape', 27);
    else if (how === 'button') await enter(page);
    else if (how !== 'Tab') {
      await page.eval(`document.querySelector('#site-nav a[href="${how === 'same page' ? PAGE : OTHER}"]').focus(); true`);
      await enter(page);
    }
    if (how === 'other page') {
      for (let i = 0; i < 50 && !(await page.eval(`location.pathname === '${OTHER}' && !!document.querySelector('main h1') && document.querySelector('#site-nav').dataset.open === 'false'`)); i++) await sleep(100);
      await sleep(300);
    }
    if (how !== 'Tab') {
      s = await page.eval(STATE);
      if (s.open) fail('the menu stays open');
      if (how !== 'other page' && s.where !== 'button') fail(`the focus is on ${s.name}, not on the menu button`);
    }
    for (let i = 0; i < 60; i++) {
      await key(page, 'Tab', 9);
      s = await page.eval(STATE);
      if (s.where === 'main') break;
      if (s.where === 'menu' && !s.seen) fail(`${s.name} (menu) is not on the screen`);
    }
    if (s.where !== 'main') fail(`Tab does not reach the page (${s.name})`);
    else if (s.open) fail(`the focus is in the page (${s.name}) and the menu is open`);
    else if (!s.seen) fail(`${s.name} is hidden`);
    if (how === 'other page' && s.path !== OTHER) fail(`still on ${s.path}`);
  }
});
await site.close();
if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join('\n'));
  console.error(`check-site-menu: ${failures.length} failures in ${count} moves`);
  process.exit(1);
}
console.log(`check-site-menu: ${count} moves from the open menu reach the page`);
