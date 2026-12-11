// Finds left edges that do not line up on the site pages (blocks in one column, values of stacked tables).
//
//   Pages:      the pages of site/src/nav.ts + the standalone routes of check-pages.mjs, served from site-dist
//               (npm run site:build first, or SITE_DIST=<dir>) by the server of scripts/site-browser.mjs.
//   Conditions: widths 375 and 1280 (height 900). Theme base (light) on every page; each Theme's page
//               (/themes/<theme>) also in that Theme (its first mode). A demo applies its own Theme (DemoShell).
//   Measure:
//     1. Blocks in one column: in one parent, two blocks in a row of the flow (headings, text, lists, tables, cards,
//        frames: any visible box that is not inline, not out of the flow, the second under the first) whose left
//        edges differ by 2px or more. Not counted: two blocks both centred in the parent (a centred column), parents
//        that lay their children out in columns (grid with more than one track, wrapping flex rows).
//     2. Stacked tables (.doc-table[data-stack] with a label column, below 1024px): the left edge of the value column
//        differs by 2px or more between the tables of one page.
//   Off grid:   an element with the attribute data-nf-offgrid, and everything inside it, is not counted (a component
//               that leaves the grid on purpose declares it: THEME_STRUCTURE.md).
//   Verdict:    any finding fails.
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
  const INLINE = /^inline|^contents$|^none$|^table-(row|cell|column|caption)|^ruby/;

  // 1. blocks in one column
  for (const parent of document.body.querySelectorAll('*')) {
    if (parent.childElementCount < 2 || offgrid(parent)) continue;
    const ps = getComputedStyle(parent);
    if (ps.display === 'none' || ps.display === 'contents') continue;
    if (/grid/.test(ps.display) && ps.gridTemplateColumns.trim().split(/\\s+/).length > 1) continue;
    if (/flex/.test(ps.display) && ps.flexDirection.startsWith('row') && ps.flexWrap !== 'nowrap') continue;
    const pr = parent.getBoundingClientRect();
    const padL = parseFloat(ps.paddingLeft) + parseFloat(ps.borderLeftWidth), padR = parseFloat(ps.paddingRight) + parseFloat(ps.borderRightWidth);
    const inner = { left: pr.left + padL, right: pr.right - padR };
    const blocks = [];
    for (const el of parent.children) {
      if (el.hasAttribute('data-nf-offgrid')) { blocks.push(null); continue; }
      const cs = getComputedStyle(el);
      if (INLINE.test(cs.display) || cs.position === 'absolute' || cs.position === 'fixed' || cs.float !== 'none' || cs.visibility === 'hidden') continue;
      if (/^(SCRIPT|STYLE|TEMPLATE|svg|BR)$/.test(el.tagName)) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 1 || r.height <= 1) continue;
      blocks.push({ el, r });
    }
    for (let i = 1; i < blocks.length; i++) {
      const a = blocks[i - 1], b = blocks[i];
      if (!a || !b) continue;
      if (b.r.top < a.r.bottom - 1) continue; // not one under the other
      const d = Math.abs(b.r.left - a.r.left);
      if (d < TOL) continue;
      const centred = (r) => Math.abs((r.left - inner.left) - (inner.right - r.right)) < TOL;
      if (centred(a.r) && centred(b.r)) continue;
      out.push({ el: name(b.el) + '  (after ' + name(a.el) + ')', d: Math.round(d * 10) / 10 });
    }
  }

  // 2. stacked tables: the value column's left edge, per table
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
  return out;
})()`;

const site = await startSite('check:align');
const failures = [];
let states = 0;
const started = Date.now();
try {
  await pool(site, runs, TABS, { width: WIDTHS[0], height: HEIGHT }, async ({ path, theme, mode }, page) => {
    await page.resize(WIDTHS[0], HEIGHT);
    const shown = await page.load(path, theme, mode);
    if (!shown.ok) {
      failures.push({ path, theme, width: '-', el: `(${shown.reason})`, d: '-' });
      return;
    }
    for (const width of WIDTHS) {
      await page.resize(width, HEIGHT);
      states++;
      for (const f of await page.eval(measure)) failures.push({ path, theme: shown.theme, width, ...f });
    }
  });
} finally {
  await site.close();
}

failures.sort((a, b) => a.path.localeCompare(b.path) || String(a.width).localeCompare(String(b.width)) || a.theme.localeCompare(b.theme));
for (const f of failures) console.error(`FAIL ${f.path}  ${f.width}px  ${f.theme}  ${f.el}  ${f.d}px`);
const secs = ((Date.now() - started) / 1000).toFixed(1);
if (failures.length) {
  console.error(`\ncheck:align: ${failures.length} finding(s) in ${states} states (${new Set(failures.map((f) => f.path)).size} page(s); ${secs}s)`);
  process.exit(1);
}
console.log(`check:align: ${states} states, left edges line up (${paths.length} pages in base + the Theme pages; widths ${WIDTHS.join(' / ')}; ${secs}s)`);
