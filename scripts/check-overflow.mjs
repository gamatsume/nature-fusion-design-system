// Finds horizontal scrolling on the site pages at six widths (P-B).
//
//   Pages:      the pages of site/src/nav.ts + the standalone routes of check-pages.mjs, served from site-dist
//               (npm run site:build first, or SITE_DIST=<dir>) by the server of scripts/site-browser.mjs.
//   Conditions: widths 320 / 390 / 768 / 1024 / 1440 / 1920 (height 900). Theme base on every page (light); the other
//               Themes (their first mode) on REPRESENTATIVE only. A demo applies its own Theme: checked once, in it.
//               320 and 390 are opened as a touch phone (mobile metrics + touch emulation, so `pointer: coarse` matches;
//               resizing alone does not give it), each loaded again. 768 and up: loaded once at 768 without them, then
//               resized. At each width the run waits for two frames and for every finite animation to finish (3s at most).
//   Measure:    the page scrolls sideways when document.documentElement.scrollWidth > clientWidth.
//               The elements shown are the outermost ones whose box passes the right (or left) edge of the viewport
//               and that no ancestor clips (overflow-x other than visible); up to 5 per state.
//   Verdict:    any horizontal scrolling fails. No exceptions.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:overflow (after npm run site:build). While fixing: PAGES=/a,/b THEMES=moss limit the run.
import { only, pool, sitePaths, startSite, themeModes } from './site-browser.mjs';

const WIDTHS = [320, 390, 768, 1024, 1440, 1920];
/** Widths opened as a touch phone (as check-align.mjs at 375). */
const PHONE = 768;
const HEIGHT = 900;
const TABS = Number(process.env.TABS || 4);
const REPRESENTATIVE = ['/', '/components/button', '/components/header', '/dashboard/table', '/dashboard/chart', '/themes/overview', '/playground'];

const paths = only(sitePaths(), 'PAGES');
const themes = only(Object.keys(themeModes), 'THEMES');
const runs = themes.flatMap((theme) => (theme === 'base' ? paths : paths.filter((p) => REPRESENTATIVE.includes(p))).map((path) => ({ path, theme, mode: themeModes[theme][0] })));

const measure = `(async () => {
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  await Promise.race([Promise.all(document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().endTime !== Infinity).map((a) => a.finished.catch(() => null))), new Promise((r) => setTimeout(r, 3000))]);
  const html = document.documentElement;
  const vw = html.clientWidth;
  if (html.scrollWidth <= vw) return null;
  const name = (el) => {
    const parts = [];
    for (let e = el, i = 0; e && e !== document.body && i < 3; e = e.parentElement, i++) {
      let s = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(s + '#' + e.id); break; }
      const cls = [...e.classList].slice(0, 2);
      if (cls.length) s += '.' + cls.join('.');
      parts.unshift(s);
      if (cls.length) break;
    }
    return parts.join(' > ');
  };
  const clipped = (el) => {
    for (let a = el.parentElement; a && a !== html; a = a.parentElement) {
      const ox = getComputedStyle(a).overflowX;
      if (ox !== 'visible') return true;
    }
    return false;
  };
  const sx = scrollX;
  const over = [];
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const right = r.right + sx, left = r.left + sx;
    if (right <= vw + 0.5 && left >= -0.5) continue;
    if (getComputedStyle(el).position === 'fixed' && r.width <= vw) continue;
    if (clipped(el)) continue;
    over.push(el);
  }
  // outermost: an element whose parent is also listed is left out
  const set = new Set(over);
  const top = over.filter((el) => !set.has(el.parentElement));
  return { scrollWidth: html.scrollWidth, clientWidth: vw, elements: top.slice(0, 5).map((el) => { const r = el.getBoundingClientRect(); return name(el) + ' [' + Math.round(r.left + sx) + '–' + Math.round(r.right + sx) + ']'; }) };
})()`;

const site = await startSite('check:overflow');
const failures = [];
const seen = new Set();
let states = 0;
const started = Date.now();
try {
  await pool(site, runs, TABS, { width: WIDTHS[0], height: HEIGHT }, async ({ path, theme, mode }, page) => {
    let key;
    let loadedDesktop = false;
    for (const width of WIDTHS) {
      const phone = width < PHONE;
      if (phone || !loadedDesktop) {
        // a phone: mobile + touch, loaded again at each width; the first wider width: both off, loaded once
        await page.send('Emulation.setDeviceMetricsOverride', { width, height: HEIGHT, deviceScaleFactor: 1, mobile: phone });
        await page.send('Emulation.setTouchEmulationEnabled', phone ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
        const shown = await page.load(path, theme, mode);
        if (!shown.ok) {
          failures.push({ path, theme, width, detail: `(${shown.reason})` });
          return;
        }
        if (!key) {
          key = `${path}|${shown.theme}`;
          if (seen.has(key)) return;
          seen.add(key);
        }
        if (phone && !(await page.eval("matchMedia('(pointer: coarse)').matches"))) throw new Error('touch emulation did not give (pointer: coarse)');
        if (!phone) loadedDesktop = true;
      } else {
        await page.resize(width, HEIGHT);
      }
      const r = await page.eval(measure);
      states++;
      if (r) failures.push({ path, theme: key.split('|')[1], width, detail: `scrollWidth ${r.scrollWidth} > ${r.clientWidth}: ${r.elements.join(', ') || '(no element found)'}` });
    }
  });
} finally {
  await site.close();
}

failures.sort((a, b) => a.path.localeCompare(b.path) || a.theme.localeCompare(b.theme) || a.width - b.width);
for (const f of failures) console.error(`FAIL ${f.path}  ${f.theme}  ${f.width}px  ${f.detail}`);
const secs = ((Date.now() - started) / 1000).toFixed(1);
if (failures.length) {
  console.error(`\ncheck:overflow: ${failures.length} state(s) scroll sideways, in ${states} states (${paths.length} pages; ${secs}s)`);
  process.exit(1);
}
console.log(`check:overflow: ${states} states passed, no horizontal scrolling (${paths.length} pages in base, ${REPRESENTATIVE.length} in ${themes.filter((t) => t !== 'base').join(' / ') || '-'}; widths ${WIDTHS.join(' / ')}, below ${PHONE} as a touch phone; ${secs}s)`);
