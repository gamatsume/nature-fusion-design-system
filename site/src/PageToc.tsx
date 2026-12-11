import { useEffect, useState } from 'react';
import { useAnchorSpy } from '@nf/components/AnchorNav';

type Entry = { id: string; text: string; level: 2 | 3 };

/** Heading text without decorations (aria-hidden eyebrows). */
const headingText = (el: HTMLElement) => {
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  return copy.textContent?.trim() ?? '';
};

const sameEntries = (a: Entry[], b: Entry[]) => a.length === b.length && a.every((e, i) => e.id === b[i].id && e.text === b[i].text);

/**
 * pc (≥ 1280px): the page's h2 / h3 as in-page links, beside the content. The current section is marked.
 * Moves to a heading through the anchor motion of the layout (useAnchorLanding).
 * Site-only markup (headings read from the page, site.css); the current section comes from useAnchorSpy (AnchorNav).
 */
export function PageToc({ main }: { main: React.RefObject<HTMLElement | null> }) {
  const [entries, setEntries] = useState<Entry[]>([]);

  // headings: the page loads after the route (lazy MDX), so follow the content
  useEffect(() => {
    const root = main.current;
    if (!root) return;
    const read = () => {
      const next = [...root.querySelectorAll<HTMLElement>('h2.doc-heading[id], h3.doc-heading[id]')].map((el) => ({
        id: el.id,
        text: headingText(el),
        level: (el.tagName === 'H2' ? 2 : 3) as 2 | 3,
      }));
      setEntries((prev) => (sameEntries(prev, next) ? prev : next));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [main]);

  // a sample with its own contents ([data-sample-toc], e.g. the Anchor Nav gallery) on screen: the page's contents step aside,
  // so two contents never stand side by side
  const [sampleInView, setSampleInView] = useState(false);
  useEffect(() => {
    const root = main.current;
    if (!root) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (list) => {
        for (const e of list) {
          if (e.isIntersecting) seen.add(e.target);
          else seen.delete(e.target);
        }
        setSampleInView(seen.size > 0);
      },
      { rootMargin: `-${getComputedStyle(root).getPropertyValue('--site-header-h').trim() || '64px'} 0px 0px 0px` },
    );
    const watch = () => root.querySelectorAll('[data-sample-toc]').forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [main]);

  // current section: the last heading above the upper quarter of the viewport (the same spy as AnchorNav)
  const current = useAnchorSpy(
    entries.map((e) => e.id),
    { before: 'first' },
  );

  if (entries.length < 3) return null;
  return (
    <nav className="site-toc" aria-label="このページの目次" data-aside={sampleInView || undefined}>
      <p className="site-toc__title">目次</p>
      <ul>
        {entries.map((e) => (
          <li key={e.id} data-level={e.level}>
            <a href={`#${encodeURIComponent(e.id)}`} aria-current={e.id === current ? 'location' : undefined}>
              {e.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
