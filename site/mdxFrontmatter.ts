import type { Plugin } from 'vite';

/**
 * Frontmatter for the docs .mdx pages (no remark-frontmatter dependency).
 *
 *   ---
 *   voice: narrative
 *   ---
 *
 * A leading block of `key: value` lines → `export const frontmatter = { … }`.
 * Values: string, number, true / false, or [a, b] (list of strings). Line numbers are kept.
 * scripts/lint-docs.mjs reads the same block (voice: narrative = exception area of WRITING_RULES).
 */
export const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/;

const scalar = (raw: string): unknown => {
  const v = raw.trim().replace(/^(['"])(.*)\1$/, '$2');
  if (v === 'true' || v === 'false') return v === 'true';
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return v;
};

export function parseFrontmatter(src: string): { data: Record<string, unknown>; lines: number } | undefined {
  const m = src.match(FRONTMATTER);
  if (!m) return undefined;
  const data: Record<string, unknown> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    const list = kv[2].trim().match(/^\[(.*)\]$/);
    data[kv[1]] = list ? list[1].split(',').map((s) => scalar(s)).filter((s) => s !== '') : scalar(kv[2]);
  }
  return { data, lines: m[0].split('\n').length - 1 };
}

export default function mdxFrontmatter(): Plugin {
  return {
    name: 'nf-mdx-frontmatter',
    enforce: 'pre',
    transform(src, id) {
      if (!id.split('?')[0].endsWith('.mdx')) return null;
      const fm = parseFrontmatter(src);
      if (!fm) return null;
      const m = src.match(FRONTMATTER)!;
      const exported = `export const frontmatter = ${JSON.stringify(fm.data)};`;
      return { code: exported + '\n'.repeat(fm.lines) + src.slice(m[0].length), map: null };
    },
  };
}
