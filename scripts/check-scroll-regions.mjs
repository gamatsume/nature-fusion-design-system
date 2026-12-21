// Scroll regions have a name, and only what scrolls is a region (Table, N-001).
//
//   1. Table page (/dashboard/table, Moss, 1280 and 375): the samples of "スクロールする表の名前" (site/src/docs/tableSamples.tsx)
//      - the table whose caption is an element scrolls down: a region named by the caption text (Chrome's accessibility tree)
//      - the table with a hidden caption scrolls sideways: a region named by the caption
//      - the two captions have different ids
//      - "遅延のみ" (2 rows): the first table stops scrolling: no region, no tabindex. "全局を表示": the region and its name are back
//      - keyboard focus under the sticky header (N-005): a body row sits half under the header row, gets focus,
//        and the region scrolls it (and room for its focus ring) below the header; again with a Button (size m) in the
//        header row (a sort Button makes the row as tall as the control)
//   2. Every site page (base light, 1280 and 375): every role="region" in the accessibility tree has a name; a Table's
//      region is focusable only while it scrolls, and every Table that scrolls is focusable.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:scroll-regions (after npm run site:build). While fixing: PAGES=/a,/b limit part 2.
import { only, pool, sitePaths, sleep, startSite } from './site-browser.mjs';

const WIDTHS = [1280, 375];
const TABS = Number(process.env.TABS || 4);
const TABLE_PAGE = '/dashboard/table';
const failures = [];
const fail = (where, what) => failures.push(`${where}  ${what}`);

/** The accessible name and role of the first element matching selector (Chrome's accessibility tree), or null. */
async function axOf(page, selector) {
  const { root } = await page.send('DOM.getDocument', { depth: 0 });
  const { nodeId } = await page.send('DOM.querySelector', { nodeId: root.nodeId, selector });
  if (!nodeId) return null;
  const { nodes } = await page.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
  const n = nodes?.[0];
  return n && !n.ignored ? { role: n.role?.value ?? '', name: n.name?.value ?? '' } : { role: '(ignored)', name: '' };
}

/** State of the Table in a sample: region attributes, scrolls, caption id. */
const tableState = (sample) => `(() => {
  const t = document.querySelector('[data-sample="${sample}"] .nf-table');
  if (!t) return null;
  const cap = t.querySelector('caption');
  return {
    role: t.getAttribute('role'), tabindex: t.getAttribute('tabindex'), labelledby: t.getAttribute('aria-labelledby'),
    label: t.getAttribute('aria-label'), captionId: cap?.id ?? null, caption: cap?.textContent ?? '',
    scrolls: t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1,
  };
})()`;

// in the page: put the 4th body row of the sample half under its sticky header, focus a cell of it, measure the overlap
const focusUnderHeader = (sample, withButton = false) => `(() => {
  const t = document.querySelector('[data-sample="${sample}"] .nf-table');
  const head = t?.querySelector('thead th');
  const row = t?.querySelectorAll('tbody tr')[3];
  if (!head || !row) return null;
  let button = null;
  if (${withButton}) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'nf-button';
    button.dataset.variant = 'secondary';
    button.dataset.size = 'm';
    button.textContent = '並べ替え';
    head.append(button);
  }
  t.scrollTop = 0;
  const top = row.getBoundingClientRect().top - t.getBoundingClientRect().top;
  t.scrollTop = top - head.getBoundingClientRect().height / 2;
  const cell = row.cells[0];
  cell.tabIndex = -1;
  cell.focus();
  const hidden = head.getBoundingClientRect().bottom - row.getBoundingClientRect().top;
  cell.removeAttribute('tabindex');
  cell.blur();
  button?.remove();
  return { hidden: Math.round(hidden * 10) / 10, scrollTop: t.scrollTop };
})()`;

const clickFilter = `(() => { document.querySelector('[data-sample="filter"] button').click(); return true; })()`;

async function settle(page, sample, want) {
  for (let i = 0; i < 30; i++) {
    const s = await page.eval(tableState(sample));
    if (s && (s.role === 'region') === want) return s;
    await sleep(100);
  }
  return page.eval(tableState(sample));
}

