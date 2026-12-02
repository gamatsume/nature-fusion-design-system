// PreToolUse (Bash): blocks killing processes by name pattern (pkill / killall / pgrep … | kill).
// A pattern once matched the Claude app itself. Kill only the PIDs you recorded when you started them.
let raw = '';
process.stdin.on('data', (d) => { raw += d; });
process.stdin.on('end', () => {
  let cmd = '';
  try { cmd = JSON.parse(raw).tool_input?.command ?? ''; } catch { process.exit(0); }
  if (/\b(pkill|killall)\b/.test(cmd) || /\bpgrep\b[^\n]*\|\s*(xargs\s+)?kill\b/.test(cmd) || /kill\s+[^\n]*\$\(\s*pgrep\b/.test(cmd)) {
    process.stderr.write('Blocked: do not kill processes by name pattern (pkill / killall / pgrep | kill). Kill only the PID you recorded when you started the process.\n');
    process.exit(2);
  }
  process.exit(0);
});
