// Blocks personal info and secrets from being committed.
// Scans tracked + staged files. Run: npm run check:private
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const SELF = 'scripts/check-private.mjs';
const SKIP = /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|otf|pdf|zip)$/i;

const RULES = [
  [/(?:\/Users\/|\/home\/)(?!<)[A-Za-z0-9._-]+\//, 'ローカルの絶対パス'],
  [/[A-Za-z]:\\Users\\[A-Za-z0-9._-]+/, 'ローカルの絶対パス（Windows）'],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, 'メールアドレス'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, '秘密鍵'],
  [/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{30,}/, 'GitHub トークン'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'AWS アクセスキー'],
  [/\bsk-(?:ant-)?[A-Za-z0-9_-]{20,}/, 'API キー'],
  [/\bxox[abposr]-[A-Za-z0-9-]{10,}/, 'Slack トークン'],
];
// Emails allowed in files (attribution / placeholders)
const EMAIL_OK = /@(users\.noreply\.github\.com|anthropic\.com|example\.(com|org|net))\b|^noreply@/;

const sh = (c) => execSync(c, { encoding: 'utf8' }).split('\n').filter(Boolean);
const files = [...new Set([...sh('git ls-files'), ...sh('git diff --cached --name-only --diff-filter=ACMR')])]
  .filter((f) => f !== SELF && !SKIP.test(f) && existsSync(f));

let hits = 0;
for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const [re, label] of RULES) {
      const m = line.match(re);
      if (!m) continue;
      if (label === 'メールアドレス' && (EMAIL_OK.test(m[0]) || /^[\w.-]+@\d/.test(m[0]) || f === 'package-lock.json')) continue;
      hits++;
      console.log(`✖ ${f}:${i + 1}  ${label}\n    ${line.trim().slice(0, 120)}`);
    }
  });
}

// Commit author email must be GitHub noreply
try {
  const email = execSync('git config user.email', { encoding: 'utf8' }).trim();
  if (email && !/@users\.noreply\.github\.com$/.test(email)) {
    hits++;
    console.log('✖ git config user.email  GitHub の noreply アドレス以外');
  }
} catch {}

console.log(`\ncheck:private — ${hits} issue(s) in ${files.length} files`);
process.exit(hits ? 1 : 0);
