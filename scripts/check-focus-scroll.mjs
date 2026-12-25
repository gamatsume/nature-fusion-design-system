// Tab scrolls a control into view with its whole focus ring, and nothing else moves (N-013, src/components/_shared/focus.css).
//
//   The page: scripts/fixtures/focus-scroll.tsx, bundled here with esbuild into a temp dir, with two stylesheets: as built,
//   and with the scroll-margin of focus.css taken out ("before"). Each state opens in both.
//   1. Rings: Tab to the end of the page and Shift+Tab back. The ring of every control that has one is inside the screen
//      (below the stuck bar), also inside a Table with a sticky header.
//      4 Themes × 320×568・568×320・375×667 (touch) × text 100%・200%, without a bar; with Header and with a sticky
//      AppHeader: base, 100%.
//      The Table's own region too, unless it is taller than the screen (with its
//      scroll-margin and the root's scroll-padding: the browser then lines up one edge only).
//   2. Same place as before: anchors to a link, a button, the ErrorSummary and an Accordion item; a field reached from the
//      ErrorSummary; focus on a link in the stuck bar.
//      A Table that scrolls sideways: Tab in from its right end, Shift+Tab back to the region and Space on a checkbox
//      leave it at the same scrollLeft.
//   3. The page's own scroll-margin (an element selector, an inline style) wins.
//   4. Textarea (N-014, src/components/_shared/useRevealOnTab.ts): Chrome brings the caret into view, not the box. Tab and
//      Shift+Tab from a link at the edge, empty and 30 lines with the caret at the start, in the middle and at the end, 3
//      and 8 rows, autoResize, inside a scroller, text 100 and 200%: the box with its ring and the caret are on the screen,
//      the selection is kept, typing does not scroll. A box taller than the screen: the caret is on the screen. A click
//      and focus(): the box is not scrolled (the browser alone).
//   5. The same Textarea as the first stop of an iframe (same origin and another one), entered with Tab and Shift+Tab from
//      the page around it: the whole box is on the screen, the caret too. Not scrolled: a click, focus() from the outer
//      page, a key typed before Tab is released, and a return to a field that already had the focus.
//   6. Controls in the header row of a Table (a sort Button), sticky or not, reached with Tab and Shift+Tab with the rows at
//      several depths and the top of the Table above, at and below the edge of the screen: the ring is whole, a sticky
//      header leaves the rows where they are, the sideways place is the same as without the rule of Table.css, the next row
//      is below the header, and the page's own inline scroll-padding wins.
//   7. ErrorSummary shown by a submit below it, twice, 2 and 12 errors, with and without a bar: it has the focus and its
//      title is on the screen; the whole of it when it has room.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:focus-scroll. BEFORE=1 runs parts 1, 4, 5, 6 and 7 with the "before" stylesheet, without the
// Textarea's scroll and with the scroll-padding for the rows also in the header row, and the ErrorSummary always
// brought to the nearest edge (it must fail).
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { root, sleep, startSite } from './site-browser.mjs';

const failures = [];
const fail = (where, what) => failures.push(`${where}  ${what}`);

