// WebGL effects that lose their context show the host's background, and come back as they were (N-012).
//
//   A lost canvas is painted white with a broken mark at its next repaint (a resize, hidden and shown again).
//   The page: scripts/fixtures/webgl-lost.tsx, bundled here with esbuild into a temp dir (ocean dark, base light).
//   1. Lost, then resized / hidden and shown: the picture of each effect is the one without its canvas (pixels).
//   2. Restored: it draws again, with no more draws per frame than before (no second loop), and the canvas has the
//      inline visibility (value and priority) its caller gave it.
//   3. Lost again (before the first frame too), restored with setup failing (stays hidden; the next restore works),
//      paused or resumed while lost.
//   4. Unmounted while lost: nothing is left, and a context restored later does not draw.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:webgl-lost
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { build } from 'esbuild';
import { pool, root, sleep, startSite } from './site-browser.mjs';

const dist = mkdtempSync(join(tmpdir(), 'nf-webgl-lost-'));
await build({
  bundle: true,
  outdir: dist,
  format: 'esm',
  logLevel: 'error',
  entryPoints: [join(root, 'scripts/fixtures/webgl-lost.tsx')],
  entryNames: 'fixture',
  jsx: 'automatic',
  alias: { '@nf/effects': join(root, 'src/effects') },
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'file', '.png': 'file' },
});
copyFileSync(join(root, 'site/src/assets/images/footer/water.webp'), join(dist, 'photo.webp'));

const IDS = ['melt', 'photo', 'deep', 'net', 'kept', 'own'];
/** Inline visibility each canvas starts with (own: its caller hides it). */
const VISIBILITY = { melt: '', photo: '', deep: '', net: '', kept: 'visible!important', own: 'hidden' };
// before the page's own scripts: the contexts by effect, the draws by effect and frame, and a switch that fails setup
const PROBE = `window.__gl = {}; window.__draws = {}; window.__peak = {}; window.__errors = []; window.__fail = false;
addEventListener('error', (e) => window.__errors.push(e.message));
let inFrame = {}; const next = () => { inFrame = {}; requestAnimationFrame(next); }; requestAnimationFrame(next);
const get = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (type, ...a) {
  const c = get.call(this, type, ...a), id = this.closest?.('[id]')?.id;
  if (type === 'webgl2' && c && id) window.__gl[id] = { c, id, ext: c.getExtension('WEBGL_lose_context') };
  return c;
};
for (const name of ['drawArrays', 'drawArraysInstanced', 'drawElements', 'drawElementsInstanced']) {
  const f = WebGL2RenderingContext.prototype[name];
  WebGL2RenderingContext.prototype[name] = function (...a) {
    const id = Object.values(window.__gl).find((g) => g.c === this)?.id;
    window.__draws[id] = (window.__draws[id] ?? 0) + 1;
    inFrame[id] = (inFrame[id] ?? 0) + 1;
    window.__peak[id] = Math.max(window.__peak[id] ?? 0, inFrame[id]);
    return f.apply(this, a);
  };
}
const linked = WebGL2RenderingContext.prototype.getProgramParameter;
WebGL2RenderingContext.prototype.getProgramParameter = function (p, name) { return window.__fail && name === this.LINK_STATUS ? false : linked.call(this, p, name); };`;
const combos = [['ocean', 'dark'], ['base', 'light']];
for (const [theme, mode] of combos) {
  writeFileSync(
    join(dist, `${theme}.html`),
    `<!DOCTYPE html><html lang="ja" data-theme="${theme}" data-mode="${mode}"><head><meta charset="utf-8"><title>${theme}</title><link rel="stylesheet" href="/fixture.css"><script>${PROBE}</script></head><body><div id="root"></div><script type="module" src="/fixture.js"></script></body></html>`,
  );
}
writeFileSync(join(dist, 'index.html'), '<!DOCTYPE html><title>index</title>');
process.env.SITE_DIST = dist;

