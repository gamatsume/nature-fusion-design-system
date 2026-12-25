// webglField reads the color roles without a 2D canvas, and every other color as before (N-008).
//
//   The page: scripts/fixtures/webgl-color.ts, bundled here with esbuild into a temp dir. Calls of the 2D canvas
//   (clearRect, fillRect, getImageData) are counted. Expected values: the same color drawn on a 1×1 canvas and read back.
//   Moving and under reduced motion (the still frame), each:
//   1. Every Theme × mode (and the modes only a part of the page takes: ocean light), one after the other in the same page: all roles have the expected value, no 2D canvas call.
//   2. Role overridden on the element: opaque hex (#rgb, #rrggbb, upper case) = the expected value, no 2D canvas call;
//      other forms (alpha, functions, wide gamut, names, invalid) = the expected value, read through the canvas.
//   3. Every value of a channel (0–255, as grey) = value / 255.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:webgl-color
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { root, sleep, startSite, themeModes } from './site-browser.mjs';

// Theme → modes only a part of the page takes (data-mode on an element; src/tokens/tokens.ts themeScopeModes)
const scopeModes = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8').match(/export const themeScopeModes[^=]*= (\{.*?\})/)[1]);

const HEX = ['#000', '#fff', '#1a9', '#0C8', '#000000', '#ffffff', '#010203', '#7f8081', '#ABCDEF', '#aBcDeF'];
const OTHER = [
  // alpha
  '#1a98', '#11aa9980', '#11aa99ff', '#11aa9900', 'rgb(200 100 50 / 0.5)', 'rgba(17, 170, 153, 0.01)', 'transparent',
  // functions and names
  'rgb(17, 170, 153)', 'rgb(12.6 99.5 200.4)', 'rgb(300 -20 50%)', 'hsl(200 50% 40%)', 'hwb(120 10% 20%)', 'rebeccapurple', 'color-mix(in srgb, #123456, #fedcba)',
  // wide gamut
  'color(display-p3 1 0 0)', 'color(srgb 0.2 0.4 0.6)', 'oklch(0.7 0.3 150)', 'lab(50 80 -60)',
  // invalid
  '#', '#12', '#12345', '#1234567', '#ggg', '#12345g', '112233', '#11 2233', 'not-a-color', 'rgb(1 2)', '""',
];

const failures = [];
const fail = (where, what) => failures.push(`${where}  ${what}`);

const dist = mkdtempSync(join(tmpdir(), 'nf-webgl-color-'));
await build({
  entryPoints: [join(root, 'scripts/fixtures/webgl-color.ts')],
  bundle: true,
  outdir: dist,
  entryNames: 'fixture',
  format: 'esm',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' },
  logLevel: 'error',
});
writeFileSync(
  join(dist, 'index.html'),
  '<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>webgl color</title><link rel="stylesheet" href="/fixture.css"></head><body><div id="host" style="position:relative;width:40px;height:40px"></div><script type="module" src="/fixture.js"></script></body></html>',
);
process.env.SITE_DIST = dist;
const site = await startSite('check-webgl-color');

// __calls: 2D canvas calls of the page. __want(color): the color through a 1×1 canvas (not counted).
const INIT = `(() => {
  window.__calls = 0;
  const P = CanvasRenderingContext2D.prototype, real = {};
  for (const n of ['clearRect', 'fillRect', 'getImageData']) {
    real[n] = P[n];
    P[n] = function (...a) { window.__calls++; return real[n].apply(this, a); };
  }
  let c;
  window.__want = (color) => {
    c ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    real.clearRect.call(c, 0, 0, 1, 1);
    c.fillStyle = '#000';
    c.fillStyle = color;
    real.fillRect.call(c, 0, 0, 1, 1);
    return [...real.getImageData.call(c, 0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255);
  };
  // the values after the next color refresh (moving: 0.5 s of field time; still: every redraw)
  window.__read = async (still) => {
    window.__calls = 0;
    if (still) __field.redraw();
    else {
      const from = performance.now(), frames = __last().frames;
      while (performance.now() - from < 700 || __last().frames < frames + 40) await new Promise(requestAnimationFrame);
    }
    return { ...__last(), calls: window.__calls };
  };
})()`;
const same = (a, b) => a?.length === 3 && a.every((v, i) => v === b[i]);
let checked = 0;