const dist = mkdtempSync(join(tmpdir(), 'nf-focus-scroll-'));
await build({
  entryPoints: [join(root, 'scripts/fixtures/focus-scroll.tsx')],
  bundle: true,
  outdir: dist,
  entryNames: 'fixture',
  format: 'esm',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' },
  logLevel: 'error',
});
const css = readFileSync(join(dist, 'fixture.css'), 'utf8');
const RULE = /(:where\(\s*:focus-visible:not\(:target\)\s*\)\s*\{\s*)scroll-margin-block:[^;}]*;?/g;
const found = css.match(RULE)?.length ?? 0;
writeFileSync(join(dist, 'before.css'), css.replace(RULE, '$1'));
writeFileSync(
  join(dist, 'index.html'),
  `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>focus scroll</title><script>
const q = new URLSearchParams(location.search), h = document.documentElement;
h.dataset.theme = q.get('theme'); h.dataset.mode = q.get('theme') === 'ocean' ? 'dark' : 'light'; h.style.fontSize = q.get('size') + '%';
document.write('<link rel="stylesheet" href="/' + q.get('css') + '.css">');
${process.env.BEFORE ? 'HTMLTextAreaElement.prototype.scrollIntoView = () => {}; HTMLDivElement.prototype.scrollIntoView = function () { Element.prototype.scrollIntoView.call(this, { block: "nearest" }); };' : ''}</script><style>body { margin: 0 } .own a { scroll-margin-block: 40px } [data-frame] :is(#before, #after, .nf-footer) { display: none }</style><script>
if (q.get('frame')) { // part 5: the outer page asks through messages (another origin cannot be read)
  h.dataset.frame = '';
  window.calls = 0;
  const f = HTMLTextAreaElement.prototype.scrollIntoView;
  HTMLTextAreaElement.prototype.scrollIntoView = function (...a) { window.calls++; return f?.apply(this, a); };
  addEventListener('message', async (e) => {
    if (!e.data?.ask) return;
    const { id, ask } = e.data;
    try { parent.postMessage({ id, v: await (0, eval)(ask) }, '*'); } catch (error) { parent.postMessage({ id, error: String(error) }, '*'); }
  });
}</script></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>`,
);
writeFileSync(
  join(dist, 'outer.html'),
  `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>outer</title><style>body { margin: 0 } a { display: block; height: 24px } iframe { display: block; border: 0; width: 100%; height: calc(100vh - 48px) }</style></head><body><a href="#x" id="outer-before">前</a><iframe title="frame"></iframe><a href="#x" id="outer-after">後</a><script>
const frame = document.querySelector('iframe'), p = new URLSearchParams(location.search);
frame.src = (p.get('cross') ? location.origin.replace('127.0.0.1', 'localhost') : '') + '/?css=fixture&area=page&frame=1&' + p;
let n = 0;
// limit: only so that an iframe that stopped answering ends the job. On a busy machine an answer took 3.6s, 11ms of it in the iframe
window.ask = (ask, limit = 30000) => new Promise((resolve, reject) => {
  const id = ++n;
  const on = (e) => {
    if (e.data.id !== id) return;
    removeEventListener('message', on); clearTimeout(timer);
    if (e.data.error) reject(new Error('in the iframe: ' + e.data.error)); else resolve(e.data.v);
  };
  addEventListener('message', on);
  frame.contentWindow.postMessage({ id, ask }, '*');
  const timer = setTimeout(() => { removeEventListener('message', on); reject(new Error('no answer from the iframe in ' + limit / 1000 + 's: ' + ask.replace(/\\s+/g, ' ').slice(0, 60))); }, limit);
});</script></body></html>`,
);
process.env.SITE_DIST = dist;
const site = await startSite('check-focus-scroll');

// the focused control: its ring's box (0 when the ring is drawn inside), and the edges it must stay within
const STATE = `(() => {
  const a = document.activeElement;
  if (!a || a === document.body) return null;
  const cs = getComputedStyle(a), r = a.getBoundingClientRect();
  const o = cs.outlineStyle === 'none' ? 0 : Math.max(0, parseFloat(cs.outlineWidth) + parseFloat(cs.outlineOffset));
  const bar = document.querySelector('.nf-header, .nf-app-header[data-sticky]');
  const inBar = !!bar && bar.contains(a);
  let top = bar && !inBar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0, bottom = innerHeight;
  const table = a.closest('.nf-table');
  if (table && table !== a) {
    const t = table.getBoundingClientRect(), head = table.querySelector('thead').getBoundingClientRect();
    top = Math.max(top, t.top, head.bottom); bottom = Math.min(bottom, t.bottom);
  }
  return { name: (a.textContent.trim() || a.getAttribute('aria-label') || a.id || a.tagName).slice(0, 20), cls: a.className || a.tagName, inBar, ring: a.matches(':focus-visible') && o > 0,
    over: Math.round(Math.max(top - (r.top - o), r.bottom + o - bottom) * 10) / 10, tall: r.height + (a === table ? parseFloat(cs.scrollMarginTop) + parseFloat(cs.scrollMarginBottom) + Math.max(0, (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) - top) : 2 * o) > bottom - top };
})()`;