/** A PNG from Chrome (8 bit, RGB or RGBA, not interlaced) as pixels. */
function decode(png) {
  let at = 8, width, channels;
  const data = [];
  while (at < png.length) {
    const size = png.readUInt32BE(at), type = png.toString('latin1', at + 4, at + 8), body = png.subarray(at + 8, at + 8 + size);
    if (type === 'IHDR') { width = body.readUInt32BE(0); channels = body[9] === 6 ? 4 : 3; }
    if (type === 'IDAT') data.push(body);
    at += size + 12;
  }
  const raw = inflateSync(Buffer.concat(data)), line = width * channels, height = raw.length / (line + 1), out = Buffer.alloc(line * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (line + 1)];
    for (let i = 0; i < line; i++) {
      const a = i < channels ? 0 : out[y * line + i - channels], b = y ? out[(y - 1) * line + i] : 0, c = i < channels || !y ? 0 : out[(y - 1) * line + i - channels];
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      out[y * line + i] = raw[y * (line + 1) + 1 + i] + [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][filter];
    }
  }
  return { width, channels, out };
}
/** Largest difference of a channel inside a rect. */
function difference(a, b, { x, y, w, h }) {
  let most = 0;
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) for (let k = 0; k < 3; k++) {
    const at = (j * a.width + i) * a.channels + k;
    most = Math.max(most, Math.abs(a.out[at] - b.out[at]));
  }
  return most;
}

const site = await startSite('check:webgl-lost');
const fails = [];
let passed = 0;

