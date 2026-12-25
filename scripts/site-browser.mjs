// Shared by check-a11y.mjs, check-overflow.mjs and check-perf.mjs: serves site-dist, starts a headless Chrome (CDP) and
// loads a page in a Theme and a mode.
//
//   Pages:  the pages of site/src/nav.ts + STANDALONE of scripts/check-pages.mjs (the list of check-tap-targets.mjs).
//   Server: a small static server on 127.0.0.1 (SPA fallback to index.html) over SITE_DIST (default: site-dist).
//   Chrome: CHROME_PATH, else the usual install paths; the profile is a temp dir (os.tmpdir(), so TMPDIR moves it).
//   Load:   localStorage nf-theme / nf-mode set before the page runs, prefers-color-scheme to the mode, reduced motion
//           (load(..., { motion: 'no-preference' }) lets the page move; init = more script run before the page's own).
//           A demo applies its own Theme (DemoShell): load() reports the Theme and mode the page shows.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Theme → modes it has (src/tokens/tokens.ts themeModes). */
export const themeModes = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.ts'), 'utf8').match(/export const themeModes = (\{.*?\}) as const/)[1]);

/** Every site page: STANDALONE of check-pages.mjs + the pages of nav.ts. */
export function sitePaths() {
  const standalone = JSON.parse(readFileSync(join(root, 'scripts/check-pages.mjs'), 'utf8').match(/const STANDALONE = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
  const nav = readFileSync(join(root, 'site/src/nav.ts'), 'utf8');
  return [...new Set([...standalone, ...[...nav.matchAll(/\{ path: '(\/[^']*)', title:/g)].map((m) => m[1])])];
}

/** PAGES=/a,/b and THEMES=moss limit a run while fixing (the full run is the check). */
export function only(list, env) {
  const v = process.env[env];
  if (!v) return list;
  const keep = v.split(',').map((x) => x.trim()).filter(Boolean);
  return list.filter((x) => keep.includes(x));
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };

/** Starts the server and Chrome. name = the check's name (for errors). */
export async function startSite(name) {
  const dist = process.env.SITE_DIST || join(root, 'site-dist');
  if (!existsSync(join(dist, 'index.html'))) {
    console.error(`${name}: ${dist}/index.html not found (run npm run site:build)`);
    process.exit(1);
  }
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
    console.error(`${name}: Chrome not found (set CHROME_PATH)`);
    process.exit(1);
  }
  const profile = mkdtempSync(join(tmpdir(), `nf-${name.replace(/\W/g, '-')}-`));
  const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--enable-unsafe-swiftshader', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', 'about:blank'], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  let closed = false;
  // stops Chrome, removes the profile and closes the server: on close(), a failed start, or SIGINT / SIGTERM
  const cleanup = () => {
    if (closed) return;
    closed = true;
    try { proc.kill(); } catch {}
    // Chrome's helper processes keep the pipe open for a while after it exits: node would wait for them
    proc.stderr.destroy();
    server.close();
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch {}
  };
  for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => { cleanup(); process.exit(130); });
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
  }).catch((e) => { cleanup(); throw e; });
  const ws = new WebSocket(endpoint);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', () => reject(new Error(`no answer from ${endpoint}`)), { once: true });
  }).catch((e) => { cleanup(); throw e; });
  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) for (const l of listeners) l(msg);
  });
  // a command not answered in 60s fails (a page that stopped answering does not hang the run)
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`${method}: no answer in 60s`));
      }, 60000);
      pending.set(id, { resolve: (v) => { clearTimeout(timer); resolve(v); }, reject: (e) => { clearTimeout(timer); reject(e); } });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });

  /** A new tab. width / height: the viewport. */
  async function newPage({ width = 1280, height = 900 } = {}) {
    // its own browser context (tabs run at once without sharing localStorage) and its own window (visible: frames run)
    const { browserContextId } = await send('Target.createBrowserContext', { disposeOnDetach: true });
    const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId, newWindow: true });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (method, params) => send(method, params, sessionId);
    await s('Page.enable');
    await s('Runtime.enable');
    const events = [];
    const listener = (msg) => { if (msg.sessionId === sessionId) events.push(msg); };
    listeners.add(listener);
    let script;
    const page = {
      send: s,
      events,
      async resize(w, h = height) {
        await s('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      },
      /** Evaluates an expression (awaits a promise); throws on a page exception. */
      async eval(expression) {
        const { result, exceptionDetails } = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
        if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
        return result.value;
      },
      /**
       * Opens path in theme / mode. Returns { ok, theme, mode, reason }: the Theme and mode the page shows
       * (a demo shows its own Theme), ok = false when it did not render within 10s, or when data-mode is not the mode
       * asked for (the only mode of the Theme shown, when it has one). Rendered = the lazy page is in (no
       * .site-loading / .demo-loading placeholder of site/src/main.tsx).
       */
      async load(path, theme = 'base', mode = 'light', { motion = 'reduce', init = '' } = {}) {
        if (script) await s('Page.removeScriptToEvaluateOnNewDocument', { identifier: script });
        ({ identifier: script } = await s('Page.addScriptToEvaluateOnNewDocument', { source: `try { localStorage.setItem('nf-theme', '${theme}'); localStorage.setItem('nf-mode', '${mode}'); } catch {}\n${init}` }));
        await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: mode }, { name: 'prefers-reduced-motion', value: motion }] });
        events.length = 0;
        await s('Page.navigate', { url: origin + path });
        const demo = path.startsWith('/demos/');
        // drawn: the lazy page is in, the Theme is the one asked for (a demo: its own) and data-mode is the mode asked
        // for, or the only mode of the Theme shown (ocean: dark)
        const shownNow = `(() => {
          const h = document.documentElement, t = h.dataset.theme ?? 'base', modes = ${JSON.stringify(themeModes)}[t] ?? [];
          return { theme: t, mode: h.dataset.mode ?? null, want: modes.includes('${mode}') ? '${mode}' : modes[0] };
        })()`;
        let ready = false;
        for (let i = 0; i < 100 && !ready; i++) {
          await sleep(100);
          ready = await page.eval(`document.readyState === 'complete' && document.querySelectorAll('#root *').length > 20 && !document.querySelector('.site-loading, .demo-loading') && (${demo} || (document.documentElement.dataset.theme ?? 'base') === '${theme}')`).catch(() => false);
        }
        if (!ready) return { ok: false, theme, mode, reason: 'the page did not render or the Theme did not apply' };
        if (demo) await sleep(300);
        let shown;
        for (let i = 0; i < 20; i++) {
          shown = await page.eval(shownNow);
          if (shown.mode === shown.want) break;
          await sleep(100);
        }
        if (shown.mode !== shown.want) return { ok: false, theme: shown.theme, mode: shown.mode, reason: `mode ${shown.mode ?? '(none)'} drawn, ${shown.want} asked` };
        await page.eval('document.fonts.ready.then(() => true)');
        await sleep(250);
        return { ok: true, theme: shown.theme, mode: shown.mode };
      },
      async close() {
        listeners.delete(listener);
        await send('Target.closeTarget', { targetId }).catch(() => {});
        await send('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
      },
    };
    await page.resize(width, height);
    return page;
  }

  async function close() {
    ws.close();
    proc.kill();
    await sleep(300);
    cleanup();
  }
  return { origin, dist, send, newPage, close };
}

/** Runs task(item, page) over items with n tabs at once. */
export async function pool(site, items, n, opts, task) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(n, queue.length) }, async () => {
    const page = await site.newPage(opts);
    try {
      while (queue.length) {
        const item = queue.shift();
        if (process.env.DEBUG) console.error(`… ${JSON.stringify(item)}`);
        await task(item, page);
      }
    } finally {
      await page.close();
    }
  }));
}
