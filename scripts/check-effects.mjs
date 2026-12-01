// Checks the text contrast over every named effect (default values, at its strongest) on every playground backdrop.
//
//   Effects:    effectCatalog (src/effects/registry.tsx)
//   Backdrops:  base light / base dark / ocean dark × surface / surface-container / surface-container-low
//   Text:       heading (surface on-fill), body (on-surface-variant), in the text column (effect at 15%) ≥ 4.5:1
//   Values:     defaults and every preset
//   Themes:     each theme's default effect (defineTheme effect / effectProps) in the modes it is drawn in (effectModes)
//
// Exits 1 when any check fails. Run: npm run check:effects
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

const MIN = 4.5;
const BACKDROPS = [['base', 'light'], ['base', 'dark'], ['ocean', 'dark']];
const SURFACES = ['--nf-color-surface-fill', '--nf-color-surface-container-fill', '--nf-color-surface-container-low-fill'];
const TEXTS = { heading: '--nf-color-surface-on-fill', body: '--nf-color-on-surface-variant' };
const failures = [];
let count = 0;

try {
  const { effectCatalog } = await server.ssrLoadModule(join(root, 'src/effects/index.ts'));
  const c = await server.ssrLoadModule(join(root, 'site/src/docs/effectContrast.ts'));
  for (const def of effectCatalog) {
    const sets = [['default', {}], ...def.presets.map((p) => [`preset ${p.id}`, p.values])];
    for (const [label, values] of sets) {
      for (const [theme, mode] of BACKDROPS) {
        const layers = c.layersOf(def, values, mode);
        for (const surface of SURFACES) {
          for (const [text, v] of Object.entries(TEXTS)) {
            count++;
            const r = c.effectTextContrast(layers, v, surface, theme, mode);
            if (r.column < MIN) {
              const line = `${def.name} ${label}: ${theme} ${mode} ${surface.replace('--nf-color-', '')} ${text} ${c.fmt(r.column)}`;
              failures.push(line);
            }
          }
        }
      }
    }
  }
  // the default effect of each theme, with its values, on its own theme × modes
  const { themeDefinitions } = await server.ssrLoadModule(join(root, 'src/themes/registry.ts'));
  for (const t of Object.values(themeDefinitions)) {
    if (!t.effect) continue;
    const def = effectCatalog.find((d) => d.name === t.effect);
    for (const mode of t.effectModes) {
      const layers = c.layersOf(def, t.effectProps ?? {}, mode);
      for (const surface of SURFACES) {
        for (const [text, v] of Object.entries(TEXTS)) {
          count++;
          const r = c.effectTextContrast(layers, v, surface, t.name, mode);
          if (r.column < MIN) failures.push(`${t.name} default ${def.name}: ${mode} ${surface.replace('--nf-color-', '')} ${text} ${c.fmt(r.column)}`);
        }
      }
    }
  }
} finally {
  await server.close();
}

for (const f of failures) console.error(`FAIL ${f}`);
if (failures.length) {
  console.error(`\ncheck:effects: ${failures.length} of ${count} check(s) failed (< ${MIN}:1)`);
  process.exit(1);
}
console.log(`check:effects: ${count} checks passed (≥ ${MIN}:1)`);
