import { components, type ComponentDef } from './components';
import type { ComponentInfo } from './registry';

export const DEVTOOLS_ATTR = 'data-nf-devtools';
/** Page elements left out of detection (with their descendants). */
export const IGNORE_ATTR = 'data-nf-devtools-ignore';

/** Every component instance under `scope`, in document order. Dev tools' own DOM is skipped. */
export function scan(scope: ParentNode): ComponentInfo[] {
  const found = new Map<HTMLElement, ComponentDef>();
  for (const def of components) {
    scope.querySelectorAll<HTMLElement>(def.selector).forEach((el) => {
      if (!found.has(el) && !el.closest(`[${DEVTOOLS_ATTR}], [${IGNORE_ATTR}]`)) found.set(el, def);
    });
  }
  const els = [...found.keys()].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const totals = new Map<ComponentDef, number>();
  els.forEach((el) => totals.set(found.get(el)!, (totals.get(found.get(el)!) ?? 0) + 1));
  const seen = new Map<ComponentDef, number>();
  return els.map((element, i) => {
    const def = found.get(element)!;
    const indexInKind = (seen.get(def) ?? 0) + 1;
    seen.set(def, indexInKind);
    return { number: i + 1, element, def, indexInKind, countInKind: totals.get(def)! };
  });
}

/** BEM blocks of the root, e.g. ["nf-field", "nf-select"] (Header drawer: ["nf-header"]). */
export const blocksOf = (info: ComponentInfo) => [
  ...new Set([...info.element.classList].filter((c) => c.startsWith('nf-')).map((c) => c.replace(/__.*$/, ''))),
];

/** Root + its own BEM elements (and the shared .nf-control), in document order. */
export function partsOf(info: ComponentInfo): HTMLElement[] {
  const prefixes = blocksOf(info).map((b) => `${b}__`);
  const parts = [...info.element.querySelectorAll<HTMLElement>('[class*="nf-"]')].filter((el) =>
    [...el.classList].some((c) => c === 'nf-control' || prefixes.some((p) => c.startsWith(p))),
  );
  return [info.element, ...parts];
}

/** Class names of an element joined as a selector, e.g. ".nf-button". */
export const label = (el: Element) => (el.classList.length ? `.${[...el.classList].join('.')}` : el.tagName.toLowerCase());

export const dataAttrs = (el: Element) =>
  [...el.attributes].filter((a) => a.name.startsWith('data-')).map((a) => [a.name, a.value] as const);

export const ariaAttrs = (el: Element) =>
  [...el.attributes].filter((a) => a.name.startsWith('aria-')).map((a) => [a.name, a.value] as const);

const LANDMARK = 'section, article, aside, nav, header, footer, main, form, dialog, [role="dialog"], [id]';
const SECTIONING = /^(SECTION|ARTICLE|ASIDE|NAV|HEADER|FOOTER|MAIN|FORM|DIALOG)$/;

/** React useId values (not meaningful as a location). */
const GENERATED_ID = /^(_r_|«|:r)/;

