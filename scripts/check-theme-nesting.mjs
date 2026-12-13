// Checks Theme × Mode in nested trees: a [data-theme] element (or an element inside it) takes the mode of
// its nearest data-mode (itself, else the nearest ancestor), else prefers-color-scheme. Every theme ×
// <html data-mode> none / light / dark × prefers-color-scheme light / dark × the nestings below.
// A one-mode theme keeps its mode, except a scope mode (themeScopeModes) set on the theme element or inside it.
//
//   Nestings: dark > light > theme, light > dark > theme, dark > div > light > theme, theme[data-mode] inside the
//             other mode, theme > data-mode descendant (and chains of them), a theme inside another theme, …
//   How:      headless Chrome (DevTools protocol) renders src/tokens/tokens.css; computed values of every semantic
//             token are compared with a reference <div data-theme data-mode> of the expected theme × mode. Inside
//             another theme (each of the others): nothing of the outer theme's values may reach the inner one.
//   Fallback: the same with the @scope blocks removed (browsers without @scope) must pass every case except
//             two modes above the probe, and a data-mode inside a one-mode theme (both need @scope).
//   Widths:   every case at each breakpoint (sp = 375px).
//   Aliases:  old names (tokenAliases). Static: in tokens.css, every block with a new name has its old name with
//             the same value string. Computed: in every case the probe's old and new values are equal (primitives:
//             on :root). An alias mismatch fails in the fallback too.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:theme-nesting (after npm run tokens)
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'src/tokens/tokens.css'), 'utf8');
const modesByTheme = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8').match(/export const themeModes = (\{.*?\}) as const/)[1]);
const scopeModesByTheme = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8').match(/export const themeScopeModes\b[^=]*= (\{.*?\});/)[1]);
const tokenAliases = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8').match(/export const tokenAliases = (\[[\s\S]*?\]) as const/)[1]);
const breakpoints = JSON.parse(readFileSync(join(root, 'tokens/breakpoint.json'), 'utf8')).breakpoint;
const WIDTHS = Object.values(breakpoints).map((w) => parseFloat(w) || 375);
const withoutScope = css.replace(/\n\/\* Theme: [^*]*\*\/\n@scope [^{]*\{\n[\s\S]*?\n\}\n/g, '\n');

// ---------- aliases: static (each block of tokens.css) ----------
const staticFailures = [];
let blockCount = 0;
for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
  const decls = new Map([...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const where = body.trim().split('\n')[0].trim();
  for (const a of tokenAliases) {
    const [o, n] = [decls.get(a.old), decls.get(a.new)];
    if (o === undefined && n === undefined) continue;
    if (o === undefined) staticFailures.push(`block at "${where}": ${a.new} without ${a.old}`);
    else if (n === undefined) staticFailures.push(`block at "${where}": ${a.old} without ${a.new}`);
    else if (o !== n) staticFailures.push(`block at "${where}": ${a.old} (${o}) ≠ ${a.new} (${n})`);
  }
  if (tokenAliases.some((a) => decls.has(a.old) || decls.has(a.new))) blockCount++;
}
if (staticFailures.length) {
  for (const f of staticFailures) console.error(`FAIL alias (static) ${f}`);
  console.error(`\ncheck:theme-nesting: ${staticFailures.length} alias mismatch(es) in tokens.css`);
  process.exit(1);
}

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p));
if (!chrome) {
  console.error('check:theme-nesting: Chrome not found (set CHROME_PATH)');
  process.exit(1);
}

// ---------- browser ----------
const profile = mkdtempSync(join(tmpdir(), 'nf-theme-nesting-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', 'about:blank'], {
  stdio: ['ignore', 'ignore', 'pipe'],
});
const endpoint = await new Promise((resolve, reject) => {
  let buf = '';
  const timer = setTimeout(() => reject(new Error('Chrome did not start')), 20000);
  proc.stderr.on('data', (d) => {
    buf += d;
    const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) {
      clearTimeout(timer);
      resolve(m[1]);
    }
  });
  proc.on('exit', () => reject(new Error('Chrome exited')));
});

const ws = new WebSocket(endpoint);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let nextId = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  }
});
const send = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

