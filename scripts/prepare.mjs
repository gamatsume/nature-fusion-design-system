// npm "prepare": git hooks in a working copy; builds dist when it is missing
// (installed as a git dependency, e.g. "github:owner/repo#commit").
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit' });
try {
  if (existsSync(join(root, '.githooks'))) run('git config core.hooksPath .githooks');
} catch {
  /* not a git working copy */
}
if (!existsSync(join(root, 'dist/index.js'))) run('npm run build');