/** Ancestors (outermost first) with a heading before `el` (each heading once), or sectioning elements with an id. */
export function locationOf(el: HTMLElement): { label: string; heading?: string }[] {
  const out: { label: string; heading?: string }[] = [];
  const used = new Set<Element>();
  for (let a = el.parentElement?.closest<HTMLElement>(LANDMARK); a; a = a.parentElement?.closest<HTMLElement>(LANDMARK) ?? null) {
    const id = a.id && !GENERATED_ID.test(a.id) ? a.id : '';
    const h = a.querySelector('h1, h2, h3, h4, h5, h6');
    const before = h && !used.has(h) && !h.contains(el) && !el.contains(h) && h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING;
    const heading = before ? h.textContent?.trim().replace(/\s+/g, ' ') : undefined;
    if (!heading && !(id && SECTIONING.test(a.tagName))) continue;
    if (before) used.add(h);
    const role = a.getAttribute('role');
    out.unshift({ label: `${a.tagName.toLowerCase()}${id ? `#${id}` : ''}${role ? `[role="${role}"]` : ''}`, heading: heading || undefined });
  }
  return out;
}

/** Nearest ancestor that is a component, e.g. the Header around a Button. */
export function parentComponentOf(el: HTMLElement): ComponentDef | undefined {
  for (let a = el.parentElement; a; a = a.parentElement) {
    const def = components.find((d) => a!.matches(d.selector));
    if (def) return def;
  }
  return undefined;
}

const IMPLICIT: Record<string, string | ((el: HTMLElement) => string | undefined)> = {
  a: (el) => (el.hasAttribute('href') ? 'link' : undefined),
  button: 'button',
  nav: 'navigation',
  main: 'main',
  article: 'article',
  aside: 'complementary',
  form: 'form',
  ul: 'list',
  ol: 'list',
  li: 'listitem',
  img: 'img',
  dialog: 'dialog',
  select: 'combobox',
  textarea: 'textbox',
  h1: 'heading', h2: 'heading', h3: 'heading', h4: 'heading', h5: 'heading', h6: 'heading',
  header: (el) => (el.closest('article, aside, main, nav, section') ? undefined : 'banner'),
  footer: (el) => (el.closest('article, aside, main, nav, section') ? undefined : 'contentinfo'),
  section: (el) => (el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby') ? 'region' : undefined),
  input: (el) => {
    const t = (el as HTMLInputElement).type;
    return ({ checkbox: 'checkbox', radio: 'radio', range: 'slider', search: 'searchbox', button: 'button', submit: 'button' } as Record<string, string>)[t] ?? (t === 'hidden' ? undefined : 'textbox');
  },
};

export function roleOf(el: HTMLElement): { role?: string; implicit: boolean } {
  const explicit = el.getAttribute('role');
  if (explicit) return { role: explicit, implicit: false };
  const r = IMPLICIT[el.tagName.toLowerCase()];
  return { role: typeof r === 'function' ? r(el) : r, implicit: true };
}

const NAME_FROM_CONTENT = new Set(['button', 'link', 'checkbox', 'radio', 'tab', 'heading', 'menuitem', 'option', 'switch', 'treeitem', 'cell', 'tooltip']);

/** Visible text, skipping aria-hidden / hidden subtrees. */
function text(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? '';
  if (!(node instanceof HTMLElement)) return '';
  if (node.getAttribute('aria-hidden') === 'true' || node.hidden) return '';
  if (node instanceof HTMLImageElement) return node.alt;
  return [...node.childNodes].map(text).join('');
}
const squash = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Accessible name, simplified accname: labelledby → label → native label → alt → content → title. */
export function nameOf(el: HTMLElement): { name: string; from: string } {
  const ids = el.getAttribute('aria-labelledby');
  if (ids) {
    const n = squash(ids.split(/\s+/).map((id) => { const t = document.getElementById(id); return t ? text(t) : ''; }).join(' '));
    if (n) return { name: n, from: 'aria-labelledby' };
  }
  const aria = el.getAttribute('aria-label');
  if (aria?.trim()) return { name: squash(aria), from: 'aria-label' };
  const labels = (el as HTMLInputElement).labels;
  if (labels?.length) return { name: squash([...labels].map(text).join(' ')), from: 'label' };
  if (el instanceof HTMLImageElement) return { name: el.alt, from: 'alt' };
  const { role } = roleOf(el);
  if (role && NAME_FROM_CONTENT.has(role)) {
    const n = squash(text(el));
    if (n) return { name: n, from: 'content' };
  }
  const title = el.getAttribute('title');
  if (title) return { name: squash(title), from: 'title' };
  return { name: '', from: '' };
}

/** Root + descendants with a role, aria-* or focus. */
export function a11yNodesOf(root: HTMLElement): HTMLElement[] {
  const focusable = 'a[href], button, input, select, textarea, [tabindex], [role], [aria-label], [aria-labelledby], [aria-describedby], [aria-hidden], [aria-live], [aria-controls], [aria-expanded], [aria-current]';
  return [root, ...root.querySelectorAll<HTMLElement>(focusable)].slice(0, 40);
}

const PROPS = /^(color|background|border|outline|padding|font|line-height|letter-spacing|box-shadow|transition|gap)/;

export interface TokenUse {
  property: string;
  /** Declared value, e.g. var(--nf-color-primary-fill). */
  declared: string;
  selector: string;
  tokens: { name: string; value: string }[];
  /** background: background-color only; the whole value is in `full`. */
  computed: string;
  full?: string;
}

/** Split at top-level `sep` (not inside parentheses / brackets). */
function splitTop(s: string, sep: string) {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    if (ch === sep && depth === 0) {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

function* styleRules(rules: CSSRuleList): Generator<CSSStyleRule> {
  for (const r of rules) {
    if (r instanceof CSSStyleRule) yield r;
    else if (r instanceof CSSMediaRule) {
      if (window.matchMedia(r.conditionText).matches) yield* styleRules(r.cssRules);
    } else if (r instanceof CSSSupportsRule || r instanceof CSSLayerBlockRule) yield* styleRules(r.cssRules);
  }
}

/** --nf-* used by declarations that currently apply to `el` (stylesheets + inline style). */
export function tokensOf(el: HTMLElement): TokenUse[] {
  const cs = getComputedStyle(el);
  const out: TokenUse[] = [];
  const add = (selector: string, cssText: string) => {
    for (const decl of splitTop(cssText, ';')) {
      const i = decl.indexOf(':');
      if (i < 0) continue;
      const property = decl.slice(0, i).trim();
      const declared = decl.slice(i + 1).replace(/!important/, '').trim();
      if (!PROPS.test(property) || !declared.includes('--nf-')) continue;
      const names = [...new Set([...declared.matchAll(/var\(\s*(--nf-[\w-]+)/g)].map((m) => m[1]))];
      const computed = cs.getPropertyValue(property).trim();
      const bg = property === 'background';
      out.push({
        property,
        declared,
        selector,
        tokens: names.map((name) => ({ name, value: cs.getPropertyValue(name).trim() })),
        computed: bg ? cs.backgroundColor : computed,
        full: bg ? computed : undefined,
      });
    }
  };
  for (const sheet of document.styleSheets) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // cross-origin
    }
    for (const rule of styleRules(rules)) {
      // pseudo-elements never match the element itself
      const hit = splitTop(rule.selectorText, ',').find((s) => {
        if (s.includes('::')) return false;
        try {
          return el.matches(s);
        } catch {
          return false;
        }
      });
      if (hit) add(hit.trim(), rule.style.cssText);
    }
  }
  if (el.style.cssText) add('style=""', el.style.cssText);
  // later declarations of the same property first (closer to what applies)
  return out.reverse();
}
