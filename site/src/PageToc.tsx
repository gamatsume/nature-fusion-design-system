import { useEffect, useState } from 'react';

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
 */
export function PageToc({ main }: { main: React.RefObject<HTMLElement | null> }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [current, setCurrent] = useState<string>();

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

  // current section: the last heading above the upper quarter of the viewport
  useEffect(() => {
    if (!entries.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 4;
      let id = entries[0].id;
      for (const e of entries) {
        const el = document.getElementById(e.id);
        if (el && el.getBoundingClientRect().top <= line) id = e.id;
      }
      setCurrent(id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [entries]);

  if (entries.length < 3) return null;
  return (
    <nav className="site-toc" aria-label="このページの目次">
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