async function checkRegion(page, where, sample, expectName) {
  const s = await page.eval(tableState(sample));
  if (!s) return fail(where, `${sample}: no table`);
  if (!s.scrolls) return fail(where, `${sample}: does not scroll (the sample must scroll)`);
  if (s.role !== 'region' || s.tabindex !== '0') return fail(where, `${sample}: scrolls but role=${s.role} tabindex=${s.tabindex}`);
  if (!s.labelledby || s.labelledby !== s.captionId) fail(where, `${sample}: aria-labelledby ${s.labelledby} ≠ caption id ${s.captionId}`);
  if (s.label) fail(where, `${sample}: aria-label ${JSON.stringify(s.label)} as well (the name comes from the caption)`);
  const ax = await axOf(page, `[data-sample="${sample}"] .nf-table`);
  if (!ax || ax.role !== 'region') fail(where, `${sample}: accessibility role ${ax?.role} (region expected)`);
  else if (ax.name !== expectName) fail(where, `${sample}: accessible name ${JSON.stringify(ax.name)} (expected ${JSON.stringify(expectName)})`);
  return s;
}

// in the page: Tables whose focus does not match their scrolling (part 2)
const tableMismatch = `(() => [...document.querySelectorAll('.nf-table')].flatMap((t, i) => {
  const scrolls = t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1;
  const focusable = t.getAttribute('tabindex') === '0' && t.getAttribute('role') === 'region';
  return scrolls === focusable ? [] : [\`table #\${i + 1}: scrolls=\${scrolls} focusable=\${focusable}\`];
}))()`;

const site = await startSite('check:scroll-regions');
const started = Date.now();
let pages = 0;
try {
  // part 1: the Table page
  await pool(site, WIDTHS, WIDTHS.length, { width: 1280, height: 900 }, async (width, page) => {
    await page.resize(width, 900);
    const where = `${TABLE_PAGE} @${width}`;
    const shown = await page.load(TABLE_PAGE, 'moss', 'light');
    if (!shown.ok) return fail(where, shown.reason);
    await sleep(200);
    const a = await checkRegion(page, where, 'jsx', '北から南へ・最新の受信値');
    const b = await checkRegion(page, where, 'hidden', '観測点の水温（横にスクロール）');
    if (a?.captionId && b?.captionId && a.captionId === b.captionId) fail(where, `the two captions share the id ${a.captionId}`);
    const f = await page.eval(focusUnderHeader('jsx'));
    if (!f) fail(where, 'jsx: no header or 4th row for the focus check');
    else if (f.hidden > 0) fail(where, `jsx: a focused row stays ${f.hidden}px under the sticky header (scroll-padding-top)`);
    const fb = await page.eval(focusUnderHeader('jsx', true));
    if (!fb) fail(where, 'jsx with a header Button: no header or 4th row for the focus check');
    else if (fb.hidden > 0) fail(where, `jsx with a header Button: a focused row stays ${fb.hidden}px under the sticky header (scroll-padding-top)`);
    await page.eval(clickFilter);
    const off = await settle(page, 'jsx', false);
    if (off.scrolls) fail(where, 'jsx after the filter: still scrolls (2 rows expected to fit)');
    if (off.role || off.tabindex || off.labelledby) fail(where, `jsx after the filter: role=${off.role} tabindex=${off.tabindex} aria-labelledby=${off.labelledby} (none expected)`);
    const axOff = await axOf(page, '[data-sample="jsx"] .nf-table');
    if (axOff?.role === 'region') fail(where, 'jsx after the filter: still a region in the accessibility tree');
    await page.eval(clickFilter);
    await settle(page, 'jsx', true);
    await checkRegion(page, `${where} (filter off again)`, 'jsx', '北から南へ・最新の受信値');
  });

  // part 2: every page
  const paths = only(sitePaths(), 'PAGES');
  const runs = paths.flatMap((path) => WIDTHS.map((width) => ({ path, width })));
  await pool(site, runs, TABS, { width: 1280, height: 900 }, async ({ path, width }, page) => {
    await page.resize(width, 900);
    const shown = await page.load(path, 'base', 'light');
    if (!shown.ok) return fail(`${path} @${width}`, shown.reason);
    pages++;
    for (const m of await page.eval(tableMismatch)) fail(`${path} @${width}`, m);
    const { nodes } = await page.send('Accessibility.getFullAXTree', {});
    for (const n of nodes) {
      if (n.ignored || n.role?.value !== 'region') continue;
      if (!(n.name?.value ?? '').trim()) fail(`${path} @${width}`, `a region without a name (backend node ${n.backendDOMNodeId})`);
    }
  });
} finally {
  await site.close();
}

const secs = ((Date.now() - started) / 1000).toFixed(1);
if (failures.length) {
  for (const f of failures) console.error(`FAIL ${f}`);
  console.error(`\ncheck:scroll-regions: ${failures.length} failure(s) (${secs}s)`);
  process.exit(1);
}
console.log(`check:scroll-regions: Table samples at ${WIDTHS.join(' / ')}px (names, unique ids, filter on and off, focus below the sticky header, with and without a header Button) and ${pages} page states: every region named, Tables focusable only while they scroll (${secs}s)`);
