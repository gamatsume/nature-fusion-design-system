// Runs axe-core on every site page in every Theme and mode (P-B).
//
//   Pages:      the pages of site/src/nav.ts + the standalone routes of check-pages.mjs, served from site-dist
//               (npm run site:build first, or SITE_DIST=<dir>) by the server of scripts/site-browser.mjs.
//   Conditions: every Theme × its modes (themeModes in src/tokens/tokens.ts: base / moss light + dark, ocean dark) at
//               width 1280, prefers-reduced-motion: reduce. A demo applies its own Theme (DemoShell): it is checked in
//               the Theme and mode it shows, once each.
//   Measure:    axe-core (node_modules/axe-core, injected into the page) with its default rules, after the fonts are
//               ready and every finite animation has finished (3s at most).
//   Verdict:    a violation of impact serious or critical fails; minor / moderate are counted, not failed.
//               The exceptions are scripts/a11y-exceptions.json: page ('*' = every page), rule (axe rule id),
//               selector (matched with element.matches) and reason (24 chars or more). An unused exception fails.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run check:a11y (after npm run site:build). While fixing: PAGES=/a,/b THEMES=moss limit the run.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { only, pool, root, sitePaths, startSite, themeModes } from './site-browser.mjs';

const WIDTH = 1280;
const TABS = Number(process.env.TABS || 4);
const MIN_REASON = 24;
const FAIL_IMPACT = ['serious', 'critical'];
const { exceptions } = JSON.parse(readFileSync(join(root, 'scripts/a11y-exceptions.json'), 'utf8'));
for (const e of exceptions) {
  if (!e.page || !e.rule || !e.selector || typeof e.reason !== 'string' || [...e.reason.trim()].length < MIN_REASON) {
    console.error(`check:a11y: bad exception ${JSON.stringify(e)} (page, rule, selector, reason of ${MIN_REASON}+ chars)`);
    process.exit(1);
  }
}
const axeSource = readFileSync(join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');

const paths = only(sitePaths(), 'PAGES');
const themes = only(Object.keys(themeModes), 'THEMES');
const runs = paths.flatMap((path) => themes.flatMap((theme) => themeModes[theme].map((mode) => ({ path, theme, mode }))));

// in the page: run axe, keep serious / critical, drop the ones on the exception list (returns the exceptions used)
const axeScript = (pageExceptions) => `(async () => {
  await Promise.race([Promise.all(document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().endTime !== Infinity).map((a) => a.finished.catch(() => null))), new Promise((r) => setTimeout(r, 3000))]);
  const EXC = ${JSON.stringify(pageExceptions)};
  const r = await axe.run(document, { resultTypes: ['violations'] });
  const out = [], used = new Set();
  let other = 0;
  for (const v of r.violations) {
    for (const n of v.nodes) {
      const impact = n.impact ?? v.impact;
      if (!${JSON.stringify(FAIL_IMPACT)}.includes(impact)) { other++; continue; }
      let el = null;
      try { el = typeof n.target[0] === 'string' ? document.querySelector(n.target[0]) : null; } catch {}
      const ex = EXC.findIndex((e) => e.rule === v.id && el && (() => { try { return el.matches(e.selector); } catch { return false; } })());
      if (ex >= 0) { used.add(EXC[ex].i); continue; }
      out.push({ rule: v.id, impact, target: n.target.join(' '), summary: (n.failureSummary ?? '').split('\\n').slice(1, 2).join('').trim().slice(0, 160) });
    }
  }
  return { out, other, used: [...used] };
})()`;

const site = await startSite('check:a11y');
const failures = [];
const used = new Set();
const seen = new Set();
let checked = 0;
let other = 0;
const started = Date.now();
try {
  await pool(site, runs, TABS, { width: WIDTH, height: 900 }, async ({ path, theme, mode }, page) => {
    const shown = await page.load(path, theme, mode);
    if (!shown.ok) {
      failures.push({ path, theme, mode, rule: `(${shown.reason})`, target: '', impact: '', summary: '' });
      return;
    }
    const key = `${path}|${shown.theme}|${shown.mode}`;
    if (seen.has(key)) return;
    seen.add(key);
    await page.eval(`window.axe ? true : (() => { ${axeSource}; return true; })()`);
    const pageExceptions = exceptions.map((e, i) => ({ ...e, i })).filter((e) => e.page === '*' || e.page === path);
    const r = await page.eval(axeScript(pageExceptions));
    checked++;
    other += r.other;
    for (const i of r.used) used.add(i);
    for (const f of r.out) failures.push({ path, theme: shown.theme, mode: shown.mode, ...f });
  });
} finally {
  await site.close();
}

failures.sort((a, b) => a.rule.localeCompare(b.rule) || a.path.localeCompare(b.path) || a.theme.localeCompare(b.theme));
for (const f of failures) console.error(`FAIL ${f.path}  ${f.theme}/${f.mode}  ${f.rule} (${f.impact})  ${f.target}${f.summary ? `  — ${f.summary}` : ''}`);
const unused = exceptions.filter((_, i) => !used.has(i));
// an exception is unused only on a full run (PAGES / THEMES leave pages out)
const full = !process.env.PAGES && !process.env.THEMES;
if (full) for (const e of unused) console.error(`FAIL unused exception ${e.page}  ${e.rule}  ${e.selector}`);
const secs = ((Date.now() - started) / 1000).toFixed(1);
const rules = [...new Set(failures.map((f) => f.rule))];
if (failures.length || (full && unused.length)) {
  console.error(`\ncheck:a11y: ${failures.length} serious/critical node(s) (${rules.join(', ')}), ${full ? unused.length : 0} unused exception(s), in ${checked} page states (${paths.length} pages; ${secs}s)`);
  process.exit(1);
}
console.log(`check:a11y: ${checked} page states passed, 0 serious/critical (${paths.length} pages × ${themes.map((t) => `${t} ${themeModes[t].join('+')}`).join(' / ')} at ${WIDTH}px; axe-core ${JSON.parse(readFileSync(join(root, 'node_modules/axe-core/package.json'), 'utf8')).version}; ${other} minor/moderate not failed; ${exceptions.length} exceptions; ${secs}s)`);
