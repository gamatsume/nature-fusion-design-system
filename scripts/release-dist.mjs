// Builds the package and commits it to the "dist" branch (distribution only: no scripts, no devDependencies).
//
//   npm run release:dist   → dist branch commit "release: build of <main commit>" (not pushed)
//
// Stops when the working tree has uncommitted changes: every dist commit maps to one main commit.
// The branch is assembled in a temporary git worktree; the main working tree is not touched.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BRANCH = 'dist';
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const run = (cmd, args, cwd = root) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });

if (git(['status', '--porcelain'])) {
  console.error('release:dist — uncommitted changes in the working tree. Commit them first (each dist commit = one main commit).');
  process.exit(1);
}
const source = git(['rev-parse', 'HEAD']);
const short = git(['rev-parse', '--short', 'HEAD']);

run('npm', ['run', 'build']);
if (git(['status', '--porcelain'])) {
  console.error('release:dist — the build changed tracked files. Run npm run build, commit, and try again.');
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const KEEP = ['name', 'version', 'description', 'license', 'type', 'main', 'module', 'types', 'exports', 'bin', 'files', 'sideEffects', 'peerDependencies', 'dependencies'];
const distPkg = Object.fromEntries(KEEP.filter((k) => k in pkg).map((k) => [k, pkg[k]]));
const contents = [...(pkg.files ?? []), 'LICENSE', 'README.md'];

const work = mkdtempSync(join(tmpdir(), 'nf-release-'));
const hasBranch = (() => {
  try {
    git(['rev-parse', '--verify', '--quiet', `refs/heads/${BRANCH}`]);
    return true;
  } catch {
    return false;
  }
})();
try {
  git(hasBranch ? ['worktree', 'add', work, BRANCH] : ['worktree', 'add', '--orphan', '-b', BRANCH, work]);
  // replace everything (except .git) with the new build
  for (const f of readdirSync(work)) if (f !== '.git') rmSync(join(work, f), { recursive: true, force: true });
  for (const f of contents) {
    if (!existsSync(join(root, f))) throw new Error(`missing ${f}`);
    cpSync(join(root, f), join(work, f), { recursive: true });
  }
  writeFileSync(join(work, 'package.json'), `${JSON.stringify(distPkg, null, 2)}\n`);
  git(['add', '-A'], work);
  if (!git(['status', '--porcelain'], work)) {
    console.log(`release:dist — no change from the current ${BRANCH} (${git(['rev-parse', '--short', 'HEAD'], work)}).`);
  } else {
    // the repo's pre-commit hook (check:private) lives in main's scripts: run it here on the staged build
    run('node', [join(root, 'scripts/check-private.mjs')], work);
    git(['commit', '--no-verify', '-q', '-m', `release: build of ${short}\n\nSource: ${source}`], work);
    console.log(`release:dist — ${BRANCH} ${git(['rev-parse', 'HEAD'], work)} (build of ${short}). Not pushed: git push origin ${BRANCH}`);
  }
} finally {
  try {
    git(['worktree', 'remove', '--force', work]);
  } catch {
    rmSync(work, { recursive: true, force: true });
    git(['worktree', 'prune']);
  }
}
