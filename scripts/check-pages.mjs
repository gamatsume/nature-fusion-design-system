// Renders every docs route to a string and fails on any runtime error (e.g. an MDX expression
// like {min} in prose, or a component touching `window` during render).
//
//   Pages: every page in site/src/nav.ts, /, /demos, /playground, /demos/kikyo, /demos/whale-song, /demos/kokeniwa, /demos/hidamari
//   How:   Vite ssrLoadModule (the site's own config: MDX, aliases) + react-dom/server renderToString
//   Docs pages: every h2 / h3 of the page text (outside live examples) has an id, no id repeats
//   Links: every nav link (bar, sidebar, section indexes, redirects) reaches a page, and every internal link
//          (href="/…" in the rendered pages outside live examples, and ](/…) in the .mdx sources) reaches a
//          route, a file in site/public, or a redirect to one (nav.ts redirects / anchorRedirects); #id must exist on a docs page
//   Skip links: on every rendered page (demos and live examples too) a skip link to "#id" finds that id on the page; one
//          without "#" ("main") leaves the page and fails, and so does skipTo="main" in the sources (code samples).
//          A path or a URL written out (/x, ./x, ?x, https://…) is left as it is
//   Old anchors: every h2 / h3 id of 0.1.0 (scripts/anchors-0.1.0.json) still resolves (in place or redirected)
//   Component / Effect pages: aliases, revision, updated set in the frontmatter; component pages: a 根拠 section (a 参考 line only when it names a source)
//   Inheritance: every page sets principles and from (frontmatter / routeMeta); from must name an existing page
//
// Exits 1 when a page throws. Run: npm run check:pages
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const server = await createServer({
  configFile: join(root, 'site/vite.config.ts'),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
});

const load = (p) => server.ssrLoadModule(join(root, p));
const failures = [];
let count = 0;
let linkCount = 0;
let skipCount = 0;