async function open(page, { theme = 'base', size = 100, header = '', css: sheet = 'fixture' }) {
  await page.send('Page.navigate', { url: `${site.origin}/?theme=${theme}&size=${size}&header=${header}&css=${sheet}` });
  for (let i = 0; i < 100; i++) {
    await sleep(50);
    if (await page.eval(`location.search.includes('css=${sheet}') && document.readyState === 'complete' && !!document.querySelector('.nf-footer')`).catch(() => false)) break;
  }
  await page.eval('document.fonts.ready.then(() => true)');
}
async function key(page, name, code, modifiers = 0, text) {
  await page.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: name, code: name, windowsVirtualKeyCode: code, modifiers, text });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code: name, windowsVirtualKeyCode: code, modifiers });
  // the scroll of a focus change is done by the second frame
  await page.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
}
const tab = (page, back) => key(page, 'Tab', 9, back ? 8 : 0);

let rings = 0;
let regions = 0;
async function checkRings(page, where, state) {
  await open(page, { ...state, css: process.env.BEFORE ? 'before' : 'fixture' });
  const names = [];
  const see = (s, how) => {
    if (!s.ring || s.inBar || s.tall) return;
    if (s.cls === 'nf-table') regions++;
    rings++;
    if (s.over > 0.5) fail(where, `${how} "${s.name}" (${s.cls}): the ring is cut by ${s.over}px`);
  };
  for (;;) {
    await tab(page);
    const s = await page.eval(STATE);
    if (!s || names.length > 80) break;
    names.push(s.name);
    see(s, 'Tab');
  }
  if (names.length < 40 || names.length > 80) return fail(where, `${names.length} stops with Tab`);
  // past the end: back from the last stop to the first
  let last;
  for (let i = 0; i < names.length; i++) {
    await tab(page, true);
    last = await page.eval(STATE);
    if (!last) break;
    see(last, 'Shift+Tab');
  }
  if (last?.name !== names[0]) fail(where, `Shift+Tab ends on "${last?.name}", the first stop is "${names[0]}"`);
}

const round = (v) => Math.round(v * 10) / 10;
/** Where things land, in one stylesheet. */
async function places(page, state) {
  const at = {};
  const top = async (sel) => round(await page.eval(`document.querySelector('${sel}').getBoundingClientRect().top`));
  for (const id of ['item-3', 'button-3', 'accordion', 'own-rule']) {
    await open(page, state);
    await page.eval(`(location.hash = '${id}', new Promise((r) => setTimeout(() => r(true), 80)))`);
    at[`#${id}`] = await top(`#${id}`);
  }
  await open(page, state);
  await page.eval(`(scrollTo(0, document.documentElement.scrollHeight), document.querySelector('.nf-error-summary').scrollIntoView({ block: 'start', behavior: 'instant' }), true)`);
  at.summary = await top('.nf-error-summary');
  await page.eval(`(document.querySelector('.nf-error-summary__link').focus({ preventScroll: true }), true)`);
  await key(page, 'Enter', 13, 0, '\r');
  await sleep(80);
  at['summary → field'] = `${await page.eval('document.activeElement.id')} ${await top('#field')}`;
  if (state.header) {
    await open(page, state);
    await page.eval('(scrollTo(0, 400), true)');
    await tab(page); // the first stop is in the bar
    const s = await page.eval(STATE);
    at['link in the bar'] = `${s?.inBar} ${round(await page.eval('scrollY'))}`;
  }
  await open(page, state);
  const side = async () => round(await page.eval(`document.querySelector('#side .nf-table').scrollLeft`));
  await page.eval(`(() => { const t = document.querySelector('#side .nf-table'); t.scrollIntoView({ block: 'end', behavior: 'instant' }); document.getElementById('side-before').focus({ preventScroll: true }); t.scrollLeft = 1e6; return true; })()`);
  at['sideways: right end'] = await side();
  await tab(page);
  at['sideways: Tab to the region'] = await side();
  await tab(page);
  at['sideways: Tab to a checkbox'] = await side();
  await page.eval(`(document.querySelector('#side .nf-table').scrollLeft = 40, true)`);
  const y = await page.eval('scrollY');
  await key(page, ' ', 32, 0, ' ');
  at['sideways: Space'] = `${await side()} ${round((await page.eval('scrollY')) - y)} ${await page.eval(`document.activeElement.getAttribute('aria-checked')`)}`;
  await tab(page, true);
  at['sideways: Shift+Tab to the region'] = await side();
  return at;
}

