import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

/**
 * Bundling drops per-file "use client" directives. The client entries (index, effects) start with
 * "use client" (React Server Components, e.g. the Next.js App Router); chunks they import follow them.
 * The server entry and shared chunks stay plain, so Server Components can call modeScript() etc.
 */
const CLIENT_ENTRIES = new Set(['index', 'effects']);
const useClient = (): Plugin => ({
  name: 'nf-use-client',
  renderChunk: (code, chunk) =>
    chunk.isEntry && CLIENT_ENTRIES.has(chunk.name) && !code.startsWith('"use client"') ? { code: `"use client";\n${code}`, map: null } : null,
});

export default defineConfig({
  plugins: [
    react(),
    dts({ tsconfigPath: './tsconfig.build.json', rollupTypes: true }),
    useClient(),
  ],
  build: {
    lib: {
      entry: { index: 'src/index.ts', effects: 'src/effects/index.ts', server: 'src/server.ts' },
      formats: ['es'],
      fileName: (_format, name) => `${name}.js`,
      cssFileName: 'index',
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/],
      // per-file "use client" is re-added to every chunk above
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
        warn(warning);
      },
    },
  },
});
