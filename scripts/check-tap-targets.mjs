// Measures the touch target size of every interactive element of every site page (V3-09).
//
//   Pages:      the pages of site/src/nav.ts + the standalone routes of check-pages.mjs, served from site-dist
//               (npm run site:build first, or SITE_DIST=<dir>) by a small static server started here.
//   Conditions: every Theme (base / ocean / moss; a demo page only in the Theme it applies) × width 375 × touch emulation (Emulation.setDeviceMetricsOverride
//               mobile + Emulation.setTouchEmulationEnabled, so `pointer: coarse` matches; checked at run time).
//   Elements:   a[href], button, [role=button|tab|checkbox|radio|switch|link|menuitem|option|gridcell], input
//               (not hidden), select, textarea, summary. Skipped: not rendered (checkVisibility, 0-size, 1px
//               visually-hidden, pointer-events none), disabled / aria-disabled, inside inert / [hidden] / an aria-hidden
//               layer. aria-hidden on the control itself is not a skip (a shown control that takes the pointer).
//   Measure:    size = the hit area (not the box). It is found with elementFromPoint: from the centre of the element
//               (a wrapped link: of each line box too; the largest wins), walk left / right / up / down one pixel at a
//               time (up to 30px each way) while the point still hits the element, its descendants, or the <label> of
//               the same control. The run length on each axis is the hit width / height. This counts a pseudo-element
//               (::before with inset: -Npx) that widens the target; a part covered by another element does not count.
//               Not reachable at rest (a skip link): measured while focused. Scrollbars are hidden (scrollbar-width: none):
//               the overlay scrollbar of a sideways-scrolling box would take the pointer for a few seconds.
//   Open:       popups (Dialog, Sheet, Header menu, Select list, Tooltip, Toast, the site menu; OPEN below), one at a
//               time on a freshly loaded page: the controls shown are marked, the trigger is waited for (5s) and pressed,
//               the run waits until something appears (3s) and every animation has finished, then only the new layer
//               is measured: controls in a popup outside #root, or hidden before and shown now (the site menu). A sample that cannot be opened is a failure ("could not open").
//   Verdict:    not on the exception list: width or height < 44 fails. On the list: < 24 fails (WCAG 2.5.8).
//               An inline exception holds only for a link with other text in its parent (a lone link is not in a sentence).
//               The list is scripts/tap-target-exceptions.json (inline / spacing / alternative; page, selector, reason).
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:tap-targets (after npm run site:build). While fixing: PAGES=/a,/b THEMES=moss limit the run.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.env.SITE_DIST || join(root, 'site-dist');
if (!existsSync(join(dist, 'index.html'))) {
  console.error(`check:tap-targets: ${dist}/index.html not found (run npm run site:build)`);
  process.exit(1);
}
const WIDTH = 375;
const MIN = 44;
const MIN_EXCEPTION = 24;
const themes = Object.keys(JSON.parse(readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8').match(/export const themeModes = (\{.*?\}) as const/)[1]));
const { exceptions } = JSON.parse(readFileSync(join(root, 'scripts/tap-target-exceptions.json'), 'utf8'));
for (const e of exceptions) {
  if (!['inline', 'spacing', 'alternative'].includes(e.type) || !e.page || !e.selector || !e.reason) {
    console.error(`check:tap-targets: bad exception ${JSON.stringify(e)} (type, page, selector, reason)`);
    process.exit(1);
  }
}

// ---------- pages: same list as check-pages.mjs ----------
const navSrc = readFileSync(join(root, 'site/src/nav.ts'), 'utf8');
const STANDALONE = ['/', '/demos', '/playground', '/playground/bubble-net', '/playground/terminal', '/playground/friction', '/demos/kikyo', '/demos/whale-song', '/demos/whale-song/research', '/demos/whale-song/whales', '/demos/whale-song/tours', '/demos/whale-song/about', '/demos/kokeniwa', '/demos/hidamari', '/demos/asagiri'];
const paths = [...new Set([...STANDALONE, ...[...navSrc.matchAll(/\{ path: '(\/[^']*)', title:/g)].map((m) => m[1])])];
// open states (measured after the page itself): the trigger is the first visible match of `trigger` whose name
// contains `text`; `focus` = focus it instead of a click (Tooltip)
const OPEN = [
  { page: '/components/button', name: 'site menu', trigger: '.site-menu-button' },
  { page: '/components/button', name: 'Site search', trigger: '.site-search__trigger', text: '' },
  { page: '/components/dialog', name: 'Dialog', trigger: '.site-main .nf-button', text: '予約を確定' },
  { page: '/components/dialog', name: 'ConfirmDialog', trigger: '.site-main .nf-button', text: '削除' },
  { page: '/components/sheet', name: 'Sheet', trigger: '.site-main .nf-button', text: '詳細を見る' },
  { page: '/components/sheet', name: 'Sheet with footer', trigger: '.site-main .nf-button', text: 'フッターつき' },
  { page: '/components/sheet', name: 'Sheet from a row', trigger: '.doc-sheet-row__button', text: 'スナゴケ' },
  { page: '/components/header', name: 'Header menu', trigger: '.nf-header__menu-button', text: 'メニュー' },
  // menuButton="icon": the trigger has no text, matched by aria-label (the drawer, then the full-screen menu)
  { page: '/components/header', name: 'Header icon menu (drawer)', trigger: '.nf-header:not([data-menu]) .nf-header__menu-button[data-icon]', text: 'メニュー' },
  { page: '/components/header', name: 'Header icon menu (always)', trigger: ".nf-header[data-menu='always'] .nf-header__menu-button[data-icon]", text: 'メニュー' },
  { page: '/components/select', name: 'Select list', trigger: '.site-main .nf-select__trigger, .site-main button.nf-control', text: '' },
  { page: '/components/tooltip', name: 'Tooltip', trigger: '.site-main .nf-button', text: 'コピー', focus: true },
  { page: '/components/toast', name: 'Toast', trigger: '.doc-toast-buttons .nf-button', text: 'info' },
  { page: '/components/toast', name: 'Toast with an action', trigger: '.site-main .nf-button', text: 'スナゴケの水やりを記録' },
  { page: '/demos/kokeniwa', name: 'Kokeniwa bed Sheet', trigger: '.kk-open', text: 'タマゴケ' },
  { page: '/demos/kokeniwa', name: 'Kokeniwa memo Sheet', trigger: '.kk-open', text: 'ハイゴケは半日陰がよい' },
  { page: '/demos/whale-song', name: 'Whale Song menu', trigger: '.nf-header__menu-button', text: 'メニュー' },
  { page: '/demos/whale-song/whales', name: 'Whale Song fluke sheet', trigger: '.ws-fluke .nf-card__link', text: 'ルリ' },
  { page: '/demos/whale-song/about', name: 'Whale Song support dialog', trigger: '.ws-support__actions .nf-button', text: 'マンスリー' },
];

// while fixing: PAGES=/a,/b and THEMES=moss limit the run (the full run is the check)
const only = (v) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : null);
const onlyPages = only(process.env.PAGES);
const onlyThemes = only(process.env.THEMES);
if (onlyPages) paths.splice(0, paths.length, ...paths.filter((p) => onlyPages.includes(p)));
if (onlyThemes) themes.splice(0, themes.length, ...themes.filter((t) => onlyThemes.includes(t)));

// ---------- static server (SPA fallback to index.html) ----------
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = normalize(join(dist, pathname));
  if (!file.startsWith(dist) || !existsSync(file) || statSync(file).isDirectory()) file = join(dist, 'index.html');
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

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
  server.close();
  console.error('check:tap-targets: Chrome not found (set CHROME_PATH)');
  process.exit(1);
}

// ---------- browser ----------
const profile = mkdtempSync(join(tmpdir(), 'nf-tap-targets-'));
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
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- measurement (runs in the page) ----------
// interactive elements
const SEL_SRC = 'a[href], button, [role=button], [role=tab], [role=checkbox], [role=radio], [role=switch], [role=link], [role=menuitem], [role=option], [role=gridcell], input:not([type=hidden]), select, textarea, summary';
const measureScript = (pageExceptions, newOnly = false, markOnly = false, countOnly = false) => `(() => {
  const EXC = ${JSON.stringify(pageExceptions)};
  const NEW_ONLY = ${newOnly};
  const MIN = ${MIN}, MIN_EXC = ${MIN_EXCEPTION}, REACH = 30;
  const SEL = ${JSON.stringify(SEL_SRC)};
  const out = [];
  let skipped = 0;
  const name = (el) => {
    const parts = [];
    for (let e = el, i = 0; e && e !== document.body && i < 4; e = e.parentElement, i++) {
      let s = e.tagName.toLowerCase();
      if (e.id && !/[0-9]/.test(e.id.replace(/^[^:]*$/, ''))) { parts.unshift(s + '#' + CSS.escape(e.id)); break; }
      const role = e.getAttribute('role');
      if (role && i === 0) s += '[role=' + role + ']';
      const cls = [...e.classList].filter((c) => !/^(is-|has-)/.test(c)).slice(0, 2);
      if (cls.length) s += '.' + cls.map((c) => CSS.escape(c)).join('.');
      else if (e.parentElement) {
        const same = [...e.parentElement.children].filter((c) => c.tagName === e.tagName);
        if (same.length > 1) s += ':nth-of-type(' + (same.indexOf(e) + 1) + ')';
      }
      parts.unshift(s);
      if (cls.length && i > 0) break;
    }
    return parts.join(' > ');
  };
  const live = (el) => {
    // aria-hidden on the control itself does not skip: shown and taking the pointer, it is measured (Base UI's
    // Toast.Close is aria-hidden while unfocused). Inside an aria-hidden layer (the page under a modal) it is skipped.
    if (el.matches(':disabled, [aria-disabled=true]') || el.closest('[inert], [hidden], fieldset:disabled') || el.parentElement?.closest('[aria-hidden=true]')) return false;
    if (!el.checkVisibility({ checkVisibilityCSS: true })) return false;
    if (getComputedStyle(el).pointerEvents === 'none') return false;
    return true;
  };
  // open state: only the new layer — a control in a popup outside the page root (Base UI portals: Dialog, Sheet, Select,
  // Tooltip, Toast), or one in the page that was hidden before and is shown now (the site menu). A control the page
  // itself rendered late is not part of the popup.
  const pageRoot = document.getElementById('root');
  const inLayer = (el) => !el.__nfTapSeen && (el.__nfTapHidden || !pageRoot?.contains(el));
  const list = [...document.querySelectorAll(SEL)].filter((el) => !NEW_ONLY || inLayer(el));
  // mark: the controls shown now are the page under a popup (not measured again); count: new shown controls
  const shown = (el) => live(el) && (() => { const q = el.getBoundingClientRect(); return q.width > 2 || q.height > 2; })();
  if (${markOnly}) { for (const el of list) { if (shown(el)) el.__nfTapSeen = true; else el.__nfTapHidden = true; } return 0; }
  if (${countOnly}) return list.filter(shown).length;
  for (const el of list) {
    if (!live(el)) continue;
    let r = el.getBoundingClientRect();
    if (r.width <= 2 && r.height <= 2) { skipped++; continue; }   // visually-hidden control (its label is measured)
    el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    r = el.getBoundingClientRect();
    if (!r.width || !r.height) { skipped++; continue; }
    el.__nfTapSeen = true;
    const label = el.labels?.[0] ?? el.closest('label');
    const hits = (x, y) => {
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return false;
      const h = document.elementFromPoint(x, y);
      return !!h && (el.contains(h) || (label && label.contains(h)));
    };
    // the hit area, walked from a start point (the centre of the box, or of each line box of a wrapped link)
    const measure = () => {
      let best = [0, 0];
      const rects = [el.getBoundingClientRect(), ...el.getClientRects()];
      for (const q of rects) {
        const cx = Math.round(q.left + q.width / 2), cy = Math.round(q.top + q.height / 2);
        if (!hits(cx, cy)) continue;
        const run = (dx, dy) => { let n = 0; while (n < REACH && hits(cx + dx * (n + 1), cy + dy * (n + 1))) n++; return n; };
        const w = run(-1, 0) + run(1, 0) + 1, h = run(0, -1) + run(0, 1) + 1;
        if (Math.min(w, h) > Math.min(...best)) best = [w, h];
      }
      return best;
    };
    let [hitW, hitH] = measure();
    // not reachable at rest (a skip link shown on focus): measured while focused
    if (!hitW && !hitH && document.activeElement !== el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      [hitW, hitH] = measure();
      el.blur();
    }
    const w = hitW, h = hitH;
    const cs = getComputedStyle(el);
    const inline = el.tagName === 'A' && cs.display === 'inline';
    // inline: only a link with other text beside it in its parent (a lone link is not inside a sentence)
    const otherText = !!el.parentElement && el.parentElement.textContent.replace(el.textContent, '').trim().length > 0;
    const matched = EXC.find((e) => { try { return el.matches(e.selector) && (e.type !== 'inline' || otherText); } catch { return false; } });
    const need = matched ? MIN_EXC : MIN;
    if (w < need || h < need)
      out.push({ selector: name(el), rect: [Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10], hit: [hitW, hitH], size: [w, h], exception: matched?.type ?? null, inline, text: (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\\s+/g, ' ').slice(0, 24) });
  }
  return { out, skipped, coarse: matchMedia('(pointer: coarse)').matches, count: list.length };
})()`;


// open a page and wait until it is drawn in the Theme: 'ok' | 'skip' (a demo in another Theme's pass) | 'failed'
async function load(path, theme) {
  await send('Page.navigate', { url: origin + path }, SESSION);
  // a demo applies its own Theme (DemoShell): measured once, in the pass of that Theme
  const demo = path.startsWith('/demos/');
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) {
    await sleep(100);
    const { result } = await send('Runtime.evaluate', { expression: `document.readyState === 'complete' && document.querySelectorAll('#root *').length > 20 && (${demo} || (document.documentElement.dataset.theme ?? 'base') === '${theme}')`, returnByValue: true }, SESSION);
    ready = result.value === true;
  }
  if (!ready) return 'failed';
  if (demo) {
    await sleep(300);
    const { result } = await send('Runtime.evaluate', { expression: `(document.documentElement.dataset.theme ?? 'base') === '${theme}'`, returnByValue: true }, SESSION);
    if (result.value !== true) return 'skip';
  }
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true }, SESSION);
  await sleep(250);
  return 'ok';
}
// every running animation / transition has finished (or 3s passed)
const settle = `Promise.race([Promise.all(document.getAnimations().map((a) => a.finished.catch(() => null))), new Promise((r) => setTimeout(r, 3000))]).then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))).then(() => true)`;

let SESSION;
const failures = [];
// open states that could not be opened: counted as failures (a sample never measured must not pass)
const notOpened = [];
let measured = 0;
let skipped = 0;
const started = Date.now();
try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  SESSION = sessionId;
  await send('Page.enable', {}, sessionId);
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: 812, deviceScaleFactor: 2, mobile: true }, sessionId);
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }, sessionId);
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] }, sessionId);
  let script;
  for (const theme of themes) {
    if (script) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: script }, sessionId);
    // no scrollbars while measuring: in the mobile emulation the overlay scrollbar of a sideways-scrolling box takes the
    // pointer for a few seconds after load and cut the hit area of the links in it (overlay: the layout does not change)
    ({ identifier: script } = await send('Page.addScriptToEvaluateOnNewDocument', { source: `try { localStorage.setItem('nf-theme', '${theme}'); } catch {}
      document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '* { scrollbar-width: none !important; }'; document.head.append(s); });` }, sessionId));
    for (const path of paths) {
      const loaded = await load(path, theme);
      if (loaded === 'skip') continue;
      if (loaded === 'failed') {
        failures.push({ page: path, theme, selector: '(page did not render or the theme did not apply)', size: [0, 0], rect: [0, 0], hit: [0, 0] });
        continue;
      }
      const pageExceptions = exceptions.filter((e) => e.page === '*' || e.page === path);
      const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: measureScript(pageExceptions), returnByValue: true }, sessionId);
      if (exceptionDetails) throw new Error(`${path}: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
      const r = result.value;
      if (!r.coarse) throw new Error('touch emulation did not give (pointer: coarse)');
      measured += r.count;
      skipped += r.skipped;
      for (const f of r.out) failures.push({ page: path, theme, ...f });
      // ModeToggle (V7-03): its two labels are switched by CSS only. Under data-mode=dark the shown one is __to-light, under
      // light __to-dark (computed display); the rules once went missing from ModeToggle.css and the toggle stuck on "to dark".
      const { result: toggles } = await send('Runtime.evaluate', { returnByValue: true, expression: `(() => {
        const els = [...document.querySelectorAll('.nf-mode-toggle')].filter((b) => b.checkVisibility());
        if (!els.length) return null;
        const html = document.documentElement, was = html.getAttribute('data-mode'), bad = [];
        for (const [mode, want, hide] of [['dark', 'to-light', 'to-dark'], ['light', 'to-dark', 'to-light']]) {
          html.setAttribute('data-mode', mode);
          for (const b of els) {
            const shown = (c) => getComputedStyle(b.querySelector('.nf-mode-toggle__' + c)).display !== 'none';
            if (!shown(want) || shown(hide)) bad.push(mode + ': ' + (shown(want) ? '' : want + ' hidden ') + (shown(hide) ? hide + ' shown' : ''));
          }
        }
        was === null ? html.removeAttribute('data-mode') : html.setAttribute('data-mode', was);
        return bad;
      })()` }, sessionId);
      if (toggles.value?.length) failures.push({ page: path, theme, selector: '.nf-mode-toggle (label shown for the mode)', size: [0, 0], rect: [0, 0], hit: [0, 0], text: toggles.value.join('; ') });
      // open states, one at a time from a fresh page: mark what is shown, press the trigger (waiting for it),
      // wait for the motion to end, measure only the controls that appeared (the new layer), then reload
      for (const o of OPEN.filter((x) => x.page === path)) {
        if ((await load(path, theme)) !== 'ok') { notOpened.push(`could not open ${o.name} on ${path} (${theme}): the page did not load`); continue; }
        // the page is still: the number of controls has not changed for 0.6s (5s at most) and the motion has ended
        await send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(async () => {
          let last = -1, still = 0;
          for (let i = 0; i < 25 && still < 3; i++) {
            const n = document.querySelectorAll(${JSON.stringify(SEL_SRC)}).length;
            still = n === last ? still + 1 : 0; last = n;
            await new Promise((r) => setTimeout(r, 200));
          }
          return true;
        })()` }, sessionId);
        await send('Runtime.evaluate', { expression: settle, awaitPromise: true }, sessionId);
        await send('Runtime.evaluate', { expression: measureScript([], false, true), returnByValue: true }, sessionId);
        const { result: pressed } = await send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(async () => {
          for (let i = 0; i < 50; i++) {
            const t = [...document.querySelectorAll(${JSON.stringify(o.trigger)})].find((e) => e.checkVisibility() && (e.getAttribute('aria-label') || e.textContent).includes(${JSON.stringify(o.text ?? '')}));
            if (t) {
              t.scrollIntoView({ block: 'center', behavior: 'instant' });
              if (${!!o.focus}) t.focus(); else t.click();
              return true;
            }
            await new Promise((r) => setTimeout(r, 100));
          }
          return false;
        })()` }, sessionId);
        if (pressed.value !== true) { notOpened.push(`could not open ${o.name} on ${path} (${theme}): no trigger ${o.trigger} "${o.text ?? ''}" within 5s`); continue; }
        if (!o.focus) {
          let appeared = false;
          for (let i = 0; i < 30 && !appeared; i++) {
            await sleep(100);
            const { result } = await send('Runtime.evaluate', { expression: measureScript([], true, false, true), returnByValue: true }, sessionId);
            appeared = result.value > 0;
          }
          if (!appeared) { notOpened.push(`could not open ${o.name} on ${path} (${theme}): nothing appeared within 3s`); continue; }
        }
        await send('Runtime.evaluate', { expression: settle, awaitPromise: true }, sessionId);
        const { result: opened, exceptionDetails: e2 } = await send('Runtime.evaluate', { expression: measureScript(pageExceptions, true), returnByValue: true }, sessionId);
        if (e2) throw new Error(`${path} (${o.name}): ${e2.exception?.description ?? e2.text}`);
        measured += opened.value.count;
        for (const f of opened.value.out) failures.push({ page: `${path} (${o.name})`, theme, ...f });
      }
    }
  }
} finally {
  ws.close();
  proc.kill();
  server.close();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}

for (const f of failures) {
  const kind = f.exception ? `exception(${f.exception}) < ${MIN_EXCEPTION}` : f.inline ? `inline, not listed` : `< ${MIN}`;
  console.error(`FAIL ${f.page}  ${f.theme}  ${f.selector}  ${f.size[0]}×${f.size[1]} (rect ${f.rect.join('×')}, hit ${f.hit.join('×')})  ${kind}${f.text ? `  "${f.text}"` : ''}`);
}
for (const m of notOpened) console.error(`FAIL ${m}`);
const secs = ((Date.now() - started) / 1000).toFixed(1);
if (failures.length || notOpened.length) {
  console.error(`\ncheck:tap-targets: ${failures.length} failure(s), ${notOpened.length} could not open, in ${measured} elements (${paths.length} pages × ${themes.length} themes, ${secs}s)`);
  process.exit(1);
}
console.log(`check:tap-targets: ${measured} elements passed, 0 could not open (${paths.length} pages × ${themes.join(' / ')} at ${WIDTH}px, touch; ${skipped} visually-hidden skipped; ${exceptions.length} exceptions; ${secs}s)`);