// the box and the caret of #area (each line of its text is one line on the screen)
const AREA = `(() => {
  const t = document.getElementById('area'), r = t.getBoundingClientRect(), cs = getComputedStyle(t), lh = parseFloat(cs.lineHeight);
  const box = document.getElementById('scroller')?.getBoundingClientRect(), top = Math.max(0, box?.top ?? 0), bottom = Math.min(innerHeight, box?.bottom ?? innerHeight);
  const y = r.top + 1 + parseFloat(cs.paddingTop) + (t.value.slice(0, t.selectionStart).split('\\n').length - 1) * lh - t.scrollTop;
  return { on: document.activeElement === t, at: t.selectionStart + '-' + t.selectionEnd, scroll: scrollY + (document.getElementById('scroller')?.scrollTop ?? 0),
    tall: r.height + 8 > bottom - top, cut: Math.max(top - r.top + 4, r.bottom + 4 - bottom), caret: Math.max(top - y, y + lh - bottom, r.top - y, y + lh - r.bottom) };
})()`;
let areas = 0;
let tallAreas = 0;
async function checkArea(page, where, { place, rows, text, caret, size }) {
  const start = async (from) => {
    await page.send('Page.navigate', { url: `${site.origin}/?theme=base&css=fixture&area=${place}&rows=${rows}&text=${text}&size=${size}&n=${Math.random()}` });
    for (let i = 0; i < 100; i++) {
      await sleep(20);
      if (await page.eval(`performance.now() > 0 && document.readyState === 'complete' && !!document.getElementById('after') && !window.seen`).catch(() => false)) break;
    }
    await page.eval('document.fonts.ready.then(() => true)');
    // the caret, then the link at the edge the Tab leaves from
    return page.eval(`(() => {
      window.seen = true;
      const t = document.getElementById('area'), at = { start: 0, middle: Math.floor(t.value.length / 2), end: t.value.length }['${caret}'];
      t.setSelectionRange(at, at);
      const e = document.getElementById('${from}'), s = document.getElementById('scroller');
      if (s) s.scrollIntoView({ block: 'center', behavior: 'instant' });
      e.scrollIntoView({ block: '${from === 'before' ? 'end' : 'start'}', behavior: 'instant' });
      e.focus({ preventScroll: true });
      return at + '-' + at;
    })()`);
  };
  for (const from of ['before', 'after']) {
    const at = await start(from);
    await tab(page, from === 'after');
    const s = await page.eval(AREA);
    const how = `${where} ${from === 'before' ? 'Tab' : 'Shift+Tab'}`;
    areas++;
    if (!s.on) { fail(how, 'the Textarea is not focused'); continue; }
    if (s.tall) tallAreas++;
    else if (s.cut > 0.5) fail(how, `the box is cut by ${round(s.cut)}px`);
    if (s.caret > 1) fail(how, `the caret is cut by ${round(s.caret)}px`);
    if (s.at !== at) fail(how, `the selection is ${s.at}, it was ${at}`);
    await key(page, 'a', 65, 0, 'a');
    const typed = await page.eval(AREA);
    if (!s.tall && place !== 'auto' && Math.abs(typed.scroll - s.scroll) > 0.5) fail(how, `typing scrolls by ${round(typed.scroll - s.scroll)}px`);
  }
  // a click on the part that shows, and focus() without a key: the box stays where it is / where the browser puts it
  if (caret === 'start') for (const how of ['click', 'focus()']) {
    await start('before');
    const p = await page.eval(`(() => {
      const t = document.getElementById('area'), s = document.getElementById('scroller'), bottom = Math.min(innerHeight, s?.getBoundingClientRect().bottom ?? innerHeight);
      (s ?? window).scrollBy(0, t.getBoundingClientRect().top - bottom + 24); // 24px of the box shows
      const r = t.getBoundingClientRect();
      window.calls = 0;
      const f = t.scrollIntoView; t.scrollIntoView = function (...a) { window.calls++; return f.apply(this, a); };
      return { x: r.left + 40, y: r.top + 16, scroll: scrollY + (s?.scrollTop ?? 0) };
    })()`);
    if (how === 'click') for (const type of ['mousePressed', 'mouseReleased']) await page.send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: 'left', clickCount: 1 });
    else await page.eval(`(document.getElementById('area').focus(), true)`);
    await page.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
    const s = await page.eval(AREA);
    if (!s.on) fail(`${where} ${how}`, 'the Textarea is not focused');
    if (await page.eval('window.calls')) fail(`${where} ${how}`, 'the box was scrolled into view without the Tab key');
  }
}

