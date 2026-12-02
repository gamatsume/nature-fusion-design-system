/** Matching of the site search (no React). Index: indexPlugin.mjs. */

export interface IndexPage {
  path: string;
  title: string;
  aliases: string[];
  lead: string;
  headings: { id: string; text: string }[];
}
export interface IndexToken {
  name: string;
  path: string;
  /** Heading of the token's table. */
  hash: string;
}
export interface SearchIndex {
  pages: IndexPage[];
  tokens: IndexToken[];
}

export type HitKind = 'page' | 'heading' | 'token';
export interface Hit {
  key: string;
  kind: HitKind;
  /** Main line: page title, heading text or token name. */
  label: string;
  /** Second line: where it is. */
  context: string;
  path: string;
  /** Heading id. */
  hash?: string;
  /** Token name: SiteSearch lands on its table row (else on `hash`). */
  token?: string;
  /** Normalized query terms: SiteSearch marks them in `label` (see `markRanges`). */
  terms: string[];
  /** Why a page hit appears when its title does not hold the words (alias or lead), e.g. 別名「ボタン」. */
  reason?: string;
  score: number;
}

/**
 * Form for matching: NFKC (full-width → half-width), lower case, katakana → hiragana,
 * separators (space, hyphen, underscore, ・, slash, brackets) dropped.
 */
export function normalize(s: string): string {
  return s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s\-_・/／()（）「」『』.,、。:：]+/g, '');
}

/**
 * Ranges [start, end) of `text` that match one of the normalized `terms`, for <mark>.
 * Matching runs on the normalized form (separators dropped, katakana = hiragana), so each original character is mapped to
 * its place in it; a range covers the characters whose normalized forms overlap a match.
 */
export function markRanges(text: string, terms: string[]): [number, number][] {
  const chars = [...text];
  const forms = chars.map(normalize);
  const norm = forms.join('');
  const hit: boolean[] = new Array(norm.length).fill(false);
  for (const t of terms) {
    for (let at = norm.indexOf(t); at >= 0; at = norm.indexOf(t, at + 1)) hit.fill(true, at, at + t.length);
  }
  // per character: 1 = matched, 0 = dropped by normalize (a hyphen, a space), -1 = not matched
  let pos = 0;
  const state = forms.map((f) => {
    const from = pos;
    pos += f.length;
    return f ? (hit.slice(from, pos).some(Boolean) ? 1 : -1) : 0;
  });
  const ranges: [number, number][] = [];
  let offset = 0;
  let open = -1; // start of the mark in progress
  let end = 0; // end of its last matched character
  chars.forEach((ch, i) => {
    if (state[i] === 1) {
      if (open < 0) open = offset;
      end = offset + ch.length;
    } else if (state[i] === -1 && open >= 0) {
      ranges.push([open, end]);
      open = -1;
    }
    offset += ch.length;
  });
  if (open >= 0) ranges.push([open, end]);
  return ranges;
}

/** Score of one field for every term (0 = a term is missing). */
function fieldScore(field: string, terms: string[], weight: number): number {
  if (!field) return 0;
  let score = 0;
  for (const t of terms) {
    const at = field.indexOf(t);
    if (at < 0) return 0;
    score += weight * (field === t ? 3 : at === 0 ? 2 : 1);
  }
  return score;
}

interface Prepared {
  page: IndexPage;
  section: string;
  title: string;
  aliases: string[];
  lead: string;
  headings: string[];
}
export interface PreparedIndex {
  pages: Prepared[];
  tokens: (IndexToken & { norm: string; short: string; pageTitle: string })[];
}

/** `sectionOf(path)` = label of the page's section (nav.ts). */
export function prepare(index: SearchIndex, sectionOf: (path: string) => string | undefined): PreparedIndex {
  const titleOf = new Map(index.pages.map((p) => [p.path, p.title]));
  return {
    pages: index.pages.map((page) => ({
      page,
      section: sectionOf(page.path) ?? '',
      title: normalize(page.title),
      aliases: page.aliases.map(normalize),
      lead: normalize(page.lead),
      headings: page.headings.map((h) => normalize(h.text)),
    })),
    tokens: index.tokens.map((t) => ({
      ...t,
      norm: normalize(t.name),
      short: normalize(t.name.replace(/^--nf-/, '')),
      pageTitle: titleOf.get(t.path) ?? t.path,
    })),
  };
}

