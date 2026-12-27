// Runs every pre-completion check in order and prints one line per check (the tail of the log on failure).
//   Full logs: $CHECK_LOG_DIR (default: the OS temp dir)/nf-check-<name>.log
//   Skip slow ones: SKIP=build-storybook,check:tap-targets npm run check:all
// Exits 1 when any check fails. Run: npm run check:all
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const CHECKS = [
  'tokens', 'check:ai-docs', 'check:private', 'check:contrast', 'check:effects', 'check:icons', 'typecheck', 'lint:docs',
  'check:deprecated-names', 'check:demo-motion', 'check:hover-gating', 'site:build', 'check:pages', 'check:devtools-excluded',
  'check:theme-nesting', 'check:tap-targets', 'check:a11y', 'check:scroll-regions', 'check:footer-stage', 'check:shinkai-resume', 'check:webgl-color', 'check:motion-bfcache', 'check:webgl-still', 'check:webgl-lost', 'check:focus-scroll', 'check:calendar-day-id', 'check:header-anchor', 'check:select-list', 'check:form-errors', 'check:site-menu', 'check:demo-focus', 'check:ime-search', 'check:forced-colors', 'check:overflow', 'check:align', 'check:perf', 'build', 'build-storybook',
];
const skip = new Set((process.env.SKIP ?? '').split(',').filter(Boolean));
const dir = process.env.CHECK_LOG_DIR || tmpdir();
let failed = 0;
for (const name of CHECKS) {
  if (skip.has(name)) { console.log(`- ${name}: skipped`); continue; }
  const t = Date.now();
  const r = spawnSync('npm', ['run', '-s', name], { encoding: 'utf8', maxBuffer: 1 << 28 });
  const log = `${r.stdout ?? ''}${r.stderr ?? ''}`;
  const file = join(dir, `nf-check-${name.replace(':', '-')}.log`);
  writeFileSync(file, log);
  const sec = ((Date.now() - t) / 1000).toFixed(0);
  if (r.status === 0) console.log(`✓ ${name} (${sec}s)`);
  else {
    failed++;
    console.log(`✗ ${name} (${sec}s) — ${file}`);
    console.log(log.trim().split('\n').slice(-12).map((l) => `    ${l}`).join('\n'));
  }
}
const audit = spawnSync('npm', ['audit', '--omit=dev'], { encoding: 'utf8' });
console.log(`${audit.status === 0 ? '✓' : '✗'} npm audit: ${(audit.stdout ?? '').trim().split('\n').at(-1)}`);
if (audit.status !== 0) failed++;
console.log(failed ? `check:all — ${failed} failed` : 'check:all — all passed');
process.exit(failed ? 1 : 0);
