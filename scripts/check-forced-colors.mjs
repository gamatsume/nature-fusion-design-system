// Forced colors (Windows high contrast, emulated): states drawn only with a fill or a faded colour must stay visible.
//   - Checkbox, checked: its fill is not the page's Canvas, and the mark is not the fill's colour (the box keeps an edge)
//   - Button / ToggleButton, aria-pressed="true": its fill (the button's, or a toggle's ::after) is not Canvas,
//     and the label is not the fill's colour
//   - Pager, an end (aria-disabled step): its colour is not the usable step's
// Pages: CHECKS below, in every Theme and mode (THEMES=moss limits a run). Run after npm run site:build.
import { startSite, themeModes, only } from './site-browser.mjs';

const CHECKS = [
  { path: '/components/checkbox', want: ['checkbox'] },
  { path: '/components/toggle-button', want: ['pressed'] },
  { path: '/dashboard/pager', want: ['pager'] },
];

const measure = `(() => {
  const cs = (el, p) => getComputedStyle(el, p);
  const clear = (c) => c === 'transparent' || /rgba\\(.*,\\s*0\\)$/.test(c);
  const canvas = cs(document.body).backgroundColor;
  const name = (el) => (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 24);
  const out = { canvas, checkbox: [], pressed: [], pager: [] };
  for (const box of document.querySelectorAll('.nf-checkbox__box:is([data-checked], [data-indeterminate])')) {
    const fill = cs(box, '::after').backgroundColor, mark = box.querySelector('.nf-checkbox__indicator');
    out.checkbox.push({ name: name(box.closest('label') ?? box), fill, mark: mark ? cs(mark).color : null });
  }
  for (const b of document.querySelectorAll('.nf-button[aria-pressed="true"]')) {
    const own = cs(b).backgroundColor, after = cs(b, '::after').backgroundColor;
    const fill = clear(own) && b.classList.contains('nf-toggle-button') ? after : own;
    out.pressed.push({ name: name(b), fill, label: cs(b).color });
  }
  for (const p of document.querySelectorAll('.nf-pager')) {
    const steps = [...p.querySelectorAll('.nf-pager__step')];
    const off = steps.find((s) => s.hasAttribute('aria-disabled')), on = steps.find((s) => !s.hasAttribute('aria-disabled'));
    if (off && on) out.pager.push({ name: p.getAttribute('aria-label'), off: cs(off).color, on: cs(on).color });
  }
  return out;
})()`;

const site = await startSite('check:forced-colors');
const page = await site.newPage({ width: 1280, height: 900 });
const problems = [];
let count = 0;
for (const theme of only(Object.keys(themeModes), 'THEMES')) {
  for (const mode of themeModes[theme]) {
    for (const { path, want } of CHECKS) {
      const r = await page.load(path, theme, mode);
      if (!r.ok) { problems.push(`${path} ${theme}/${mode}: ${r.reason}`); continue; }
      await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: mode }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
      const forced = await page.eval(`matchMedia('(forced-colors: active)').matches`);
      if (!forced) { problems.push(`${path} ${theme}/${mode}: forced colors did not apply`); continue; }
      const m = await page.eval(measure);
      const at = `${path} ${theme}/${mode}`;
      for (const k of want) if (!m[k].length) problems.push(`${at}: no ${k} to check (the page changed?)`);
      for (const c of m.checkbox) {
        count++;
        if (c.fill === m.canvas) problems.push(`${at}: checked checkbox 「${c.name}」 — its fill is Canvas (${c.fill}): the box loses its edge`);
        else if (c.mark === c.fill) problems.push(`${at}: checked checkbox 「${c.name}」 — the mark is the fill's colour (${c.fill})`);
      }
      for (const b of m.pressed) {
        count++;
        if (b.fill === m.canvas || /rgba\(.*,\s*0\)$/.test(b.fill)) problems.push(`${at}: pressed button 「${b.name}」 — no fill (${b.fill}): it looks like the others`);
        else if (b.label === b.fill) problems.push(`${at}: pressed button 「${b.name}」 — the label is the fill's colour (${b.fill})`);
      }
      for (const p of m.pager) {
        count++;
        if (p.off === p.on) problems.push(`${at}: Pager 「${p.name}」 — the end step is the usable step's colour (${p.on})`);
      }
    }
  }
}
await page.close();
await site.close();
if (problems.length) {
  console.error(`check:forced-colors — ${problems.length} problem(s):\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`check:forced-colors — ${count} states checked, all visible`);
