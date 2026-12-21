// Japanese input (IME) in the search of the icons page: the list and its count wait until the text is confirmed (N-005).
//
//   Page:   /assets/icons, served from site-dist (npm run site:build first, or SITE_DIST=<dir>) by scripts/site-browser.mjs.
//   Input:  CDP Input.imeSetComposition (the composing text, one key at a time) and Input.insertText (the confirmed
//           text, which ends the composition). Each width: 1280 × 800, 640 × 400 and 320 × 400.
//   Count:  changes of the text of the count (role="status"), by a MutationObserver; a write of the same text is not one.
//   Cases:  A  つ → つう → つうc → つうち, confirmed as 通知: 0 changes while composing, 1 after, the list filtered.
//           B  "arrow" typed (no IME), then か → かく and the composition removed (cancel): 0 changes, the field and the
//              count back to "arrow".
//           Both: the field shows the composing text at every step, the focus stays in it, no sideways overflow.
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure. Run: npm run check:ime-search (after npm run site:build).
import { sleep, startSite } from './site-browser.mjs';

const PAGE = '/assets/icons';
const SIZES = [[1280, 800], [640, 400], [320, 400]];
const site = await startSite('check:ime-search');
const fails = [];
const lines = [];

const watch = `(() => {
  const s = document.querySelector('.doc-icon-search__count');
  window.__nf = { changes: [], last: s.textContent };
  new MutationObserver(() => {
    if (s.textContent !== window.__nf.last) { window.__nf.last = s.textContent; window.__nf.changes.push(s.textContent); }
  }).observe(s, { subtree: true, childList: true, characterData: true });
  const i = document.querySelector('.doc-icon-search input');
  i.focus();
  return true;
})()`;
const read = `(() => {
  const i = document.querySelector('.doc-icon-search input');
  return { value: i.value, focused: document.activeElement === i, count: document.querySelector('.doc-icon-search__count').textContent,
    tiles: document.querySelectorAll('.doc-icon-grid li').length, changes: window.__nf.changes.length,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth };
})()`;

try {
  for (const [w, h] of SIZES) {
    const page = await site.newPage({ width: w, height: h });
    try {
      const r = await page.load(PAGE);
      if (!r.ok) { fails.push(`${w}×${h}: ${r.reason}`); continue; }
      await page.eval(`document.querySelector('.doc-icon-search').scrollIntoView({ block: 'center' }), true`);
      const at = `${w}×${h}`;
      const step = async (label, want) => {
        await sleep(150);
        const s = await page.eval(read);
        const bad = [];
        if (want.value !== undefined && s.value !== want.value) bad.push(`field "${s.value}", want "${want.value}"`);
        if (want.changes !== undefined && s.changes !== want.changes) bad.push(`${s.changes} status changes, want ${want.changes}`);
        if (want.count !== undefined && s.count !== want.count) bad.push(`count "${s.count}", want "${want.count}"`);
        if (!s.focused) bad.push('focus left the field');
        if (s.overflow > 0) bad.push(`sideways overflow ${s.overflow}px`);
        if (bad.length) fails.push(`${at} ${label}: ${bad.join('; ')}`);
        return s;
      };
      const compose = (text) => page.send('Input.imeSetComposition', { text, selectionStart: text.length, selectionEnd: text.length });

      // A: compose, confirm
      await page.eval(watch);
      const start = await step('A start', { value: '', changes: 0 });
      for (const t of ['つ', 'つう', 'つうc', 'つうち', '通知']) {
        await compose(t);
        await step(`A composing "${t}"`, { value: t, changes: 0, count: start.count });
      }
      await page.send('Input.insertText', { text: '通知' });
      const a = await step('A confirmed', { value: '通知', changes: 1 });
      if (a.count === start.count || a.tiles === 0) fails.push(`${at} A confirmed: the list was not filtered (${a.count}, ${a.tiles} tiles)`);
      lines.push(`${at} A: ${start.count} → confirmed ${a.count}, ${a.changes} status change(s) in all`);

      // B: plain text, then a composition removed
      await page.eval(`(() => { const i = document.querySelector('.doc-icon-search input'); i.select(); return true; })()`);
      await page.send('Input.insertText', { text: 'arrow' });
      await sleep(150);
      const base = await page.eval(read);
      if (base.value !== 'arrow') fails.push(`${at} B: field "${base.value}" after typing arrow`);
      for (const t of ['か', 'かく']) {
        await compose(t);
        await step(`B composing "${t}"`, { value: 'arrow' + t, changes: base.changes, count: base.count });
      }
      await compose('');
      await page.send('Input.imeCancelComposition').catch(() => {});
      const b = await step('B cancelled', { value: 'arrow', changes: base.changes, count: base.count });
      lines.push(`${at} B: arrow ${base.count} → cancelled ${b.count}, ${b.changes - base.changes} status change(s) while composing / cancelling`);
    } finally {
      await page.close();
    }
  }
} finally {
  await site.close();
}

for (const l of lines) console.log(`  ${l}`);
if (fails.length) {
  console.error(`check:ime-search: ${fails.length} failed`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`check:ime-search: ${SIZES.length} sizes × 2 cases passed`);
