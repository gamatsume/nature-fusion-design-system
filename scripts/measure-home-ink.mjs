// Measures the take-back of the left side bearing on the top page (site/src/home.css: the title's three lines, the lead,
// the note, the header's logo, the structure's heading and the layers' labels). Run it after their words change, and copy the em values into home.css.
//
//   Pages:   / in base, moss and ocean at 375 and 1280 (served from site-dist: npm run site:build first, or SITE_DIST=<dir>).
//   Measure: the ink of the first letter (canvas measureText, in the element's font) against the left line
//            (the content edge of .home-container / .home-scene__text). bearing = the ink's distance from the letter's box, in em (the value
//            to take back); off = the ink's distance from the line now, in px (0 when the value in home.css is right).
//            The layers' labels: against their row's line (the content edge of .home-layer__link).
//   Verdict: none (a measure, not a check). Exits 1 when Chrome is missing or the page does not render.
//
// Run: node scripts/measure-home-ink.mjs
import { startSite } from './site-browser.mjs';

const measure = `(() => {
  const line = (() => { const c = document.querySelector('.home-scene__text'); return c.getBoundingClientRect().left + parseFloat(getComputedStyle(c).paddingLeft); })();
  const cv = document.createElement('canvas').getContext('2d');
  const first = (el, at = line) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() ? 1 : 3) });
    const n = w.nextNode(); const i = n.data.search(/\\S/);
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
    const cs = getComputedStyle(n.parentElement); cv.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    const m = cv.measureText(n.data[i]); const size = parseFloat(cs.fontSize);
    return { letter: n.data[i], bearing: +(-m.actualBoundingBoxLeft / size).toFixed(3), off: +(r.getBoundingClientRect().left - m.actualBoundingBoxLeft - at).toFixed(1) };
  };
  return {
    title: [...document.querySelectorAll('.home-scene__title > span')].map((el) => first(el)),
    lead: first(document.querySelector('.home-scene__lead')),
    note: first(document.querySelector('.home-scene__note')),
    logo: first(document.querySelector('.site-logo')),
    heading: (() => {
      const h = document.querySelector('.home-structure__head');
      return first(document.querySelector('.home-structure__title'), h.getBoundingClientRect().left + parseFloat(getComputedStyle(h).paddingLeft));
    })(),
    labels: [...document.querySelectorAll('.home-layer__link')].map((a) => {
      const edge = a.getBoundingClientRect().left + parseFloat(getComputedStyle(a).paddingLeft);
      return first(a.querySelector('.home-layer__label'), edge);
    }),
  };
})()`;

const site = await startSite('measure-home-ink');
const page = await site.newPage();
let failed = false;
for (const theme of ['base', 'moss', 'ocean']) {
  for (const width of [375, 1280]) {
    await page.resize(width);
    const shown = await page.load('/', theme, theme === 'ocean' ? 'dark' : 'light');
    if (!shown.ok) {
      console.error(`${theme} ${width}: ${shown.reason}`);
      failed = true;
      continue;
    }
    const m = await page.eval(measure);
    const show = (x) => `${x.letter} ${x.bearing}em (off ${x.off}px)`;
    console.log(`${theme} ${width}: title ${m.title.map(show).join(' / ')} · lead ${show(m.lead)} · note ${show(m.note)} · logo ${show(m.logo)} · heading ${show(m.heading)} · labels ${m.labels.map(show).join(' / ')}`);
  }
}
await page.close();
await site.close();
process.exit(failed ? 1 : 0);