try {
  const React = await import('react');
  const { renderToString } = await import('react-dom/server');
  const { MemoryRouter, Route, Routes } = await import('react-router');
  const { sections, pages, redirects, anchorRedirects, sectionHome, routeMeta, principleLinks } = await load('site/src/nav.ts');
  const { Layout } = await load('site/src/Layout.tsx');
  const { Home } = await load('site/src/Home.tsx');
  const { mdxComponents, PageMetaContext } = await load('site/src/docs/index.tsx');
  const { DemosIndex } = await load('site/src/demos/DemosIndex.tsx');
  const { default: Kikyo } = await load('site/src/demos/Kikyo.tsx');
  const { default: WhaleSong } = await load('site/src/demos/WhaleSong.tsx');
  const { default: Kokeniwa } = await load('site/src/demos/Kokeniwa.tsx');
  const { default: Hidamari } = await load('site/src/demos/Hidamari.tsx');
  const { default: Asagiri } = await load('site/src/demos/Asagiri.tsx');
  const { default: Playground } = await load('site/src/playground/Playground.tsx');
  const { default: BubbleNet } = await load('site/src/playground/works/bubble-net/BubbleNet.tsx');
  const { default: Terminal } = await load('site/src/playground/works/terminal/Terminal.tsx');
  const { default: Friction } = await load('site/src/playground/works/friction/Friction.tsx');
  const h = React.createElement;

  // ---- links ----
  /** Routes of main.tsx that are not docs pages. Keep in sync: every literal `path: '…'` there must be here. */
  const STANDALONE = ['/', '/demos', '/playground', '/playground/bubble-net', '/playground/terminal', '/playground/friction', '/demos/kikyo', '/demos/whale-song', '/demos/whale-song/research', '/demos/whale-song/whales', '/demos/whale-song/tours', '/demos/whale-song/about', '/demos/kokeniwa', '/demos/hidamari', '/demos/asagiri'];
  /** Files served next to the site: written by the build, or copied as is from site/public (e.g. /llms.txt). */
  const STATIC = ['/licenses.txt', ...readdirSync(join(root, 'site/public')).map((f) => `/${f}`)];
  const mainSrc = readFileSync(join(root, 'site/src/main.tsx'), 'utf8');
  for (const [, p] of mainSrc.matchAll(/\bpath: '([^'*]+)'/g)) {
    if (!STANDALONE.includes(`/${p}`)) failures.push({ path: 'site/src/main.tsx', error: new Error(`route /${p} missing from STANDALONE in check-pages.mjs`) });
  }
  const pagePaths = new Set(pages.map((p) => p.path));
  const routes = new Set([...pagePaths, ...STANDALONE, ...STATIC]);
  /** ids on each rendered page (all elements, outside examples or not: any #id there scrolls). */
  const idsOf = new Map();
  /** [source, href] of every internal link. */
  const links = [];
  const decode = (t) => {
    try {
      return decodeURIComponent(t);
    } catch {
      return t;
    }
  };
  const unescape = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

  /** ids and internal hrefs of a rendered page. Links inside live examples (.doc-preview / .doc-dodont) are samples. */
  function collectLinks(path, html) {
    idsOf.set(path, new Set([...html.matchAll(/\bid="([^"]*)"/g)].map((m) => decode(unescape(m[1])))));
    let skip = 0;
    const stack = [];
    for (const m of html.matchAll(/<(\/?)([a-zA-Z0-9]+)([^>]*?)(\/?)>/g)) {
      const [, close, tag, attrs, selfClose] = m;
      if (/^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i.test(tag) || selfClose) continue;
      if (close) {
        if (stack.pop()) skip--;
        continue;
      }
      const example = /class="[^"]*\bdoc-(preview|dodont)\b/.test(attrs);
      stack.push(example);
      if (example) skip++;
      const href = tag.toLowerCase() === 'a' && attrs.match(/\bhref="(\/[^"]*)"/)?.[1];
      if (href && !skip && !href.startsWith('//')) links.push([path, unescape(href)]);
    }
  }

  /** ](/…) links of the .mdx sources, outside code fences and inline code. */
  const mdxFiles = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? mdxFiles(join(dir, e.name)) : e.name.endsWith('.mdx') ? [join(dir, e.name)] : []));
  for (const file of mdxFiles(join(root, 'site/src/pages'))) {
    let fence = false;
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      if (fence) continue;
      for (const m of line.replace(/`[^`]*`/g, '').matchAll(/\]\((\/[^)\s]*)\)/g)) links.push([relative(root, file), m[1]]);
    }
  }

  /** Where an internal href ends up: { path, hash } after redirects, or an error message. */
  const resolveLink = (href) => {
    const [, rawPath, , rawHash = ''] = href.match(/^([^?#]*)(\?[^#]*)?(?:#(.*))?$/);
    let path = rawPath.replace(/\/$/, '') || '/';
    let hash = decode(rawHash);
    const moved = hash && anchorRedirects[`${path}#${hash}`];
    if (moved) [path, hash = ''] = moved.split('#');
    for (let hops = 0; redirects[path] && hops < 5; hops++) path = redirects[path];
    if (!routes.has(path)) return { error: `no route ${path}` };
    if (hash && pagePaths.has(path) && !idsOf.get(path)?.has(hash)) return { error: `no #${hash} on ${path}` };
    return { path, hash };
  };

  /**
   * Headings of the 0.1.0 release (h2 / h3 ids of every .mdx page, scripts/anchors-0.1.0.json): links from outside
   * may point at them, so each must still exist or be redirected (nav.ts anchorRedirects / redirects).
   */
  const baseline = JSON.parse(readFileSync(join(root, 'scripts/anchors-0.1.0.json'), 'utf8'));
  for (const [path, ids] of Object.entries(baseline)) for (const id of ids) links.push(['anchors-0.1.0.json', `${path}#${id}`]);

  function checkLinks() {
    const nav = [
      ...sections.map((s) => ['nav: bar', sectionHome(s)]),
      ['nav: bar', '/demos'],
      ['nav: bar', '/playground'],
      ...pages.map((p) => ['nav: sidebar', p.path]),
      ...Object.keys(redirects).map((from) => ['nav: redirect', from]),
      ...Object.keys(anchorRedirects).map((from) => ['nav: anchor redirect', from]),
    ];
    for (const [from, to] of Object.entries(redirects)) {
      if (pagePaths.has(from)) failures.push({ path: from, error: new Error('redirect hides a page with the same path') });
    }
    const broken = new Map();
    for (const [source, href] of [...nav, ...links]) {
      const { error } = resolveLink(href);
      if (error) broken.set(`${source} → ${href}`, error);
    }
    for (const [where, error] of broken) failures.push({ path: where, error: new Error(error) });
    linkCount = new Set([...nav, ...links].map(([, href]) => href)).size;
  }

  /**
   * Inheritance (V1-05): every page sets principles (1 / 2) and from (upper-layer pages) — .mdx in its frontmatter,
   * other routes in routeMeta. Only the principles page itself may leave both empty. from must reach a page.
   * from = pages the code actually references (tokens, effect primitives, icons), 2–3 per page;
   * list pages (overview) and Theme pages may name up to 5.
   */
  function checkMeta(path, meta, where = 'frontmatter') {
    const problems = [];
    if (!meta || !Array.isArray(meta.principles)) problems.push(`${where}: principles not set`);
    if (!meta || !Array.isArray(meta.from)) problems.push(`${where}: from not set`);
    if (meta && Array.isArray(meta.principles) && Array.isArray(meta.from)) {
      for (const n of meta.principles) if (!principleLinks[n]) problems.push(`principles: no principle ${n}`);
      if (path !== '/principles/overview' && !meta.principles.length) problems.push('principles: empty');
      if (path !== '/principles/overview' && !meta.from.length) problems.push('from: empty');
      for (const to of meta.from) {
        if (to === path) problems.push(`from: points to itself`);
        else if (!pagePaths.has(to) && !STANDALONE.includes(to)) problems.push(`from: no page ${to}`);
        else links.push([`${path} (from)`, to]);
      }
    }
    // component pages: a「根拠」section. A「参考：」line is optional and must name a source (no「参考：なし」)
    if (/^\/(components|dashboard|ocean)\/(?!overview$)/.test(path)) {
      const page = pages.find((p) => p.path === path);
      const src = page ? readFileSync(join(root, 'site/src/pages', `${path.slice(1)}.mdx`), 'utf8') : '';
      const section = src.match(/^### 根拠\n([\s\S]*?)(?=^## )/m)?.[1];
      if (!section) problems.push('no「### 根拠」section');
      else if (/^参考：なし/m.test(section)) problems.push('「根拠」has「参考：なし」(drop the line)');
      // 由来：値 ← [出典「言葉」](/…#obs-…) → `token`. 1–2 items, each to an observation item (its id is checked with the links)
      const origin = section?.match(/^由来：(.*)$/m)?.[1];
      if (section && !origin) problems.push('「根拠」has no「由来：」line');
      else if (origin) {
        const items = origin.split('、');
        const form = /^[^←]+ ← \[[^\]「]+「[^」]+」\]\(\/[^)#]+#obs-[a-z-]+\) → `--nf-[a-z0-9-]+`$/;
        if (items.length > 2 || items.some((i) => !form.test(i))) problems.push('「由来：」is not「値 ← [出典「言葉」](/…#obs-…) → `--nf-…`」(1–2 items)');
      }
    }
    // component and Effect pages: 別名・改訂 (frontmatter aliases / revision / updated)
    if (/^\/(components|dashboard|ocean|effects)\/(?!overview$)/.test(path)) {
      if (!Array.isArray(meta?.aliases) || !meta.aliases.length) problems.push(`${where}: aliases not set`);
      if (typeof meta?.revision !== 'number') problems.push(`${where}: revision not set`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(meta?.updated ?? ''))) problems.push(`${where}: updated not set (YYYY-MM-DD)`);
    }
    if (problems.length) failures.push({ path, error: new Error(problems.join(', ')) });
  }

  /** A skip link target that is neither "#id" nor a path / URL written out: "main" opens another page. */
  const bareTarget = (href) => !/^(#|\/|\.\.?\/|\?|[a-z][a-z0-9+.-]*:)/i.test(href);

  /** Skip links (.site-skip, .nf-…__skip) of a rendered page. */
  function checkSkipLinks(path, html) {
    const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => unescape(m[1])));
    const problems = new Set();
    for (const [, attrs] of html.matchAll(/<a\b([^>]*)>/g)) {
      if (!/\bclass="[^"]*(\bsite-skip|__skip)\b/.test(attrs)) continue;
      const href = unescape(attrs.match(/\bhref="([^"]*)"/)?.[1] ?? '');
      skipCount++;
      if (bareTarget(href)) problems.add(`"${href}" has no "#" (opens another page)`);
      else if (href.startsWith('#') && !ids.has(decode(href.slice(1)))) problems.add(`no ${href} on the page`);
    }
    if (problems.size) failures.push({ path, error: new Error(`skip link: ${[...problems].join(', ')}`) });
  }

  /** skipTo="…" of the sources: code samples and stories are not rendered as links here. */
  const sourceFiles = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? sourceFiles(join(dir, e.name)) : /\.(tsx|mdx)$/.test(e.name) ? [join(dir, e.name)] : []));
  for (const file of ['src', 'site/src'].flatMap((d) => sourceFiles(join(root, d)))) {
    for (const [, , href] of readFileSync(file, 'utf8').matchAll(/\bskipTo(?:=\{?|:\s*)(["'])(.*?)\1/g)) {
      if (bareTarget(href)) failures.push({ path: relative(root, file), error: new Error(`skipTo "${href}" has no "#" (opens another page)`) });
    }
  }

  /** Render `element` at `path`, inside the docs Layout unless `bare`. */
  const render = (path, element, bare = false) => {
    count++;
    try {
      const routes = bare
        ? h(Route, { path: '*', element })
        : h(Route, { element: h(Layout) }, h(Route, { path: '*', element }));
      const html = renderToString(h(MemoryRouter, { initialEntries: [path] }, h(Routes, null, routes)));
      checkSkipLinks(path, html);
      return html;
    } catch (error) {
      failures.push({ path, error });
      return '';
    }
  };

  /** h2 / h3 of the page text: ids present and unique. Live examples (.doc-preview / .doc-dodont) are skipped. */
  const checkHeadings = (path, html) => {
    const problems = [];
    const ids = new Map();
    collectLinks(path, html);
    let skip = 0; // depth inside an example
    const stack = [];
    for (const m of html.matchAll(/<(\/?)([a-zA-Z0-9]+)([^>]*?)(\/?)>/g)) {
      const [, close, tag, attrs, selfClose] = m;
      const name = tag.toLowerCase();
      if (/^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/.test(name) || selfClose) {
        continue;
      }
      if (close) {
        const top = stack.pop();
        if (top?.example) skip--;
        continue;
      }
      const example = /class="[^"]*\bdoc-(preview|dodont)\b/.test(attrs);
      stack.push({ name, example });
      if (example) skip++;
      if (skip || (name !== 'h2' && name !== 'h3')) continue;
      const id = attrs.match(/\bid="([^"]*)"/)?.[1];
      if (!id) problems.push(`<${name}> without id`);
      else if (ids.has(id)) problems.push(`repeated id "${id}"`);
      else ids.set(id, true);
    }
    if (problems.length) failures.push({ path, error: new Error(`headings: ${problems.join(', ')}`) });
  };

  collectLinks('/', render('/', h(Home)));
  collectLinks('/demos', render('/demos', h(DemosIndex)));
  collectLinks('/playground', render('/playground', h(Playground)));
  collectLinks('/playground/bubble-net', render('/playground/bubble-net', h(BubbleNet)));
  collectLinks('/playground/terminal', render('/playground/terminal', h(Terminal)));
  collectLinks('/playground/friction', render('/playground/friction', h(Friction)));
  render('/playground?e0=inazuma&e0.frequency=0.8&e1=hotaru&bg=ocean&on=surface', h(Playground));
  // query values that name prototype keys must fall back to the defaults
  for (const q of ['bg=toString', 'on=constructor', 'bg=__proto__', 'on=hasOwnProperty', 'e0=constructor', 'e0=__proto__', 'e0=yuki&e0.color=toString&e0.motion=__proto__&e0.density=constructor']) {
    render(`/playground?${q}`, h(Playground));
  }
  render('/demos/kikyo', h(Kikyo), true);
  render('/demos/whale-song', h(WhaleSong), true);
  for (const page of ['research', 'whales', 'tours', 'about']) render(`/demos/whale-song/${page}`, h(WhaleSong), true);
  render('/demos/kokeniwa', h(Kokeniwa), true);
  render('/demos/hidamari', h(Hidamari), true);
  render('/demos/asagiri', h(Asagiri), true);
  for (const page of pages) {
    const path = page.path;
    try {
      const { default: Content, frontmatter } = await page.load();
      checkMeta(path, frontmatter);
      checkHeadings(path, render(path, h(PageMetaContext.Provider, { value: frontmatter }, h(Content, { components: mdxComponents }))));
    } catch (error) {
      count++;
      failures.push({ path, error });
    }
  }
  for (const path of STANDALONE.filter((p) => p !== '/')) checkMeta(path, routeMeta[path], 'routeMeta in site/src/nav.ts');
  checkLinks();
} finally {
  await server.close();
}

for (const { path, error } of failures) {
  console.error(`FAIL ${path}\n  ${error?.stack?.split('\n').slice(0, 3).join('\n  ') ?? error}`);
}
if (failures.length) {
  console.error(`\ncheck:pages: ${failures.length} of ${count} page(s) failed`);
  process.exit(1);
}
console.log(`check:pages: ${count} pages rendered without errors, ${linkCount} internal links resolve, ${skipCount} skip links reach their target`);