try {
  await pool(site, combos, 2, { width: 400, height: 860 }, async ([theme], page) => {
    const check = (ok, message) => { if (ok) passed++; else fails.push(`${theme}, ${message}`); };
    const run = (code) => page.eval(`${code}; true`);
    const frames = () => page.eval('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
    const shot = async () => decode(Buffer.from((await page.send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
    const lose = () => run(`Object.values(window.__gl).forEach((g) => g.ext.loseContext())`);
    const restore = () => run(`Object.values(window.__gl).forEach((g) => g.ext.restoreContext())`);
    const until = async (code, what) => {
      for (let i = 0; i < 200; i++) { if (await page.eval(code).catch(() => false)) return; await sleep(50); }
      throw new Error(`${theme}: ${what}`);
    };
    const lost = (yes) => until(`Object.values(window.__gl).every((g) => g.c.isContextLost() === ${yes})`, `contexts not ${yes ? 'lost' : 'restored'}`);
    const press = () => run(`document.querySelector('.nf-motion-toggle').click()`);
    const boxes = (style) => run(`document.querySelectorAll('#root div[id]').forEach((e) => { Object.assign(e.style, ${JSON.stringify(style)}); })`);
    const canvases = () => page.eval(`Object.fromEntries(${JSON.stringify(IDS)}.map((id) => { const s = document.querySelector('#' + id + ' canvas').style; return [id, s.getPropertyValue('visibility') + (s.getPropertyPriority('visibility') && '!important')]; }))`);

    /** The picture now, against the same one without the canvases. */
    const compare = async () => {
      await frames();
      await sleep(150);
      const now = await shot();
      await run(`{ const s = document.createElement('style'); s.id = 'ground'; s.textContent = 'canvas { display: none !important }'; document.head.append(s); }`);
      await frames();
      const ground = await shot();
      const rects = await page.eval(`Object.fromEntries(${JSON.stringify(IDS)}.map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return [id, { x: Math.ceil(r.x), y: Math.ceil(r.y), w: Math.floor(r.width) - 1, h: Math.floor(r.height) - 1 }]; }))`);
      await run(`document.getElementById('ground').remove()`);
      return Object.fromEntries(IDS.map((id) => [id, difference(now, ground, rects[id])]));
    };
    const ground = async (where) => {
      const d = await compare();
      for (const id of IDS) check(d[id] <= 2, `${where}: ${id} is not the host's background (differs by ${d[id]} of 255)`);
    };
    let peak;
    /** Drawn again; moving or still; the canvas as its caller left it. */
    const back = async (where, moving = true) => {
      await until(`Object.values(window.__gl).every((g) => !g.c.isContextLost()) && ${JSON.stringify(IDS)}.every((id) => window.__draws[id] > 0)`, `${where}: did not draw`);
      // the photo loads again, and the canvas of Shinkai fades in
      await sleep(900);
      const n = await page.eval(`(async () => { const from = { ...window.__draws }; window.__peak = {}; await new Promise((r) => setTimeout(r, 600)); return { from, to: { ...window.__draws }, peak: { ...window.__peak } }; })()`);
      peak ??= n.peak;
      const seen = await canvases();
      for (const id of IDS) {
        const drew = n.to[id] - n.from[id];
        check(moving ? drew > 2 : drew === 0, `${where}: ${id} drew ${drew} times, want ${moving ? 'moving' : 'still'}`);
        if (moving) check(n.peak[id] <= peak[id], `${where}: ${id} drew ${n.peak[id]} times in a frame, ${peak[id]} at first`);
        check(seen[id] === VISIBILITY[id], `${where}: ${id} has visibility "${seen[id]}", want "${VISIBILITY[id]}"`);
      }
      const d = await compare();
      for (const id of IDS) check(id === 'own' ? d[id] <= 2 : d[id] > 8, `${where}: ${id} ${id === 'own' ? 'is shown' : 'is blank'} (differs from the background by ${d[id]})`);
    };
    const drop = async () => { await lose(); await lost(true); await run('window.__draws = {}'); };

    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    await page.send('Page.navigate', { url: `${site.origin}/${theme}.html` });
    await until(`${JSON.stringify(IDS)}.every((id) => window.__draws?.[id] > 0)`, 'the effects did not draw');
    await back('opened');

    await drop();
    await ground('lost');
    await boxes({ width: '260px' });
    await ground('lost, wider');
    await boxes({ height: '120px' });
    await ground('lost, taller');
    await boxes({ display: 'none' });
    await frames();
    await boxes({ display: '' });
    await ground('lost, hidden and shown');
    await restore();
    await back('restored');

    // twice in a row: the second loss comes before the first frame
    await drop();
    await restore();
    await lost(false);
    await drop();
    await boxes({ width: '220px', height: '100px' });
    await ground('lost again');
    await restore();
    await back('restored again');

    // setup fails after the restore: not a blank or white canvas, and the next restore still works
    await drop();
    await run('window.__fail = true');
    await restore();
    await lost(false);
    await boxes({ width: '250px' });
    await ground('setup failed');
    check(!Object.keys(await page.eval('window.__draws')).length, 'setup failed: still drawing');
    await drop();
    await boxes({ width: '230px' });
    await ground('setup failed, lost again');
    await run('window.__fail = false');
    await restore();
    await back('restored after a failure');

    await drop();
    await press();
    await boxes({ width: '240px' });
    await ground('lost, paused');
    await restore();
    await back('restored while paused', false);
    await drop();
    await press();
    await ground('lost, resumed');
    await restore();
    await back('restored after resuming');

    await drop();
    await run('window.show(false)');
    await frames();
    await restore();
    await sleep(500);
    const end = await page.eval(`({ canvases: document.querySelectorAll('canvas').length, draws: Object.keys(window.__draws).length, errors: window.__errors })`);
    check(end.canvases === 0 && end.draws === 0, `unmounted while lost: ${end.canvases} canvases, ${end.draws} effects drew`);
    check(!end.errors.length, `errors: ${end.errors.join(' / ')}`);
  });
} catch (e) {
  fails.push(e.message);
} finally {
  await site.close();
  rmSync(dist, { recursive: true, force: true });
}
if (fails.length) {
  console.error(`check:webgl-lost: ${fails.length} failed, ${passed} passed`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`check:webgl-lost: ${passed} passed (${IDS.length} effects, ${combos.length} Themes)`);