const FRAMES = 'new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))';
let entered = 0;
async function checkFrame(page, where, { cross, text, caret, size }) {
  const ask = (code) => page.eval(`ask(${JSON.stringify(code)})`);
  const press = (type, name, code, more = {}) => page.send('Input.dispatchKeyEvent', { type, key: name, code: name, windowsVirtualKeyCode: code, ...more });
  const click = async (x, y) => { for (const type of ['mousePressed', 'mouseReleased']) await page.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
  // the field just past the lower (forward) or upper (back) edge of the iframe; show: this much of it is on the screen
  const start = async (back, show = -4) => {
    await page.send('Page.navigate', { url: `${site.origin}/outer.html?${cross ? 'cross=1&' : ''}rows=8&text=${text}&size=${size}&n=${Math.random()}` });
    let ready = false;
    // a question sent before the iframe listens is lost: a short limit, and asked again
    for (let i = 0; i < 100 && !ready; i++) { await sleep(30); ready = await page.eval(`ask("document.readyState === 'complete' && !!document.getElementById('area')", 2000)`).catch(() => false); }
    if (!ready) throw new Error('the iframe did not render');
    await page.eval(`(document.getElementById('outer-${back ? 'after' : 'before'}').focus(), true)`);
    return ask(`document.fonts.ready.then(() => {
      const t = document.getElementById('area'), at = { start: 0, middle: Math.floor(t.value.length / 2), end: t.value.length }['${caret}'];
      t.setSelectionRange(at, at);
      const r = t.getBoundingClientRect();
      scrollBy(0, ${back} ? r.bottom - ${show} : r.top - innerHeight + ${show});
      return at + '-' + at;
    })`);
  };
  for (const back of [false, true]) {
    const at = await start(back), how = `${where} ${back ? 'Shift+Tab' : 'Tab'}`;
    await press('rawKeyDown', 'Tab', 9, { modifiers: back ? 8 : 0 });
    await ask(FRAMES);
    await press('keyUp', 'Tab', 9, { modifiers: back ? 8 : 0 });
    await ask(FRAMES);
    const s = await ask(AREA);
    entered++;
    if (!s.on) { fail(how, 'the Textarea is not focused'); continue; }
    if (!s.tall && s.cut > 0.5) fail(how, `the box is cut by ${round(s.cut)}px`);
    if (s.caret > 1) fail(how, `the caret is cut by ${round(s.caret)}px`);
    if (s.at !== at) fail(how, `the selection is ${s.at}, it was ${at}`);
  }
  if (caret !== 'start' || size !== 100) return;
  const still = async (how) => {
    await ask(FRAMES);
    const s = await ask(`({ on: document.activeElement?.id === 'area' && document.hasFocus(), calls: window.calls })`);
    if (!s.on) fail(`${where} ${how}`, 'the Textarea is not focused');
    if (s.calls) fail(`${where} ${how}`, 'the box was scrolled into view');
  };
  const field = async () => { const r = await ask(`(() => { const r = document.getElementById('area').getBoundingClientRect(); return { x: r.left + 40, y: r.top + 14 }; })()`); return [r.x, r.y + 24]; };
  await start(false, 24);
  await click(...await field());
  await still('click');
  // back to a window whose field kept the focus (Alt+Tab): headless Chrome never leaves its window, so the events are made here
  await ask(`(() => { const t = document.getElementById('area'); for (const type of ['blur', 'focus']) for (const e of type === 'blur' ? [t, window] : [window, t]) e.dispatchEvent(new FocusEvent(type)); return true; })()`);
  await press('keyUp', 'Tab', 9);
  await still('return');
  await start(false, 24);
  await page.eval(`(frame.contentWindow.focus(), true)`);
  await ask(`(document.getElementById('area').focus(), true)`);
  await press('keyDown', 'a', 65, { text: 'a' });
  await press('keyUp', 'a', 65);
  await still('focus() from outside, then typing');
  await start(false, 24);
  await press('rawKeyDown', 'Tab', 9);
  await ask(FRAMES);
  await press('keyDown', 'a', 65, { text: 'a' });
  await press('keyUp', 'Tab', 9);
  await still('typing before Tab is released');
}

let heads = 0;
// the sort Button and its ring against the screen and the Table's region, sideways too
const HEAD = `(() => {
  const t = document.querySelector('.nf-table'), a = document.activeElement, r = a.getBoundingClientRect(), b = t.getBoundingClientRect(), h = t.querySelector('thead').getBoundingClientRect();
  const row = !!a.closest('tbody'), top = Math.max(0, b.top, row && t.dataset.sticky ? h.bottom : 0), bottom = Math.min(innerHeight, b.top + t.clientHeight);
  return { id: a.id, name: a.getAttribute('aria-label'), cut: Math.max(top - r.top + 4, r.bottom + 4 - bottom), tall: r.height + 8 > bottom - top, side: Math.max(b.left - r.left, r.right - b.right), left: t.scrollLeft, depth: t.scrollTop };
})()`;
async function checkHead(page, where, { sticky, size }) {
  await page.send('Page.navigate', { url: `${site.origin}/?theme=base&css=${process.env.BEFORE ? 'before' : 'fixture'}&area=head&sticky=${sticky ? 1 : 0}&size=${size}` });
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) { await sleep(30); ready = await page.eval(`document.readyState === 'complete' && !!document.getElementById('last-sort')`).catch(() => false); }
  if (!ready) throw new Error('the Table did not render');
  await page.eval('document.fonts.ready.then(() => true)');
  // the room for the rows, as an inline style: the Table without the rule (and a page's own value)
  const room = await page.eval(`getComputedStyle(document.querySelector('.nf-table')).scrollPaddingTop`);
  const go = async (own, back, depth, above) => {
    await page.eval(`(() => {
      const t = document.querySelector('.nf-table');
      t.style.scrollPaddingTop = ${own} ? '${room}' : '';
      if (${back}) t.querySelector('tbody [role=checkbox]').focus({ preventScroll: true });
      else { t.tabIndex = 0; t.focus({ preventScroll: true }); }
      scrollTo({ top: t.getBoundingClientRect().top + scrollY + ${above}, behavior: 'instant' });
      t.scrollTop = ${depth}; t.scrollLeft = ${back} ? 1e6 : 0;
      return new Promise((r) => requestAnimationFrame(() => r(true)));
    })()`);
    const from = await page.eval(HEAD);
    await tab(page, back);
    return { from, to: await page.eval(HEAD) };
  };
  for (const back of [true, false]) for (const depth of [0, 46, 200]) for (const above of [-30, 0, 60]) {
    const how = `${where} ${back ? 'Shift+Tab' : 'Tab'} rows at ${depth}, top at ${-above}`;
    const { from, to } = await go(!!process.env.BEFORE, back, depth, above);
    heads++;
    if (to.id !== (back ? 'last-sort' : 'sort')) { fail(how, `the focus is on "${to.id}"`); continue; }
    if (!to.tall && to.cut > 0.5) fail(how, `the ring is cut by ${round(to.cut)}px`);
    if (to.side > 0.5) fail(how, `the Button is ${round(to.side)}px outside, sideways`);
    if (process.env.BEFORE) continue;
    // 8px: the scroll-margin of the Button, more than the padding of its cell
    if (sticky && from.depth - to.depth > 8.5) fail(how, `the rows scroll by ${round(from.depth - to.depth)}px`);
    const own = (await go(true, back, depth, above)).to;
    if (own.left !== to.left) fail(how, `scrollLeft ${to.left}, ${own.left} without the rule`);
    if (!sticky && own.depth !== to.depth) fail(how, `scrollTop ${to.depth}, ${own.depth} without the rule`);
  }
  if (process.env.BEFORE) return;
  const own = await page.eval(`(() => { const t = document.querySelector('.nf-table'); document.getElementById('sort').focus(); t.style.scrollPaddingTop = '33px'; const v = getComputedStyle(t).scrollPaddingTop; t.style.scrollPaddingTop = ''; return v; })()`);
  if (own !== '33px') fail(where, `the page's own scroll-padding ${own} (33px expected)`);
  // on to the rows, scrolled past the first: its room is back
  await page.eval(`(() => { const t = document.querySelector('.nf-table'); t.scrollIntoView({ block: 'center', behavior: 'instant' }); document.getElementById('last-sort').focus({ preventScroll: true }); t.scrollTop = 200; return true; })()`);
  await tab(page);
  const row = await page.eval(HEAD);
  if (row.name !== '行 1' || (!row.tall && row.cut > 0.5)) fail(where, `the row after the header: "${row.name}", cut by ${round(row.cut)}px`);
}

