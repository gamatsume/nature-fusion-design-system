// Forced colors (Windows high contrast, emulated): states drawn only with a fill or a faded colour must stay visible.
//   - Checkbox, checked: its fill is not the page's Canvas, and the mark is not the fill's colour (the box keeps an edge)
//   - Button / ToggleButton, aria-pressed="true": its fill (the button's, or a toggle's ::after) is not Canvas,
//     and the label is not the fill's colour
//   - Pager, an end (aria-disabled step): its colour is not the usable step's
//   - Button / ToggleButton, aria-pressed="true" and focused: the ring keeps 3:1 on Canvas (the pressed fill sets
//     forced-color-adjust: none, which would keep the Theme's ring colour: 1.48:1 on a white Canvas under ocean)
//   - Alert / Banner / Toast / Empty State (error): the tone icon keeps 3:1 and the text 4.5:1 on Canvas (an svg keeps
//     the colour set on it: Mist's error icon was 1:1)
// Pages: CHECKS below, in every Theme and mode, each under the light and the dark system colours (a white high-contrast
// theme over a dark Theme too). THEMES=moss limits a run. Run after npm run site:build.
import { startSite, themeModes, only } from './site-browser.mjs';

const CHECKS = [
  { path: '/components/checkbox', want: ['checkbox'] },
  { path: '/components/toggle-button', want: ['pressed'] },
  { path: '/dashboard/pager', want: ['pager'] },
  // a Button with aria-pressed (the Ocean demo's rooms and nights): the site has no sample, so the first one is pressed
  { path: '/components/button', want: ['pressed'], init: `document.querySelector('.nf-button[data-variant]')?.setAttribute('aria-pressed', 'true')` },
  { path: '/components/alert', want: ['tone'] },
  { path: '/components/banner', want: ['tone'] },
  { path: '/dashboard/empty-state', want: ['tone'] },
  // a toast is drawn on a click: the four tones in turn (limit 3: the last three stay, the error among them)
  { path: '/components/toast', want: ['tone'], init: `document.querySelectorAll('.doc-toast-buttons button').forEach((b, i) => { if (i < 4) b.click(); })` },
];

const measure = `(() => {
  const cs = (el, p) => getComputedStyle(el, p);
  const clear = (c) => c === 'transparent' || /rgba\\(.*,\\s*0\\)$/.test(c);
  const canvas = cs(document.body).backgroundColor;
  const name = (el) => (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 24);
  const out = { canvas, checkbox: [], pressed: [], pager: [], tone: [] };
  const lum = (c) => { const v = (c.match(/[\\d.]+/g) || []).slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const box of document.querySelectorAll('.nf-checkbox__box:is([data-checked], [data-indeterminate])')) {
    const fill = cs(box, '::after').backgroundColor, mark = box.querySelector('.nf-checkbox__indicator');
    out.checkbox.push({ name: name(box.closest('label') ?? box), fill, mark: mark ? cs(mark).color : null });
  }
  for (const b of document.querySelectorAll('.nf-button[aria-pressed="true"]')) {
    const own = cs(b).backgroundColor, after = cs(b, '::after').backgroundColor;
    const fill = clear(own) && b.classList.contains('nf-toggle-button') ? after : own;
    // the ring as the keyboard shows it (focusVisible), then the focus goes back
    const was = document.activeElement;
    b.focus({ focusVisible: true });
    const o = cs(b), ring = o.outlineStyle === 'none' ? null : o.outlineColor;
    was?.focus?.();
    out.pressed.push({ name: name(b), fill, label: cs(b).color, ring, ringContrast: ring ? +contrast(ring, canvas).toFixed(2) : 0 });
  }
  for (const p of document.querySelectorAll('.nf-pager')) {
    const steps = [...p.querySelectorAll('.nf-pager__step')];
    const off = steps.find((s) => s.hasAttribute('aria-disabled')), on = steps.find((s) => !s.hasAttribute('aria-disabled'));
    if (off && on) out.pager.push({ name: p.getAttribute('aria-label'), off: cs(off).color, on: cs(on).color });
  }
  for (const icon of document.querySelectorAll('svg[data-tone-icon]')) {
    const box = icon.closest('.nf-alert, .nf-banner, .nf-toast, .nf-empty-state');
    if (!box) continue;
    // each element that holds text itself (title, body, link, button)
    const text = [...box.querySelectorAll('*')].filter((e) => !e.closest('svg') && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()));
    out.tone.push({
      tone: box.dataset.tone,
      name: box.classList[0] + ' ' + (box.dataset.tone ?? '') + ' ' + name(box),
      icon: cs(icon).color, iconContrast: +contrast(cs(icon).color, canvas).toFixed(2),
      text: text.length, textContrast: +Math.min(...text.map((e) => contrast(cs(e).color, canvas))).toFixed(2),
    });
  }
  return out;
})()`;

const site = await startSite('check:forced-colors');
const page = await site.newPage({ width: 1280, height: 900 });
const problems = [];
let count = 0;
for (const theme of only(Object.keys(themeModes), 'THEMES')) {
  for (const mode of themeModes[theme]) {
    for (const { path, want, init } of CHECKS) {
      const r = await page.load(path, theme, mode);
      if (!r.ok) { problems.push(`${path} ${theme}/${mode}: ${r.reason}`); continue; }
      if (init) await page.eval(`(() => { ${init}; return true; })()`);
      for (const scheme of ['light', 'dark']) {
        await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: scheme }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
        const forced = await page.eval(`matchMedia('(forced-colors: active)').matches`);
        const at = `${path} ${theme}/${mode} (${scheme} system colours)`;
        if (!forced) { problems.push(`${at}: forced colors did not apply`); continue; }
        const m = await page.eval(measure);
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
          count++;
          if (b.ringContrast < 3) problems.push(`${at}: pressed button 「${b.name}」, focused — the ring ${b.ring ?? '(none)'} is ${b.ringContrast}:1 on Canvas (${m.canvas})`);
        }
        for (const p of m.pager) {
          count++;
          if (p.off === p.on) problems.push(`${at}: Pager 「${p.name}」 — the end step is the usable step's colour (${p.on})`);
        }
        // the error is the tone that vanished: its sample has to be on the page
        if (want.includes('tone') && m.tone.length && !m.tone.some((t) => t.tone === 'error')) problems.push(`${at}: no error tone to check (the page changed?)`);
        for (const t of m.tone) {
          count += 2;
          if (t.iconContrast < 3) problems.push(`${at}: ${t.name} — the tone icon ${t.icon} is ${t.iconContrast}:1 on Canvas (${m.canvas})`);
          if (!t.text) problems.push(`${at}: ${t.name} — no text to check`);
          else if (t.textContrast < 4.5) problems.push(`${at}: ${t.name} — the text is ${t.textContrast}:1 on Canvas (${m.canvas})`);
        }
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
