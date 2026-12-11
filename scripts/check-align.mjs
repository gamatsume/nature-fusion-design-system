// Finds left edges that do not line up on the site pages (blocks in one column, values of stacked tables).
//
//   Pages:      the pages of site/src/nav.ts + the standalone routes of check-pages.mjs, served from site-dist
//               (npm run site:build first, or SITE_DIST=<dir>) by the server of scripts/site-browser.mjs.
//   Conditions: widths 375 (opened as a touch phone: mobile + touch emulation, so `pointer: coarse` matches) and 1280
//               (height 900). Theme base (light) on every page; each Theme's page (/themes/<theme>) also in that Theme
//               (its first mode). A demo applies its own Theme (DemoShell).
//   Measure:
//     1. Blocks of one parent (headings, text, lists, tables, cards, frames: any visible box that is not inline and
//        not out of the flow), the second under the first, whose left edges differ by 2px or more.
//        - A display: contents wrapper is seen through: its children are compared as children of the parent.
//        - A grid with several columns: children that start in the same column track are compared.
//        - Not counted: two blocks both centred in the parent, or one set in the centre on its own (justify-self /
//          align-self: center); two blocks whose right edges line up in a parent that
//          aligns to the right (flex-end / end / right); parents that wrap a flex row; the second axis of an offset
//          layout ([data-axis="offset"]) and Prose bleed ([data-bleed], .nf-bleed): the direct children of such a
//          container, and an offset or bleed block itself, sit on grid lines (blocks further in are counted).
//     2. Stacked tables (.doc-table[data-stack] with a label column, below 1024px): the left edge of the value column
//        differs by 2px or more between the tables of one page.
//   Off grid:   an element with the attribute data-nf-offgrid, and everything inside it, is not counted (a component
//               that leaves the grid on purpose declares it: THEME_STRUCTURE.md「整列」).
//   Verdict:    any finding fails. The parents not counted are totalled by reason.
//
// Output: page, width, Theme, element (selector, under its parent) and the difference in px.
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:align (after npm run site:build). While fixing: PAGES=/a,/b THEMES=moss limit the run.
import { only, pool, sitePaths, startSite, themeModes } from './site-browser.mjs';

const WIDTHS = [375, 1280];
const HEIGHT = 900;
const TOLERANCE = 2;
const TABS = Number(process.env.TABS || 4);

const paths = only(sitePaths(), 'PAGES');
const themes = only(Object.keys(themeModes), 'THEMES');
const runs = [
  ...(themes.includes('base') ? paths.map((path) => ({ path, theme: 'base' })) : []),
  ...themes.filter((t) => t !== 'base' && paths.includes(`/themes/${t}`)).map((t) => ({ path: `/themes/${t}`, theme: t })),
].map((r) => ({ ...r, mode: themeModes[r.theme][0] }));