// ---------- cases ----------
const themes = Object.keys(modesByTheme);
const MODES = ['light', 'dark'];
/** Wrappers from the outside in: 'light' / 'dark' = <div data-mode>, '-' = plain <div>. self = data-mode on the theme element. child = probe a data-mode element inside the theme; inner = a chain of them inside the theme (same marks as wrap), the last is the probe. */
const nestings = [
  { wrap: [] },
  { wrap: ['light'] },
  { wrap: ['dark'] },
  { wrap: ['dark', 'light'] },
  { wrap: ['light', 'dark'] },
  { wrap: ['dark', '-', 'light', '-'] },
  { wrap: ['light', '-', 'dark', '-'] },
  { wrap: ['dark', 'light', 'dark'] },
  { wrap: ['light', 'dark', 'light'] },
  { wrap: ['dark'], self: 'light' },
  { wrap: ['light'], self: 'dark' },
  { wrap: ['dark', 'light'], self: 'dark' },
  { wrap: [], child: 'dark' },
  { wrap: [], child: 'light' },
  { wrap: ['dark'], child: 'light' },
  { wrap: ['light'], self: 'dark', child: 'light' },
  { wrap: [], inner: ['light', '-'] },
  { wrap: [], inner: ['light', 'dark'] },
  { wrap: [], inner: ['light', 'dark', 'light'] },
  { wrap: ['light'], inner: ['dark', '-'] },
  // inside another theme (outer): the element's own theme and mode win
  { outer: true, wrap: [], self: 'dark' },
  { outer: true, wrap: [], self: 'light' },
  { outer: true, wrap: ['light'], self: 'dark' },
  { outer: true, wrap: ['dark'] },
  { outer: true, wrap: ['light'] },
  { outer: true, wrap: [] },
];
/** Cases of a theme: the "outer" ones once per other theme. */
const casesOf = (theme) => nestings.flatMap((n) => (n.outer ? themes.filter((t) => t !== theme).map((o) => ({ ...n, outer: o })) : [n]));

// every semantic token (and old name) the stylesheet declares; primitives (--nf-ref-*) are on :root only
const PROPS = [...new Set([...css.matchAll(/^\s*(--nf-(?!ref-)[\w-]+)\s*:/gm)].map((m) => m[1]))];
const SEMANTIC_ALIASES = tokenAliases.filter((a) => !a.old.startsWith('--nf-ref-'));
const PRIMITIVE_ALIASES = tokenAliases.filter((a) => a.old.startsWith('--nf-ref-'));

const pageScript = (theme, nesting) => `(() => {
  const themeModes = ${JSON.stringify(modesByTheme)};
  const scopeModes = ${JSON.stringify(scopeModesByTheme)};
  const n = ${JSON.stringify(nesting)};
  const theme = ${JSON.stringify(theme)};
  const box = document.getElementById('cases');
  let parent = box;
  if (n.outer) {
    // another theme around it (with a mode of its own)
    const o = document.createElement('div');
    o.dataset.theme = n.outer;
    o.dataset.mode = themeModes[n.outer][0];
    parent.appendChild(o);
    parent = o;
  }
  for (const w of n.wrap) {
    const d = document.createElement('div');
    if (w !== '-') d.dataset.mode = w;
    parent.appendChild(d);
    parent = d;
  }
  const t = document.createElement('div');
  t.dataset.theme = theme;
  if (n.self) t.dataset.mode = n.self;
  parent.appendChild(t);
  let probe = t;
  const inner = n.inner ?? (n.child ? [n.child] : []);
  for (const w of inner) {
    const d = document.createElement('div');
    if (w !== '-') d.dataset.mode = w;
    probe.appendChild(d);
    probe = d;
  }
  // expected: the nearest data-mode (self or ancestor, <html> included), else the system setting
  const near = probe.closest('[data-mode]');
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const asked = near ? near.dataset.mode : system;
  // a scope mode counts only on the theme element or inside it (the theme here is never <html>)
  const inScope = !!near && t.contains(near) && (scopeModes[theme] ?? []).includes(asked);
  const mode = themeModes[theme].includes(asked) || inScope ? asked : themeModes[theme][0];
  const ref = document.querySelector('[data-ref="' + theme + '-' + mode + '"]');
  const props = ['color-scheme', ...${JSON.stringify(PROPS)}];
  const a = getComputedStyle(probe), b = getComputedStyle(ref);
  const diff = props.filter((p) => a.getPropertyValue(p).trim() !== b.getPropertyValue(p).trim());
  // old name = new name on the probe (semantic) and on :root (primitive)
  const pairs = (list, s) => list.map((x) => [x.old, s.getPropertyValue(x.old).trim(), x.new, s.getPropertyValue(x.new).trim()]).filter((x) => x[1] !== x[3]);
  const alias = [...pairs(${JSON.stringify(SEMANTIC_ALIASES)}, a), ...pairs(${JSON.stringify(PRIMITIVE_ALIASES)}, getComputedStyle(document.documentElement))];
  // modes among the ancestors (the fallback may differ from the nearest only when there are two)
  const ancestors = new Set();
  for (let e = probe.parentElement; e; e = e.parentElement) if (e.dataset.mode) ancestors.add(e.dataset.mode);
  box.textContent = '';
  // cases that need @scope: two modes above the probe, or a data-mode inside a one-mode theme
  return { mode, diff, alias, scopeOnly: (ancestors.size > 1 && !probe.dataset.mode) || (inner.some((w) => w !== '-') && themeModes[theme].length === 1) };
})()`;