export const MAX_HITS = 40;

export function search(index: PreparedIndex, query: string): Hit[] {
  const terms = query.split(/[\s　]+/).map(normalize).filter(Boolean);
  if (!terms.length) return [];
  const hits: Hit[] = [];
  for (const p of index.pages) {
    const where = p.section && p.section !== p.page.title ? `${p.section}` : 'ページ';
    const titleScore = fieldScore(p.title, terms, 10);
    const aliasScores = p.aliases.map((a) => fieldScore(a, terms, 8));
    const leadScore = fieldScore(p.lead, terms, 2);
    const pageScore = Math.max(titleScore, ...aliasScores, leadScore);
    if (pageScore) {
      // the words are not in the title: say where they were found
      const aliasAt = aliasScores.indexOf(Math.max(...aliasScores));
      const reason = titleScore === pageScore ? undefined : leadScore === pageScore ? '概要の文に一致' : `別名「${p.page.aliases[aliasAt]}」に一致`;
      hits.push({ key: p.page.path, kind: 'page', label: p.page.title, context: where, path: p.page.path, terms, reason, score: pageScore });
    }
    p.page.headings.forEach((h, i) => {
      // every term in the heading, or the rest in the page's name ("アクセシビリティ ダイアログ")
      const inHeading = terms.filter((t) => p.headings[i].includes(t));
      const rest = terms.filter((t) => !p.headings[i].includes(t));
      if (!inHeading.length) return;
      if (rest.length && !rest.every((t) => p.title.includes(t) || p.aliases.some((a) => a.includes(t)))) return;
      const s = fieldScore(p.headings[i], inHeading, 5) + rest.length * 5;
      if (s)
        hits.push({
          key: `${p.page.path}#${h.id}`,
          kind: 'heading',
          label: h.text,
          context: p.page.title,
          path: p.page.path,
          hash: h.id,
          terms,
          score: s,
        });
    });
  }
  for (const t of index.tokens) {
    const s = Math.max(fieldScore(t.short, terms, 4), fieldScore(t.norm, terms, 4));
    if (s) hits.push({ key: `token:${t.name}`, kind: 'token', label: t.name, context: t.pageTitle, path: t.path, hash: t.hash, token: t.name, terms, score: s });
  }
  // higher score first; ties: pages, then headings, then tokens, then shorter labels
  const order: Record<HitKind, number> = { page: 0, heading: 1, token: 2 };
  hits.sort((a, b) => b.score - a.score || order[a.kind] - order[b.kind] || a.label.length - b.label.length);
  return hits.slice(0, MAX_HITS);
}

/**
 * Where `token` is listed on the shown page: the table cell of a name (code.doc-name) or of a code with the full name,
 * a swatch titled with it (Color palette), else the cell of a short name the token ends with (typescale role, motion
 * name). `row` = its table row (the swatch itself).
 */
export function tokenCell(root: ParentNode, token: string): { cell: HTMLElement; row: HTMLElement } | null {
  const row = (el: Element) => ({ cell: (el.closest('td') ?? el) as HTMLElement, row: (el.closest('tr') ?? el) as HTMLElement });
  const text = (el: Element) => (el.textContent ?? '').replace(/\s+/g, '');
  const names = [...root.querySelectorAll('code.doc-name')];
  const named = names.find((el) => text(el) === token);
  if (named) return row(named);
  const swatch = [...root.querySelectorAll('[title^="--nf-"]')].find((el) => el.getAttribute('title') === token);
  if (swatch) return { cell: swatch as HTMLElement, row: swatch as HTMLElement };
  const cell = [...root.querySelectorAll('td code')].find((el) => text(el) === token);
  if (cell) return row(cell);
  let best: { el: Element; len: number } | null = null;
  for (const el of names) {
    const short = text(el).replace(/^--nf-/, '');
    if (short && (token.includes(`-${short}-`) || token.endsWith(`-${short}`)) && (!best || short.length > best.len)) best = { el, len: short.length };
  }
  return best ? row(best.el) : null;
}
