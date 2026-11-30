import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import { fileURLToPath } from 'node:url';
import { buildModeScript } from '../src/themes/modeScriptCore.ts';
import { themeModes } from '../src/tokens/tokens.ts';

// Docs site. Imports the design system straight from ../src so the site always
// shows the current code (dogfooding).
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: process.env.SITE_BASE ?? '/',
  plugins: [
    { enforce: 'pre', ...mdx({ remarkPlugins: [remarkGfm] }) },
    react({ include: /\.(mdx|tsx?)$/ }),
    // Saved theme / mode before first paint (see src/Appearance.tsx). Fixed-mode themes come from themeModes.
    {
      name: 'nf-mode-script',
      transformIndexHtml: (html) =>
        html.replace('<!-- nf-mode-script', `<script>${buildModeScript(themeModes, { themeStorageKey: 'nf-theme', resolveSystem: false })}</script>\n    <!-- nf-mode-script`),
    },
  ],
  resolve: {
    alias: { '@nf': fileURLToPath(new URL('../src', import.meta.url)) },
  },
  build: { outDir: '../site-dist', emptyOutDir: true },
  server: { port: 5180 },
  // Pre-bundle every Base UI entry point so first visits don't trigger a reload.
  optimizeDeps: {
    include: ['accordion', 'button', 'checkbox', 'dialog', 'field', 'input', 'merge-props', 'form', 'navigation-menu', 'popover', 'radio', 'radio-group', 'select', 'tabs', 'use-render'].map(
      (p) => `@base-ui/react/${p}`,
    ),
  },
});
