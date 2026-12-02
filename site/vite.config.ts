import { defineConfig, type Plugin } from 'vite';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join as pathJoin } from 'node:path';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkHeadingIds from './remarkHeadingIds';
import mdxFrontmatter from './mdxFrontmatter';
import searchIndex from './src/search/indexPlugin.mjs';
import { fileURLToPath } from 'node:url';
import { buildModeScript } from '../src/themes/modeScriptCore.ts';
import { buildMotionScript } from '../src/components/MotionPreference/motionScriptCore.ts';
import { themeModes } from '../src/tokens/tokens.ts';

/**
 * site-dist/licenses.txt: license texts of the third-party packages that are in the bundle
 * (modules from node_modules in the output chunks; dev-only code never reaches them),
 * plus vite itself for the helper code it adds to the output (__vitePreload).
 */
const thirdPartyLicenses = (): Plugin => ({
  name: 'nf-third-party-licenses',
  apply: 'build',
  generateBundle(_, bundle) {
    const dirs = new Set<string>();
    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== 'chunk') continue;
      for (const id of chunk.moduleIds) {
        // forward slashes on every OS (Windows ids use backslashes)
        const path = id.replace(/^\0/, '').split('?')[0].replace(/\\/g, '/');
        const at = path.lastIndexOf('/node_modules/');
        if (at < 0) continue;
        const rest = path.slice(at + 14).split('/');
        dirs.add(path.slice(0, at + 14) + (rest[0].startsWith('@') ? `${rest[0]}/${rest[1]}` : rest[0]));
      }
    }
    // vite: helper code in the output (__vitePreload)
    dirs.add(fileURLToPath(new URL('../node_modules/vite', import.meta.url)));
    const entries = [...dirs]
      .filter((d) => existsSync(pathJoin(d, 'package.json')))
      .map((d) => {
        const pkg = JSON.parse(readFileSync(pathJoin(d, 'package.json'), 'utf8'));
        const file = readdirSync(d).find((f) => /^(licen[cs]e|copying)(\.|$)/i.test(f));
        const text = file ? readFileSync(pathJoin(d, file), 'utf8').trim() : '(no license file in the package)';
        return { id: `${pkg.name}@${pkg.version}`, license: typeof pkg.license === 'string' ? pkg.license : JSON.stringify(pkg.license), text };
      })
      .filter((e, i, all) => all.findIndex((x) => x.id === e.id) === i)
      .sort((a, b) => a.id.localeCompare(b.id));
    const line = '='.repeat(72);
    const body = entries.map((e) => `${line}\n${e.id} - ${e.license}\n${line}\n\n${e.text}\n`).join('\n');
    this.emitFile({
      type: 'asset',
      fileName: 'licenses.txt',
      source: `Third-party software bundled in the Nature Fusion Design System site (${entries.length} packages).\n\n${body}`,
    });
  },
});

// Docs site. Imports the design system straight from ../src so the site always
// shows the current code (dogfooding).
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: process.env.SITE_BASE ?? '/',
  plugins: [
    mdxFrontmatter(),
    { enforce: 'pre', ...mdx({ remarkPlugins: [remarkGfm, remarkHeadingIds] }) },
    thirdPartyLicenses(),
    searchIndex(),
    react({ include: /\.(mdx|tsx?)$/ }),
    // Saved theme / mode / motion pause before first paint (see src/Appearance.tsx). Fixed-mode themes come from themeModes.
    {
      name: 'nf-mode-script',
      transformIndexHtml: (html) =>
        html.replace('<!-- nf-mode-script', `<script>${buildModeScript(themeModes, { themeStorageKey: 'nf-theme', resolveSystem: false })};${buildMotionScript()}</script>\n    <!-- nf-mode-script`),
    },
  ],
  resolve: {
    alias: { '@nf': fileURLToPath(new URL('../src', import.meta.url)) },
  },
  build: { outDir: '../site-dist', emptyOutDir: true },
  server: { port: 5180 },
  // Pre-bundle every Base UI entry point so first visits don't trigger a reload.
  optimizeDeps: {
    include: ['accordion', 'button', 'checkbox', 'dialog', 'field', 'input', 'merge-props', 'form', 'navigation-menu', 'popover', 'radio', 'radio-group', 'select', 'tabs', 'toggle', 'toggle-group', 'use-render', 'tooltip', 'switch', 'drawer', 'alert-dialog', 'toast'].map(
      (p) => `@base-ui/react/${p}`,
    ),
  },
});
