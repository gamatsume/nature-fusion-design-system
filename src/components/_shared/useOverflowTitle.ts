'use client';
import { useEffect } from 'react';

/**
 * While the text of `target(el)` is cut (ellipsis / line-clamp), el gets title = the full text; otherwise none.
 * A title the element already had is left alone.
 */
export function useOverflowTitle(el: HTMLElement | null, target: (el: HTMLElement) => Element | null = (el) => el, deps: unknown[] = []) {
  useEffect(() => {
    if (!el || typeof ResizeObserver === 'undefined') return;
    if (el.hasAttribute('title') && !el.hasAttribute('data-overflow-title')) return;
    const update = () => {
      const t = target(el);
      const cut = !!t && (t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1);
      const text = el.textContent?.trim();
      if (cut && text) {
        el.title = text;
        el.setAttribute('data-overflow-title', '');
      } else if (el.hasAttribute('data-overflow-title')) {
        el.removeAttribute('title');
        el.removeAttribute('data-overflow-title');
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    const t = target(el);
    if (t && t !== el) ro.observe(t);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el, ...deps]);
}