const html = (styles) => `<!doctype html><html><head><style>${styles}</style></head><body>
${themes.flatMap((t) => [...modesByTheme[t], ...(scopeModesByTheme[t] ?? [])].map((m) => `<div data-ref="${t}-${m}" data-theme="${t}" data-mode="${m}"></div>`)).join('')}
<div id="cases"></div></body></html>`;

const failures = [];
let total = 0;
try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const run = async (label, styles, accept) => {
    const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: html(styles) }, sessionId);
    for (const width of WIDTHS) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId);
      for (const system of MODES) {
        await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: system }] }, sessionId);
        for (const rootMode of [null, ...MODES]) {
          await send('Runtime.evaluate', { expression: rootMode ? `document.documentElement.dataset.mode = '${rootMode}'` : 'delete document.documentElement.dataset.mode' }, sessionId);
          for (const theme of themes)
            for (const nesting of casesOf(theme)) {
              total++;
              const { result } = await send('Runtime.evaluate', { expression: pageScript(theme, nesting), returnByValue: true }, sessionId);
              const r = result.value;
              const tree = () => [`html${rootMode ? `[${rootMode}]` : ''}`, ...(nesting.outer ? [`${nesting.outer}[${modesByTheme[nesting.outer][0]}]`] : []), ...nesting.wrap.map((w) => (w === '-' ? 'div' : w)), `${theme}${nesting.self ? `[${nesting.self}]` : ''}`, ...(nesting.inner ?? (nesting.child ? [nesting.child] : [])).map((w) => (w === '-' ? 'div' : w))].join(' > ');
              if (r.diff.length && !accept(r)) failures.push(`${label} system:${system}  width:${width}  ${tree()}  expected ${theme}/${r.mode}; differs: ${r.diff.slice(0, 6).join(', ')}${r.diff.length > 6 ? ` … (${r.diff.length})` : ''}`);
              // aliases: no exemption (old and new are in the same blocks)
              for (const [o, ov, n, nv] of r.alias) failures.push(`alias ${label} system:${system}  width:${width}  ${tree()}  ${o} (${ov}) ≠ ${n} (${nv})`);
            }
        }
      }
    }
  };
  await run('@scope', css, () => false);
  await run('fallback', withoutScope, (r) => r.scopeOnly);
} finally {
  ws.close();
  proc.kill();
  await new Promise((r) => setTimeout(r, 300));
  rmSync(profile, { recursive: true, force: true });
}

for (const f of failures) console.error(`FAIL ${f}`);
if (failures.length) {
  console.error(`\ncheck:theme-nesting: ${failures.length} of ${total} case(s) failed`);
  process.exit(1);
}
console.log(
  `check:theme-nesting: ${total} cases passed (${themes.join(' / ')}; widths ${WIDTHS.join(' / ')}px; with @scope and the fallback without it); ` +
    `aliases: ${tokenAliases.length} pairs equal in ${blockCount} blocks and in every case`,
);
