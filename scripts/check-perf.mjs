// Measures the weight and the loading of the heavy pages against a budget (P-B).
//
//   Pages:      / , each demo (DEMOS), /playground and its works (PLAYGROUND), served from site-dist (npm run site:build first, or
//               SITE_DIST=<dir>) by the server of scripts/site-browser.mjs.
//   Conditions: Theme base (a demo: its own), light, width 1280 × 900, motion allowed (prefers-reduced-motion:
//               no-preference: Effects start). One page at a time, each in a new tab with its own browser context
//               (empty cache, cache disabled).
//   Measure:    after load, until the network is quiet for 1s (15s at most); then the page is scrolled to the end and
//               back (lazy images and Effects start) and the network is waited for again.
//               transfer / images / largest image / JS / CSS = every response that finished (Network.loadingFinished),
//               by the type of Network.responseReceived, sized as a CDN with gzip sends it: the file in site-dist,
//               gzip (zlib level 6) for text (html / js / css / json / svg / txt), as it is for the rest. The local
//               server itself sends no gzip; the raw total is printed beside it. Fonts = font families with a loaded FontFace
//               (weights of one family are one). LCP = the last largest-contentful-paint entry before the scroll
//               (a local server: for reference). CLS = the largest session window of layout-shift entries (1s gap,
//               5s window) without recent input. WebGL = canvases given a webgl / webgl2 context (getContext wrapped
//               before the page runs).
//   Verdict:    BUDGET below: over warn = WARN (passes), over fail = FAIL. WebGL: 4 = WARN, more than 4 = FAIL.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:perf (after npm run site:build). PAGES=/a,/b limit the run.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';
import { only, sleep, startSite } from './site-browser.mjs';

const KIB = 1024;
const DEMOS = ['/demos/kikyo', '/demos/whale-song', '/demos/hidamari', '/demos/kokeniwa', '/demos/asagiri'];
const PLAYGROUND = ['/playground', '/playground/bubble-net', '/playground/terminal', '/playground/friction'];
const paths = only(['/', ...DEMOS, ...PLAYGROUND], 'PAGES');
// name: [warn, fail, unit]; a value over warn warns, over fail fails
const BUDGET = {
  transfer: [1500 * KIB, 3000 * KIB, 'KiB'],
  images: [1200 * KIB, 2400 * KIB, 'KiB'],
  largestImage: [350 * KIB, 700 * KIB, 'KiB'],
  js: [450 * KIB, 900 * KIB, 'KiB'],
  css: [120 * KIB, 250 * KIB, 'KiB'],
  fonts: [2, 3, 'families'],
  lcp: [4500, 8000, 'ms'],
  cls: [0.1, 0.25, ''],
  webgl: [3, 4, 'contexts'],
};
const show = (key, v) => (BUDGET[key][2] === 'KiB' ? `${(v / KIB).toFixed(0)} KiB` : key === 'cls' ? v.toFixed(3) : key === 'lcp' ? `${(v / 1000).toFixed(2)}s` : `${v}`);

// before the page runs: count canvases given a WebGL context; buffer LCP and layout shifts
const INIT = `(() => {
  const gl = new Set();
  window.__nfWebgl = gl;
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const ctx = get.call(this, type, ...rest);
    if (ctx && /webgl/.test(type)) gl.add(this);
    return ctx;
  };
  if (typeof OffscreenCanvas !== 'undefined') {
    const getO = OffscreenCanvas.prototype.getContext;
    OffscreenCanvas.prototype.getContext = function (type, ...rest) {
      const ctx = getO.call(this, type, ...rest);
      if (ctx && /webgl/.test(type)) gl.add(this);
      return ctx;
    };
  }
  window.__nfLcp = 0;
  window.__nfShifts = [];
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__nfLcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__nfShifts.push([e.startTime, e.value]); }).observe({ type: 'layout-shift', buffered: true });
  } catch {}
})();`;

async function quiet(page) {
  // the network is quiet: no request started or finished for 1s (15s at most)
  const t0 = Date.now();
  let last = page.events.length;
  let still = Date.now();
  while (Date.now() - t0 < 15000) {
    await sleep(200);
    const n = page.events.filter((e) => e.method?.startsWith('Network.')).length;
    if (n !== last) { last = n; still = Date.now(); }
    else if (Date.now() - still >= 1000) return;
  }
}

