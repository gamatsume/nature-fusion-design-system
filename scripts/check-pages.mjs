// Renders every docs route to a string and fails on any runtime error (e.g. an MDX expression
// like {min} in prose, or a component touching `window` during render).
//
//   Pages: every page in site/src/nav.ts, /, /demos, /playground, /demos/kikyo, /demos/whale-song, /demos/kokeniwa
//   How:   Vite ssrLoadModule (the site's own config: MDX, aliases) + react-dom/server renderToString
//   Docs pages: every h2 / h3 of the page text (outside live examples) has an id, no id repeats
//
// Exits 1 when a page throws. Run: npm run check:pages
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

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

try {
  const React = await import('react');
  const { renderToString } = await import('react-dom/server');
  const { MemoryRouter, Route, Routes } = await import('react-router');
  const { sections } = await load('site/src/nav.ts');
  const { Layout } = await load('site/src/Layout.tsx');
  const { Home } = await load('site/src/Home.tsx');
  const { mdxComponents } = await load('site/src/docs/index.tsx');
  const { DemosIndex } = await load('site/src/demos/DemosIndex.tsx');
  const { default: Kikyo } = await load('site/src/demos/Kikyo.tsx');
  const { default: WhaleSong } = await load('site/src/demos/WhaleSong.tsx');
  const { default: Kokeniwa } = await load('site/src/demos/Kokeniwa.tsx');
  const { default: Playground } = await load('site/src/playground/Playground.tsx');
  const h = React.createElement;

  /** Render `element` at `path`, inside the docs Layout unless `bare`. */
  const render = (path, element, bare = false) => {
    count++;
    try {
      const routes = bare
        ? h(Route, { path: '*', element })
        : h(Route, { element: h(Layout) }, h(Route, { path: '*', element }));
      return renderToString(h(MemoryRouter, { initialEntries: [path] }, h(Routes, null, routes)));
    } catch (error) {
      failures.push({ path, error });
      return '';
    }
  };

  /** h2 / h3 of the page text: ids present and unique. Live examples (.doc-preview / .doc-dodont) are skipped. */
  const checkHeadings = (path, html) => {
    const problems = [];
    const ids = new Map();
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

  render('/', h(Home));
  render('/demos', h(DemosIndex));
  render('/playground', h(Playground));
  render('/playground?e0=inazuma&e0.frequency=0.8&e1=hotaru&bg=ocean&on=surface', h(Playground));
  // query values that name prototype keys must fall back to the defaults
  for (const q of ['bg=toString', 'on=constructor', 'bg=__proto__', 'on=hasOwnProperty', 'e0=constructor', 'e0=__proto__', 'e0=yuki&e0.color=toString&e0.motion=__proto__&e0.density=constructor']) {
    render(`/playground?${q}`, h(Playground));
  }
  render('/demos/kikyo', h(Kikyo), true);
  render('/demos/whale-song', h(WhaleSong), true);
  render('/demos/kokeniwa', h(Kokeniwa), true);
  for (const section of sections) {
    for (const page of section.pages) {
      const path = `/${section.id}/${page.slug}`;
      try {
        const { default: Content } = await page.load();
        checkHeadings(path, render(path, h(Content, { components: mdxComponents })));
      } catch (error) {
        count++;
        failures.push({ path, error });
      }
    }
  }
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
console.log(`check:pages: ${count} pages rendered without errors`);