let summaries = 0, tallSummaries = 0;
async function checkSummary(page, where, { count, header, size }) {
  await page.send('Page.navigate', { url: `${site.origin}/?css=fixture&area=summary&size=${size}&header=${header}&count=${count}` });
  for (let i = 0; i < 100; i++) {
    await sleep(50);
    if (await page.eval(`location.search.includes('area=summary') && document.readyState === 'complete' && !!document.getElementById('submit')`).catch(() => false)) break;
  }
  await page.eval('document.fonts.ready.then(() => true)');
  for (const time of ['first', 'second']) {
    await page.eval(`(() => { const b = document.getElementById('submit'); b.focus(); b.scrollIntoView({ block: 'end' }); })()`);
    await key(page, 'Enter', 13, 0, '\r');
    await page.eval(FRAMES);
    const v = await page.eval(`(() => {
      const el = document.querySelector('.nf-error-summary'), bar = document.querySelector('.nf-header, .nf-app-header[data-sticky]');
      if (!el) return null;
      const r = el.getBoundingClientRect(), t = el.querySelector('.nf-alert__title').getBoundingClientRect(), top = bar ? bar.getBoundingClientRect().bottom : 0;
      const m = parseFloat(getComputedStyle(el).scrollMarginTop) + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
      return { focused: document.activeElement === el, title: Math.min(t.top - top, innerHeight - t.top), whole: Math.min(r.top - top, innerHeight - r.bottom), tall: r.height + m > innerHeight };
    })()`);
    summaries++;
    if (!v) { fail(where, `${time} submit: no ErrorSummary`); continue; }
    if (v.tall) tallSummaries++;
    if (!v.focused) fail(where, `${time} submit: the ErrorSummary has no focus`);
    if (v.title < -0.5) fail(where, `${time} submit: its title is ${round(-v.title)}px off the screen`);
    if (!v.tall && v.whole < -0.5) fail(where, `${time} submit: ${round(-v.whole)}px of it is off the screen`);
  }
}

