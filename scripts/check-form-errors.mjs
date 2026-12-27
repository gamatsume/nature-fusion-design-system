// Form errors guide (/guides/forms): the errors of a form never take the focus away from a field that is being edited (N-005).
//
//   The page: the two live samples (Base: fe-…, Moss: fe-moss-…) at 320 × 568 and 1280 × 800, by keyboard only.
//   Failed submits: each one moves the focus to the ErrorSummary (again when nothing changed). Its links are the fields
//     with an error, in the order of the fields, with the same words, and Enter on a link focuses the field.
//   Editing with errors left: the summary follows the input and the focus stays in the field.
//   All corrected, or sent: a field made wrong again keeps the focus, key by key (a check at the end only would miss the
//     keys lost on the way), and shows no error until the next submit. That submit moves the focus to the summary.
//   Sent: the message is in role="status" and the focus stays on the button, also when sent twice.
//   The code shown on the page: its summary is made from the current errors, for the same fields in the same order.
//
// Chrome: CHROME_PATH, else the usual install paths. Exits 1 on a failure or when Chrome is missing.
// Run: npm run site:build && npm run check:form-errors
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, sleep, startSite } from './site-browser.mjs';

const FIELDS = ['name', 'email', 'kind', 'message', 'agree'];
const GOOD = { name: '山田', email: 'name@example.com', message: '0123456789' };
const failures = [];
let checks = 0;
const check = (ok, where, what) => { checks++; if (!ok) failures.push(`${where}  ${what}`); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// the code shown on the page
{
  const mdx = readFileSync(join(root, 'site/src/pages/guides/forms.mdx'), 'utf8');
  const code = mdx.match(/export const formCode = `([\s\S]*?)`;/)?.[1] ?? '';
  const fields = [...code.matchAll(/<(?:TextField|Select|Textarea|Checkbox) id="(\w+)"/g)].map((m) => m[1]);
  const order = [...(code.match(/const order = \[(.*?)\]/)?.[1] ?? '').matchAll(/'(\w+)'/g)].map((m) => m[1]);
  check(same(fields, FIELDS), 'code', `fields ${fields.join(' ')}, want ${FIELDS.join(' ')}`);
  check(same(order, FIELDS), 'code', `the summary's order is ${order.join(' ') || '(none)'}, want ${FIELDS.join(' ')}`);
  check(!/message: '/.test(code), 'code', 'the summary has fixed messages, not the current errors');
}

const KEYS = { Tab: 9, Enter: 13, Space: 32, End: 35, ArrowDown: 40, Backspace: 8 };

function sample(page, prefix, where) {
  const press = async (k, modifiers = 0) => {
    const text = k === 'Enter' ? '\r' : k === 'Space' ? ' ' : undefined;
    const p = { key: k === 'Space' ? ' ' : k, code: k, windowsVirtualKeyCode: KEYS[k], modifiers };
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', text, ...p });
    await page.send('Input.dispatchKeyEvent', { type: 'keyUp', ...p });
    await sleep(40);
  };
  // at: where the focus is. field / link:field / summary / submit
  const state = () => page.eval(`(() => {
    const P = ${JSON.stringify(`${prefix}-`)}, F = ${JSON.stringify(FIELDS)};
    // Base UI puts the id of a Checkbox on a hidden input: the control is beside it
    const control = (k) => { const e = document.getElementById(P + k); return e.getAttribute('aria-hidden') === 'true' ? e.parentElement.querySelector('[role="checkbox"]') : e; };
    const form = control('name').closest('form'), a = document.activeElement;
    const links = [...form.querySelectorAll('.nf-error-summary__link')];
    const shown = (k) => control(k).closest('.nf-field').querySelector('.nf-field__error')?.textContent.trim() ?? '';
    const r = a.getBoundingClientRect();
    return {
      at: F.find((k) => control(k) === a) ?? (links.includes(a) ? 'link:' + a.getAttribute('href').slice(1 + P.length)
        : a.classList.contains('nf-error-summary') && form.contains(a) ? 'summary' : form.contains(a) && a.type === 'submit' ? 'submit' : a.tagName),
      links: links.map((l) => l.getAttribute('href').slice(1 + P.length)),
      words: links.map((l) => l.textContent.trim()),
      errors: F.map(shown).filter(Boolean),
      invalid: F.filter((k) => control(k).getAttribute('aria-invalid') === 'true'),
      values: Object.fromEntries(['name', 'email', 'message'].map((k) => [k, control(k).value])),
      sent: form.querySelector('[role="status"]').textContent.trim() !== '',
      seen: r.bottom > 0 && r.top < innerHeight,
    };
  })()`);

  /** The focus and the fields with an error: in the summary, under the fields and in aria-invalid, with the same words. */
  const expect = async (step, at, wrong, sent = false) => {
    await sleep(150);
    const s = await state();
    const w = `${where} ${step}`;
    check(s.at === at, w, `focus on ${s.at}, want ${at}`);
    check(s.seen, w, `the focused ${s.at} is off the screen`);
    check(same(s.links, wrong), w, `summary: ${s.links.join(' ') || '(none)'}, want ${wrong.join(' ') || '(none)'}`);
    check(same(s.invalid, wrong), w, `aria-invalid: ${s.invalid.join(' ') || '(none)'}, want ${wrong.join(' ') || '(none)'}`);
    check(same(s.words, s.errors), w, `the summary says ${s.words.join(' / ')}, the fields ${s.errors.join(' / ')}`);
    check(s.sent === sent, w, sent ? 'no message in role="status"' : 'the sent message is still there');
    return s;
  };

  /** Tab / Shift+Tab to a stop of the form. */
  const go = async (want) => {
    const all = (await state()).links.map((k) => `link:${k}`);
    const stops = ['summary', ...all, ...FIELDS, 'submit'];
    for (let i = 0; i < 14; i++) {
      const { at } = await state();
      if (at === want) return;
      await press('Tab', stops.indexOf(at) > stops.indexOf(want) ? 8 : 0);
    }
    throw new Error(`${where}: Tab does not reach ${want}`);
  };

  /** One key at a time in a field: the focus stays there after each. Brought back when it is lost, so that later steps still run. */
  const edit = async (step, k, keys) => {
    await go(k);
    if (k !== 'agree' && k !== 'kind') await press('End');
    let lost = '';
    for (const c of keys) {
      if (c in KEYS) await press(c);
      else { await page.send('Input.insertText', { text: c }); await sleep(40); }
      const { at } = await state();
      if (at !== k) { lost ||= `${JSON.stringify(c)} moved the focus to ${at}`; await go(k); if (k !== 'agree') await press('End'); }
    }
    check(!lost, `${where} ${step}`, `editing ${k}: ${lost}`);
  };
  const clear = async (step, k) => edit(step, k, Array((await state()).values[k].length).fill('Backspace'));
  const type = (step, k) => edit(step, k, [...GOOD[k]]);
  const pickKind = async () => {
    await go('kind');
    await press('Enter');
    await sleep(300);
    await press('ArrowDown');
    await press('Enter');
    await sleep(300);
  };
  const submit = async () => { await go('submit'); await press('Enter'); };
  const start = () => page.eval(`document.getElementById('${prefix}-name').focus()`);
  return { press, state, expect, go, edit, clear, type, pickKind, submit, start };
}

const site = await startSite('check-form-errors');
try {
  // four tabs at once, each its own window with the focus
  const runs = [[320, 568], [1280, 800]].flatMap(([width, height]) => ['fe', 'fe-moss'].map((prefix) => ({ width, height, prefix })));
  await Promise.all(runs.map(async ({ width, height, prefix }) => {
    const where = `${width}×${height} ${prefix}`;
    const page = await site.newPage({ width, height });
    await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    try {
      const open = async () => { const r = await page.load('/guides/forms'); if (!r.ok) throw new Error(r.reason); };
      const f = sample(page, prefix, where);
      await open();
      await f.start();

      // failed submits
      await f.expect('before the first submit', 'name', []);
      await f.submit();
      await f.expect('empty, submitted', 'summary', FIELDS);
      await f.submit();
      await f.expect('submitted again, nothing changed', 'summary', FIELDS);
      for (const k of FIELDS) {
        await f.go(`link:${k}`);
        await f.press('Enter');
        await f.expect(`link to ${k}`, k, FIELDS);
      }
      await f.type('one corrected', 'name');
      await f.expect('one corrected', 'name', FIELDS.slice(1));
      await f.submit();
      await f.expect('one corrected, submitted', 'summary', FIELDS.slice(1));

      // editing with errors left
      await f.type('two corrected', 'email');
      await f.pickKind();
      await f.expect('three corrected', 'kind', ['message', 'agree']);
      await f.clear('wrong again, errors left', 'email');
      await f.expect('wrong again, errors left', 'email', ['email', 'message', 'agree']);
      await f.type('corrected again', 'email');
      await f.type('corrected again', 'message');
      await f.edit('the last one', 'agree', ['Space']);
      await f.expect('all corrected', 'agree', []);

      // each field wrong again: after all are corrected (sent = false), after a successful submit (sent = true)
      for (const sent of [false, true]) {
        for (const [k, spoil, mend] of [
          ['name', (s) => f.clear(s, 'name'), (s) => f.type(s, 'name')],
          ['email', (s) => f.edit(s, 'email', ['@', 'x']), (s) => f.edit(s, 'email', ['Backspace', 'Backspace'])],
          ['message', (s) => f.clear(s, 'message'), (s) => f.type(s, 'message')],
          ['agree', (s) => f.edit(s, 'agree', ['Space']), (s) => f.edit(s, 'agree', ['Space'])],
        ]) {
          const step = `${k} wrong again after ${sent ? 'sent' : 'all corrected'}`;
          if (sent) {
            await f.submit();
            await f.expect(`${step}: sent`, 'submit', [], true);
            await f.press('Enter');
            await f.expect(`${step}: sent twice`, 'submit', [], true);
          }
          await spoil(step);
          const now = await f.expect(step, k, []);
          if (k === 'email') check(now.values.email === `${GOOD.email}@x`, `${where} ${step}`, `the field has ${now.values.email}`);
          await f.submit();
          await f.expect(`${step}: submitted`, 'summary', [k]);
          await f.submit();
          await f.expect(`${step}: submitted again`, 'summary', [k]);
          await f.go(`link:${k}`);
          await f.press('Enter');
          await f.expect(`${step}: link`, k, [k]);
          await mend(step);
          await f.expect(`${step}: corrected`, k, []);
        }
      }

      // sent at the first try, then edited
      await open();
      await f.start();
      for (const k of ['name', 'email', 'message']) await f.type('first try', k);
      await f.pickKind();
      await f.edit('first try', 'agree', ['Space']);
      await f.submit();
      await f.expect('first try: sent', 'submit', [], true);
      await f.clear('first try: name cleared', 'name');
      await f.expect('first try: name cleared', 'name', []);
      await f.submit();
      await f.expect('first try: submitted', 'summary', ['name']);
    } finally {
      await page.close();
    }
    console.log(`${failures.some((x) => x.startsWith(`${where} `)) ? '✗' : '✓'} ${where}`);
  }));
} finally {
  await site.close();
}

if (failures.length) {
  console.error(`check:form-errors: ${failures.length} failure(s) in ${checks} checks`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`check:form-errors: passed (${checks} checks)`);
