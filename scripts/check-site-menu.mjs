// The site's menu below pc (site/src/Layout.tsx): the page is reached by Tab, and the menu never hides the focus (N-005).
//
//   4 Themes × 375×667・568×320, /principles/about, at the top of the page and scrolled down. From the open menu:
//   1. Esc, and the menu button: closed, the focus is on the menu button.
//   2. Tab past the last item: closed when the focus reaches the page.
//   3. Enter on the link of this same page: closed, the focus is on the menu button.
//   4. Enter on the link of another page: that page, closed.
//   After each, Tab reaches a control of <main> that is on the screen, with nothing over it (the bar, the menu, the scrim).
//   With reduced motion and with motion (the page scrolls smoothly to in-page links). Looked at twice, reported apart:
//   right after the key (2 frames: the focus must not wait for a scroll) and once the page has stopped moving.
//   Then 12 more Tabs without a pause (a held key): each focused control is on the screen right away, and the smooth
//   scroll of in-page links is still on. It stays off for 40ms after Tab (the focus comes late when Tab goes round the
//   page), and is back on Enter at once.
//   While the menu is open, every item reached by Tab is on the screen too.
//
// Chrome: CHROME_PATH, else the usual install paths. Needs site-dist (npm run site:build). Exits 1 on a failure.
// Run: npm run check:site-menu (THEMES=moss, MOTION=reduce limit a run)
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
// the page has not moved for 6 frames (at most 3s): resolves to whether it stopped
const settled = (page) => page.eval(`new Promise((done) => {
  let y = scrollY, still = 0; const t = performance.now();
  const f = () => { still = scrollY === y ? still + 1 : 0; y = scrollY; if (still >= 6) done(true); else if (performance.now() - t > 3000) done(false); else requestAnimationFrame(f); };
  requestAnimationFrame(f);
})`);
const enter = (page) => key(page, 'Enter', 13, '\r');

const jobs = only(Object.keys(themeModes), 'THEMES').flatMap((theme) => [[375, 667], [568, 320]].flatMap((size) => [0, 600].flatMap((y) => only(['reduce', 'no-preference'], 'MOTION').map((motion) => ({ theme, size, y, motion })))));
await pool(site, jobs, 4, {}, async ({ theme, size, y, motion }, page) => {
  await page.resize(...size);
  // the page's scroll bar shows for a moment after a scroll, over the right end of a link
  await page.send('Emulation.setScrollbarsHidden', { hidden: true });
  for (const how of ['Esc', 'button', 'Tab', 'same page', 'other page']) {
    const where = `${theme} ${size.join('×')} y${y} ${motion === 'reduce' ? 'reduced motion' : 'motion'} ${how}`;
    const fail = (what) => failures.push(`${where}  ${what}`);
    count++;
    const loaded = await page.load(PAGE, theme, themeModes[theme][0], { motion });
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
    else {
      if (!s.seen) fail(`${s.name} is hidden right after the key`);
      if (!(await settled(page))) fail('the page does not stop moving');
      else if (!(await page.eval(STATE)).seen) fail(`${s.name} is hidden once the page has stopped`);
      if (how === 'Tab') {
        for (let i = 0; i < 12; i++) {
          await key(page, 'Tab', 9);
          const t = await page.eval(STATE);
          if (t.where === 'main' && !t.seen) fail(`held Tab: ${t.name} is hidden right after the key`);
        }
        // timed in the page (its own timers keep their order on a busy machine)
        const [late, onEnter, after] = await page.eval(`(async () => {
          const now = () => getComputedStyle(document.documentElement).scrollBehavior, wait = (ms) => new Promise((r) => setTimeout(r, ms));
          const press = (key) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
          press('Tab'); await wait(40); const late = now();
          press('Tab'); press('Enter'); const onEnter = now();
          press('Tab'); await wait(300); return [late, onEnter, now()];
        })()`);
        const smooth = motion === 'reduce' ? 'auto' : 'smooth';
        if (late !== 'auto') fail(`40ms after Tab the page scrolls with ${late}`);
        if (onEnter !== smooth || after !== smooth) fail(`in-page links scroll with ${onEnter} on Enter, ${after} 300ms after Tab`);
      }
    }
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
