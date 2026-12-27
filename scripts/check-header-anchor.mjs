// Header's menu: after a link to a place in this page, the focus is on that place and the next Tab goes on from there;
// after any other close it is on the menu button (Codex N-005).
//
//   The page: scripts/fixtures/header-anchor.tsx, bundled here with esbuild into a temp dir.
//   standard (drawer, full-screen menu, both) · ocean · mist × 375×667・1280×800 (the drawer of menu="responsive": 375 only):
//   1. Enter, or a mouse click, on a link to: a heading, a section (its heading; the one of aria-labelledby), a
//      box without a heading, an input, an encoded id, a child link, a link in drawerActions. The menu is closed, the
//      focus is on the place, the place is at the top of the screen as after a plain link, the next Tab = its own link,
//      and no tabindex stays behind. The ring shows after the keyboard, not after the mouse.
//   2. Esc, the close button, a link whose place does not exist, a link opened with Ctrl / Cmd: the menu button.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:header-anchor
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { pool, root, startSite } from './site-browser.mjs';

const dist = mkdtempSync(join(tmpdir(), 'nf-header-anchor-'));
await build({
  entryPoints: [join(root, 'scripts/fixtures/header-anchor.tsx')], bundle: true, outdir: dist, entryNames: 'fixture', format: 'esm', jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' }, loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' }, logLevel: 'error',
});
writeFileSync(join(dist, 'index.html'), '<!DOCTYPE html><html lang="ja" data-theme="base" data-mode="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>header anchor</title><link rel="stylesheet" href="/fixture.css"></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>');
process.env.SITE_DIST = dist;
const site = await startSite('check-header-anchor');

const failures = [];
let count = 0;
// link (in the menu) → the focused element, the place that scrolls to the top, its own link
const PLACES = {
  'a[href="#heading"]': ['#heading', '#heading', 'after-heading'],
  '.nf-navigation a[href="#section"]': ['#section h2', '#section', 'after-section'],
  'a[href="#named"]': ['#name', '#named', 'after-named'],
  'a[href="#box"]': ['#box', '#box', 'after-box'],
  'a[href="#field"]': ['#field', '#field', 'after-field'],
  'a[href="#%E6%BD%AE"]': ['#潮', '#潮', 'after-潮'],
  '.in-actions': ['#section h2', '#section', 'after-section'],
};
const POPUP = '[role="dialog"]';
const BUTTON = '.nf-header .nf-header__menu-button';
async function key(page, name, code, text, modifiers = 0) {
  await page.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: name, code: name, windowsVirtualKeyCode: code, text, modifiers });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code: name, windowsVirtualKeyCode: code, modifiers });
}
const enter = (page, modifiers) => key(page, 'Enter', 13, '\r', modifiers);
// resolves to whether `test` came true within 3s
const until = (page, test) => page.eval(`new Promise((done) => { const t = performance.now(); const f = () => (${test}) ? done(true) : performance.now() - t > 3000 ? done(false) : requestAnimationFrame(f); f(); })`);
async function click(page, selector, modifiers = 0) {
  const p = await page.eval(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: 'nearest', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  for (const type of ['mousePressed', 'mouseReleased']) await page.send('Input.dispatchMouseEvent', { type, ...p, button: 'left', clickCount: 1, modifiers });
}

const jobs = [['standard', 'responsive'], ['standard', 'always'], ['standard', 'both'], ['ocean', 'always'], ['mist', 'always']]
  .flatMap(([variant, menu]) => (menu === 'responsive' ? [[375, 667]] : [[375, 667], [1280, 800]]).map((size) => ({ variant, menu, size })));
try {
  await pool(site, jobs, 4, {}, async ({ variant, menu, size }, page) => {
    await page.resize(...size);
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    let n = 0;
    const open = async (fail) => {
      await page.send('Page.navigate', { url: `${site.origin}/index.html?variant=${variant}&menu=${menu}&n=${n++}` });
      if (!(await until(page, `document.querySelector('${BUTTON}') && location.search.endsWith('n=${n - 1}')`))) return fail('the page does not load');
      await page.eval(`document.querySelector('${BUTTON}').focus(); true`);
      await enter(page);
      if (!(await until(page, `document.querySelector('${POPUP} .in-actions') && document.querySelector('${POPUP}').contains(document.activeElement)`))) return fail('the menu does not open');
      return true;
    };
    for (const [link, [focus, place, next]] of Object.entries(PLACES)) {
      for (const by of ['keyboard', 'mouse']) {
        const fail = (what) => void failures.push(`${variant} ${menu} ${size.join('×')} ${link} ${by}  ${what}`);
        count++;
        if (!(await open(fail))) continue;
        if (by === 'mouse') await click(page, `${POPUP} ${link}`);
        else {
          await page.eval(`document.querySelector(${JSON.stringify(`${POPUP} ${link}`)}).focus(); true`);
          await enter(page);
        }
        if (!(await until(page, `!document.querySelector('${POPUP}')`))) { fail('the menu stays open'); continue; }
        await page.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
        const s = await page.eval(`(() => { const a = document.activeElement, p = document.querySelector('${place}');
          return { on: a === document.querySelector('${focus}'), name: a.id || a.className || a.tagName, ring: a.matches(':focus-visible'),
            top: Math.round(p.getBoundingClientRect().top - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) - (parseFloat(getComputedStyle(p).scrollMarginTop) || 0)),
            end: innerHeight + scrollY >= document.documentElement.scrollHeight - 1 }; })()`);
        if (!s.on) fail(`the focus is on ${s.name}, want ${focus}`);
        if (focus !== '#field' && s.ring !== (by === 'keyboard')) fail(`the ring is ${s.ring ? 'shown' : 'not shown'}`);
        if (Math.abs(s.top) > 1 && !s.end) fail(`the place is ${s.top}px from where a link lands`);
        await key(page, 'Tab', 9);
        const t = await page.eval(`(() => { const a = document.activeElement; return { on: a.classList.contains('${next}'), name: a.id || a.className || a.tagName, left: document.querySelectorAll('main [tabindex]').length }; })()`);
        if (!t.on) fail(`Tab goes to ${t.name}, want ${next}`);
        if (t.left) fail('a tabindex stays behind');
      }
    }
    for (const how of ['Esc', 'close button', 'no such place', 'new tab']) {
      const fail = (what) => void failures.push(`${variant} ${menu} ${size.join('×')} ${how}  ${what}`);
      count++;
      if (!(await open(fail))) continue;
      if (how === 'Esc') await key(page, 'Escape', 27);
      else if (how === 'close button') {
        await page.eval(`document.querySelector('${POPUP} :is(.nf-header__menu-button, .nf-header__close)').focus(); true`);
        await enter(page);
      } else if (how === 'no such place') await click(page, `${POPUP} a[href="#nowhere"]`);
      else
        // no real new tab: the click with the modifier, its default stopped
        await page.eval(`(() => { addEventListener('click', (e) => e.preventDefault(), { once: true }); document.querySelector('${POPUP} a[href="#box"]').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true, metaKey: true })); return true; })()`);
      if (!(await until(page, `!document.querySelector('${POPUP}')`))) { fail('the menu stays open'); continue; }
      if (!(await until(page, `document.activeElement === document.querySelector('${BUTTON}')`))) fail(`the focus is on ${await page.eval('document.activeElement.id || document.activeElement.tagName')}, not on the menu button`);
    }
  });
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}
if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join('\n'));
  console.error(`check-header-anchor: ${failures.length} failures in ${count} closes`);
  process.exit(1);
}
console.log(`check-header-anchor: ${count} closes of the menu leave the focus in place`);