const measure = `(async () => {
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  await Promise.race([Promise.all(document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().endTime !== Infinity).map((a) => a.finished.catch(() => null))), new Promise((r) => setTimeout(r, 3000))]);
  const TOL = ${TOLERANCE};
  const out = [];
  const skipped = { offgrid: 0, 'wrapping flex row': 0, 'offset axis / bleed': 0, centred: 0, 'right-aligned': 0 };
  const name = (el) => {
    const parts = [];
    for (let e = el, i = 0; e && e !== document.body && i < 3; e = e.parentElement, i++) {
      let s = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(s + '#' + e.id); break; }
      const cls = [...e.classList].filter((c) => !/^_|[A-Z0-9]{5,}/.test(c)).slice(0, 2);
      if (cls.length) s += '.' + cls.join('.');
      parts.unshift(s);
      if (cls.length && i) break;
    }
    return parts.join(' > ');
  };
  const offgrid = (el) => !!el.closest('[data-nf-offgrid]');
  // the second axis of an offset layout and Prose bleed: the direct children of such a container (and an offset or bleed
  // block itself) sit on a grid line; blocks further in are counted as usual
  const lineBox = (el) => el.matches('[data-axis="offset"], [data-bleed]');
  const onLine = (el) => el.matches('[data-axis="offset"], .nf-bleed');
  const INLINE = /^inline|^none$|^table-(row|cell|column|caption)|^ruby/;
  const px = (v) => parseFloat(v) || 0;

  // the blocks of a parent, seeing through display: contents wrappers
  const blocksOf = (parent) => {
    const list = [];
    const walk = (node) => {
      for (const el of node.children) {
        if (el.hasAttribute('data-nf-offgrid')) { list.push(null); continue; }
        const cs = getComputedStyle(el);
        if (cs.display === 'contents') { walk(el); continue; }
        if (INLINE.test(cs.display) || cs.position === 'absolute' || cs.position === 'fixed' || cs.float !== 'none' || cs.visibility === 'hidden') continue;
        if (/^(SCRIPT|STYLE|TEMPLATE|svg|BR)$/i.test(el.tagName)) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 1 || r.height <= 1) continue;
        list.push({ el, r });
      }
    };
    walk(parent);
    return list;
  };

  for (const parent of document.body.querySelectorAll('*')) {
    if (parent.childElementCount < 1) continue;
    const ps = getComputedStyle(parent);
    if (ps.display === 'none' || ps.display === 'contents' || INLINE.test(ps.display)) continue;
    const blocks = blocksOf(parent);
    if (blocks.filter(Boolean).length < 2) continue;
    if (offgrid(parent)) { skipped.offgrid++; continue; }
    if (/flex/.test(ps.display) && ps.flexDirection.startsWith('row') && ps.flexWrap !== 'nowrap') { skipped['wrapping flex row']++; continue; }
    if (lineBox(parent)) { skipped['offset axis / bleed']++; continue; }
    const pr = parent.getBoundingClientRect();
    const inner = { left: pr.left + px(ps.paddingLeft) + px(ps.borderLeftWidth), right: pr.right - px(ps.paddingRight) - px(ps.borderRightWidth) };
    // a grid with several columns: the track each block starts in (same track = compared)
    const tracks = /grid/.test(ps.display) ? ps.gridTemplateColumns.trim().split(/\\s+/).filter((t) => !/^\\[|\\]$/.test(t)).map(px) : [0];
    const gap = px(ps.columnGap);
    const starts = [];
    tracks.reduce((x, w) => { starts.push(x); return x + w + gap; }, inner.left);
    const trackOf = (r) => tracks.length < 2 ? 0 : starts.reduce((best, x, i) => (r.left >= x - TOL ? i : best), 0);
    // a parent that sets its blocks to the right: flex by align-items, grid by justify-items, a block by text-align
    const toRight = /flex/.test(ps.display) ? /end|right/.test(ps.alignItems) : /grid/.test(ps.display) ? /end|right/.test(ps.justifyItems) : /^(right|end)$/.test(ps.textAlign);
    const centred = (r) => Math.abs((r.left - inner.left) - (inner.right - r.right)) < TOL;
    const last = new Map();
    for (const b of blocks) {
      if (!b) { last.clear(); continue; }
      const t = trackOf(b.r);
      const a = last.get(t);
      last.set(t, b);
      if (!a || b.r.top < a.r.bottom - 1) continue; // not one under the other
      const d = Math.abs(b.r.left - a.r.left);
      if (d < TOL) continue;
      if (onLine(a.el) || onLine(b.el)) { skipped['offset axis / bleed']++; continue; }
      if (centred(a.r) && centred(b.r)) { skipped.centred++; continue; }
      // a block set in the centre on its own (justify-self / align-self: center), e.g. a caption under two items
      const selfCentred = (x) => centred(x.r) && /center/.test(getComputedStyle(x.el).justifySelf + ' ' + getComputedStyle(x.el).alignSelf);
      if (selfCentred(a) || selfCentred(b)) { skipped.centred++; continue; }
      if (toRight && Math.abs(b.r.right - a.r.right) < TOL) { skipped['right-aligned']++; continue; }
      out.push({ el: name(b.el) + '  (after ' + name(a.el) + ')', d: Math.round(d * 10) / 10 });
    }
  }

  // stacked tables: the value column's left edge, per table
  const tables = [];
  for (const table of document.querySelectorAll('table.doc-table[data-stack]')) {
    if (offgrid(table)) continue;
    const tr = [...table.querySelectorAll('tbody tr')].find((t) => t.getBoundingClientRect().height > 0);
    if (!tr || getComputedStyle(tr).display !== 'grid') continue;
    if (getComputedStyle(tr).gridTemplateColumns.trim().split(/\\s+/).length < 2) continue;
    const cells = [...tr.querySelectorAll(':scope > td > .doc-cell')].filter((c) => c.getBoundingClientRect().width > 0);
    if (cells.length) tables.push({ table, x: Math.min(...cells.map((c) => c.getBoundingClientRect().left)) });
  }
  if (tables.length > 1) {
    const first = tables[0].x;
    for (const t of tables.slice(1)) {
      const d = Math.abs(t.x - first);
      if (d >= TOL) out.push({ el: 'stacked table values: ' + name(t.table) + ' (vs the first stacked table)', d: Math.round(d * 10) / 10 });
    }
  }
  return { out, skipped };
})()`;

const site = await startSite('check:align');
const failures = [];
const skipped = {};
let states = 0;
const started = Date.now();
try {
  await pool(site, runs, TABS, { width: WIDTHS[0], height: HEIGHT }, async ({ path, theme, mode }, page) => {
    for (const width of WIDTHS) {
      // 375: a touch phone (mobile metrics + touch: pointer coarse); opened again at each width
      const phone = width < 768;
      await page.send('Emulation.setDeviceMetricsOverride', { width, height: HEIGHT, deviceScaleFactor: 1, mobile: phone });
      await page.send('Emulation.setTouchEmulationEnabled', phone ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
      const shown = await page.load(path, theme, mode);
      if (!shown.ok) {
        failures.push({ path, theme, width, el: `(${shown.reason})`, d: '-' });
        continue;
      }
      if (phone && !(await page.eval("matchMedia('(pointer: coarse)').matches"))) throw new Error('touch emulation did not give (pointer: coarse)');
      states++;
      const r = await page.eval(measure);
      for (const [k, n] of Object.entries(r.skipped)) skipped[k] = (skipped[k] ?? 0) + n;
      for (const f of r.out) failures.push({ path, theme: shown.theme, width, ...f });
    }
  });
} finally {
  await site.close();
}

const notCounted = Object.entries(skipped).map(([k, n]) => `${k} ${n}`).join(', ');
failures.sort((a, b) => a.path.localeCompare(b.path) || String(a.width).localeCompare(String(b.width)) || a.theme.localeCompare(b.theme));
for (const f of failures) console.error(`FAIL ${f.path}  ${f.width}px  ${f.theme}  ${f.el}  ${f.d}px`);
const secs = ((Date.now() - started) / 1000).toFixed(1);
if (failures.length) {
  console.error(`\ncheck:align: ${failures.length} finding(s) in ${states} states (${new Set(failures.map((f) => f.path)).size} page(s); not counted: ${notCounted}; ${secs}s)`);
  process.exit(1);
}
console.log(`check:align: ${states} states, left edges line up (${paths.length} pages in base + the Theme pages; widths ${WIDTHS.join(' / ')}; not counted: ${notCounted}; ${secs}s)`);
