// A gate for the Stop hook of Claude Code (P-B): the fast checks must pass before a turn ends.
//
//   Checks:   check:private, lint:docs, typecheck, check:hover-gating (npm run -s <name>, at once).
//   Input:    the hook's JSON on stdin (session_id; cwd). Without it (run by hand) the checks run and the exit code
//             tells the result.
//   Verdict:  a failing check that is not waived blocks the stop: {"decision":"block","reason":…} on stdout with the tail of
//             its log. At most 3 blocks per session (counted in os.tmpdir()/nf-stop-gate-<session>.json); the 4th time
//             the stop goes through with the failures on stderr. A pass removes the count of the session.
//   Waivers:  .claude/stop-gate-waivers.json = { "waivers": [{ "check": "<name>", "reason": "<12 chars or more>" }] }.
//             A waived check still runs; its failure does not block. A waiver with a shorter reason does not count.
//
// Registered as the Stop hook in .claude/settings.json (owner, 2026-12-10). To try it: echo '{}' | node scripts/stop-gate.mjs
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECKS = ['check:private', 'lint:docs', 'typecheck', 'check:hover-gating'];
const MAX_BLOCKS = 3;
const MIN_REASON = 12;

let input = {};
if (!process.stdin.isTTY) {
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  try { input = raw.trim() ? JSON.parse(raw) : {}; } catch { input = {}; }
}
const hook = typeof input.session_id === 'string';

const waivers = new Map();
const badWaivers = [];
const waiverFile = join(root, '.claude/stop-gate-waivers.json');
if (existsSync(waiverFile)) {
  try {
    for (const w of JSON.parse(readFileSync(waiverFile, 'utf8')).waivers ?? []) {
      if (CHECKS.includes(w.check) && typeof w.reason === 'string' && [...w.reason.trim()].length >= MIN_REASON) waivers.set(w.check, w.reason.trim());
      else badWaivers.push(JSON.stringify(w));
    }
  } catch (e) {
    badWaivers.push(`(unreadable: ${e.message})`);
  }
}

const run = (name) =>
  new Promise((resolve) => {
    const p = spawn('npm', ['run', '-s', name], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    let log = '';
    p.stdout.on('data', (d) => (log += d));
    p.stderr.on('data', (d) => (log += d));
    p.on('close', (code) => resolve({ name, ok: code === 0, log }));
  });
const results = await Promise.all(CHECKS.map(run));
const failed = results.filter((r) => !r.ok);
const blocking = failed.filter((r) => !waivers.has(r.name));

const tail = (log) => log.trim().split('\n').slice(-8).map((l) => `    ${l}`).join('\n');
const lines = [
  ...failed.map((r) => `✗ ${r.name}${waivers.has(r.name) ? ` (waived: ${waivers.get(r.name)})` : ''}\n${tail(r.log)}`),
  ...badWaivers.map((w) => `ignored waiver (check name, reason of ${MIN_REASON}+ chars): ${w}`),
];

// the block count of this session (the hook only)
const counter = hook ? join(tmpdir(), `nf-stop-gate-${input.session_id.replace(/[^\w-]/g, '')}.json`) : null;

if (!blocking.length) {
  // passed: the session starts again from 0 blocks
  if (counter) rmSync(counter, { force: true });
  if (lines.length) console.error(lines.join('\n'));
  if (!hook) console.log(`stop-gate: passed (${CHECKS.join(', ')}${waivers.size ? `; waived ${[...waivers.keys()].join(', ')}` : ''})`);
  process.exit(0);
}

if (!hook) {
  console.error(lines.join('\n'));
  console.error(`\nstop-gate: ${blocking.length} check(s) fail: ${blocking.map((r) => r.name).join(', ')}`);
  process.exit(1);
}

// the hook: count the blocks of this session
let blocks = 0;
try { blocks = JSON.parse(readFileSync(counter, 'utf8')).blocks ?? 0; } catch {}
if (blocks >= MAX_BLOCKS) {
  console.error(`stop-gate: still failing after ${MAX_BLOCKS} blocks, the stop goes through\n${lines.join('\n')}`);
  process.exit(0);
}
writeFileSync(counter, JSON.stringify({ blocks: blocks + 1 }));
const reason = [
  `stop-gate (${blocks + 1}/${MAX_BLOCKS}): fix these before stopping, or add a waiver with a reason (${MIN_REASON}+ chars) to .claude/stop-gate-waivers.json.`,
  ...lines,
].join('\n');
console.log(JSON.stringify({ decision: 'block', reason }));
process.exit(0);
