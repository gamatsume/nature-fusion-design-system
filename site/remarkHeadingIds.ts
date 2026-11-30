/**
 * remark plugin: id on every h2 / h3 of an .mdx page (docs site).
 * id = heading text, lowercased; letters (any script) and digits kept, anything else → "-".
 * Repeated ids on one page get -2, -3, …
 */
interface Node {
  type: string;
  depth?: number;
  value?: string;
  children?: Node[];
  data?: { hProperties?: Record<string, unknown> };
}

const textOf = (node: Node): string =>
  typeof node.value === 'string' && (node.type === 'text' || node.type === 'inlineCode') ? node.value : (node.children ?? []).map(textOf).join('');

export const headingSlug = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'section';

export default function remarkHeadingIds() {
  return (tree: Node) => {
    const seen = new Map<string, number>();
    const walk = (node: Node) => {
      if (node.type === 'heading' && (node.depth === 2 || node.depth === 3)) {
        const base = headingSlug(textOf(node));
        const n = (seen.get(base) ?? 0) + 1;
        seen.set(base, n);
        node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id: n === 1 ? base : `${base}-${n}` } };
        return;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