const SIZES = [[320, 568], [568, 320], [375, 667, true]];
const jobs = [];
for (const theme of ['base', 'mist', 'ocean', 'moss']) for (const [w, h, touch] of SIZES) for (const size of [100, 200]) jobs.push({ w, h, touch, state: { theme, size } });
for (const header of ['site', 'app']) for (const [w, h, touch] of SIZES) jobs.push({ w, h, touch, state: { header } });
for (const [w, h, touch] of SIZES) for (const size of [100, 200]) for (const [place, rows] of [['page', 3], ['page', 8], ['page', 30], ['auto', 3], ['scroller', 3]]) for (const [text, caret] of [['empty', 'start'], ['long', 'start'], ['long', 'middle'], ['long', 'end']]) jobs.push({ w, h, touch, area: { place, rows, text, caret, size } });
for (const [w, h, touch] of SIZES) for (const size of [100, 200]) for (const cross of [false, true]) for (const [text, caret] of [['empty', 'start'], ['long', 'start'], ['long', 'middle'], ['long', 'end']]) jobs.push({ w, h, touch, frame: { cross, text, caret, size } });
for (const [w, h, touch] of SIZES) for (const size of [100, 200]) for (const sticky of [true, false]) jobs.push({ w, h, touch, head: { sticky, size } });
for (const [w, h, touch] of SIZES) for (const size of [100, 200]) for (const header of ['', 'site', 'app']) for (const count of [2, 12]) jobs.push({ w, h, touch, summary: { count, header, size } });
const started = Date.now();
let compared = 0;
try {
  if (found !== 1) fail('fixture.css', `the scroll-margin rule of focus.css is there ${found} times (1 expected)`);
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (jobs.length) {
      const { w, h, touch, state = {}, area, frame, head, summary } = jobs.shift();
      const where = summary ? `ErrorSummary ${summary.count} errors${summary.header ? ` header=${summary.header}` : ''} ${w}×${h}${touch ? ' touch' : ''} ${summary.size}%` : head ? `Table header${head.sticky ? ' sticky' : ''} ${w}×${h}${touch ? ' touch' : ''} ${head.size}%` : frame ? `iframe${frame.cross ? ' (another origin)' : ''} ${w}×${h}${touch ? ' touch' : ''} ${frame.size}% ${frame.text} caret=${frame.caret}` : area ? `Textarea ${w}×${h}${touch ? ' touch' : ''} ${area.size}% ${area.place} rows=${area.rows} ${area.text} caret=${area.caret}` : `${state.theme ?? 'base'}${state.header ? ` header=${state.header}` : ''} ${w}×${h}${touch ? ' touch' : ''} ${state.size ?? 100}%`;
      const page = await site.newPage({ width: w, height: h });
      try {
        await page.resize(w, h);
        if (touch) await page.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
        await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
        await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
        if (summary) { await checkSummary(page, where, summary); continue; }
        if (head) { await checkHead(page, where, head); continue; }
        if (frame) { await checkFrame(page, where, frame); continue; }
        if (area) { await checkArea(page, where, area); continue; }
        await checkRings(page, where, state);
        if (state.size === 200 || process.env.BEFORE) continue;
        const now = await places(page, state);
        const before = await places(page, { ...state, css: 'before' });
        for (const k of Object.keys(before)) {
          compared++;
          if (now[k] !== before[k]) fail(where, `${k}: lands at ${now[k]}, before ${before[k]}`);
        }
        const own = await page.eval(`(() => { const v = (id) => { const e = document.getElementById(id); e.focus(); return getComputedStyle(e).scrollMarginTop; }; return [v('own-rule'), v('own-inline')]; })()`);
        if (own.join() !== '40px,30px') fail(where, `the page's own scroll-margin ${own} (40px,30px expected)`);
      } catch (e) {
        fail(where, e.message);
      } finally {
        await page.close();
      }
    }
  }));
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}

const secs = ((Date.now() - started) / 1000).toFixed(1);
if (failures.length) {
  for (const f of failures) console.error(`FAIL ${f}`);
  console.error(`\ncheck:focus-scroll: ${failures.length} failure(s), ${rings} rings (${secs}s)`);
  process.exit(1);
}
console.log(`check:focus-scroll: ${rings} rings (${regions} of a Table's region) whole after Tab and Shift+Tab (4 Themes, 3 sizes, text 100 / 200%, Header, AppHeader), ${compared} landing places as before, the page's own scroll-margin wins, ${areas} Tabs into a Textarea (${tallAreas} taller than the screen: the caret), ${entered} into one in an iframe, ${heads} to a control in a Table's header row, ${summaries} ErrorSummary with its title on the screen (${tallSummaries} taller than it) (${secs}s)`);
process.exit(0); // esbuild's service process can keep node open