async function run(motion) {
  const still = motion === 'reduce';
  const where = still ? 'still' : 'moving';
  const page = await site.newPage({ width: 400, height: 300 });
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: INIT });
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: motion }] });
  await page.send('Page.navigate', { url: `${site.origin}/` });
  let drawn = false;
  for (let i = 0; i < 100 && !drawn; i++) {
    await sleep(100);
    drawn = await page.eval('window.__last?.().frames > 0').catch(() => false);
  }
  if (!drawn) {
    fail(where, 'the field drew nothing');
    return page.close();
  }
  const first = await page.eval('({ still: __last().still, calls: __calls })');
  if (first.still !== still) fail(where, `the first frame has still = ${first.still}`);
  if (first.calls) fail(`${where} first frame`, `${first.calls} 2D canvas call(s)`);

  // 1. Themes and modes
  for (const [theme, modes] of Object.entries(themeModes)) {
    for (const [mode, part] of [...modes.map((m) => [m]), ...(scopeModes[theme] ?? []).map((m) => [modes[0], m])]) {
      const at = `${where} ${theme} ${mode}${part ? ` with a ${part} part` : ''}`;
      const r = await page.eval(`(async () => {
        document.documentElement.dataset.theme = '${theme}';
        document.documentElement.dataset.mode = '${mode}';
        document.getElementById('host').${part ? `dataset.mode = '${part}'` : `removeAttribute('data-mode')`};
        const got = await __read(${still});
        const cs = getComputedStyle(document.getElementById('host'));
        const css = Object.fromEntries(Object.entries(__roles).map(([r, name]) => [r, cs.getPropertyValue(name).trim()]));
        return { ...got, css, want: Object.fromEntries(Object.entries(css).map(([r, v]) => [r, __want(v)])) };
      })()`);
      if (r.calls) fail(at, `${r.calls} 2D canvas call(s); values: ${Object.values(r.css).filter((v) => !/^#[0-9a-f]{6}$/i.test(v)).join(' ') || 'all #rrggbb'}`);
      for (const role of Object.keys(r.css)) {
        checked++;
        if (!r.css[role]) fail(at, `${role} has no value`);
        if (!same(r.colors[role], r.want[role])) fail(at, `${role} ${r.css[role]}: ${r.colors[role]}, the canvas gives ${r.want[role]}`);
      }
    }
  }

  await page.eval(`document.getElementById('host').removeAttribute('data-mode')`);

  // 2. one role overridden on the element (moving: 14 roles at a time, a refresh takes 0.7 s)
  const read = (values) => page.eval(`(async () => {
    const host = document.getElementById('host'), names = Object.entries(__roles), values = ${JSON.stringify(values)};
    values.forEach((v, i) => host.style.setProperty(names[i][1], v));
    const got = await __read(${still});
    const cs = getComputedStyle(host);
    const out = values.map((v, i) => ({ v, got: got.colors[names[i][0]], want: __want(cs.getPropertyValue(names[i][1]).trim()) }));
    values.forEach((v, i) => host.style.removeProperty(names[i][1]));
    return { out, calls: got.calls };
  })()`);
  const inTurns = async (list, name, canvas) => {
    for (let i = 0; i < list.length; i += 14) {
      const part = list.slice(i, i + 14);
      const { out, calls } = await read(part);
      for (const { v, got, want } of out) {
        checked++;
        if (!same(got, want)) fail(`${where} ${name}`, `${v}: ${got}, the canvas gives ${want}`);
      }
      if (canvas ? calls < part.length * 3 : calls) fail(`${where} ${name}`, `${calls} 2D canvas call(s) for ${part.length} values`);
    }
  };
  await inTurns(HEX, 'opaque hex', false);
  await inTurns(OTHER, 'other forms', true);

  // 3. every value of a channel (the still frame: read at once)
  if (still) {
    const grey = Array.from({ length: 256 }, (_, i) => `#${i.toString(16).padStart(2, '0').repeat(3)}`);
    await inTurns(grey, 'grey', false);
  }
  await page.close();
}

try {
  await run('reduce');
  await run('no-preference');
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`check-webgl-color: ${failures.length} failure(s)`);
  for (const f of failures.slice(0, 40)) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`check-webgl-color: ${checked} colors have the canvas's value; the roles of every Theme and mode are read without a 2D canvas (moving and still)`);