// the size a CDN with gzip sends: the file served for url (SPA fallback: index.html), gzipped when it is text
const TEXT = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt']);
const sizes = new Map();
function sized(url, fallback) {
  const u = new URL(url);
  if (u.origin !== site.origin) return fallback;
  if (sizes.has(u.pathname)) return sizes.get(u.pathname);
  let file = normalize(join(site.dist, decodeURIComponent(u.pathname)));
  if (!file.startsWith(site.dist) || !existsSync(file) || statSync(file).isDirectory()) file = join(site.dist, 'index.html');
  const body = readFileSync(file);
  const n = TEXT.has(extname(file)) ? gzipSync(body, { level: 6 }).length : body.length;
  sizes.set(u.pathname, n);
  return n;
}

const site = await startSite('check:perf');
const results = [];
const started = Date.now();
try {
  // one page at a time (no other tab takes the CPU), each in a new tab with its own browser context (empty cache)
  const measure = async (path, page) => {
    await page.send('Network.enable');
    await page.send('Network.setCacheDisabled', { cacheDisabled: true });
    const shown = await page.load(path, 'base', 'light', { motion: 'no-preference', init: INIT });
    if (!shown.ok) { results.push({ path, error: shown.reason }); return; }
    await quiet(page);
    const lcp = await page.eval('window.__nfLcp');
    await page.eval(`(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
      scrollTo(0, 0);
      return true;
    })()`);
    await quiet(page);
    const p = await page.eval(`(() => {
      // CLS: the largest session window (gap < 1s, window <= 5s)
      let best = 0, cur = 0, first = 0, prev = 0;
      for (const [t, v] of window.__nfShifts) {
        if (cur && (t - prev >= 1000 || t - first >= 5000)) { cur = 0; }
        if (!cur) first = t;
        cur += v; prev = t; best = Math.max(best, cur);
      }
      const families = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')));
      return { cls: best, families: [...families], webgl: window.__nfWebgl.size };
    })()`);
    const types = new Map();
    for (const e of page.events) if (e.method === 'Network.responseReceived') types.set(e.params.requestId, { type: e.params.type, url: e.params.response.url });
    const m = { transfer: 0, raw: 0, images: 0, largestImage: 0, js: 0, css: 0 };
    let largestUrl = '';
    for (const e of page.events) {
      if (e.method !== 'Network.loadingFinished') continue;
      const r = types.get(e.params.requestId);
      if (!r || r.url.startsWith('data:')) continue;
      const n = sized(r.url, e.params.encodedDataLength);
      m.transfer += n;
      m.raw += e.params.encodedDataLength;
      if (r.type === 'Image') { m.images += n; if (n > m.largestImage) { m.largestImage = n; largestUrl = r.url.split('/').pop(); } }
      if (r.type === 'Script') m.js += n;
      if (r.type === 'Stylesheet') m.css += n;
    }
    results.push({ path, ...m, largestUrl, fonts: p.families.length, families: p.families, lcp, cls: p.cls, webgl: p.webgl });
  };
  for (const path of paths) {
    const page = await site.newPage({ width: 1280, height: 900 });
    try {
      await measure(path, page);
    } finally {
      await page.close();
    }
  }
} finally {
  await site.close();
}

let fails = 0;
let warns = 0;
results.sort((a, b) => paths.indexOf(a.path) - paths.indexOf(b.path));
for (const r of results) {
  if (r.error) { fails++; console.error(`FAIL ${r.path}  ${r.error}`); continue; }
  const cells = [];
  for (const key of Object.keys(BUDGET)) {
    const [warn, fail] = BUDGET[key];
    const v = r[key];
    const mark = v > fail ? 'FAIL' : v > warn ? 'WARN' : '';
    if (mark === 'FAIL') fails++;
    if (mark === 'WARN') warns++;
    cells.push(`${key} ${show(key, v)}${mark ? ` ${mark}` : ''}`);
  }
  const line = `${r.path}  ${cells.join(' · ')}  (raw ${(r.raw / KIB).toFixed(0)} KiB; largest image ${r.largestUrl || '-'}; fonts ${r.families.join(', ') || '-'})`;
  (cells.some((c) => c.endsWith('FAIL')) ? console.error : console.log)(`${cells.some((c) => c.endsWith('FAIL')) ? 'FAIL' : cells.some((c) => c.endsWith('WARN')) ? 'WARN' : 'ok  '} ${line}`);
}
const secs = ((Date.now() - started) / 1000).toFixed(1);
const how = 'bytes = the files in site-dist, text gzipped (level 6) as a CDN sends them; LCP from a local server, for reference';
if (fails) {
  console.error(`\ncheck:perf: ${fails} over the fail line, ${warns} warning(s), in ${results.length} pages (${how}; ${secs}s)`);
  process.exit(1);
}
console.log(`check:perf: ${results.length} pages within the fail lines, ${warns} warning(s) (${how}; ${secs}s)`);
