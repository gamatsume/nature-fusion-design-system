'use client';
import { useEffect, useState } from 'react';

export interface AnchorSpyOptions {
  /** Line that decides the current section, as a fraction of the viewport height from the top. Default: 0.25. */
  line?: number;
  /** Before the first target reaches the line: 'none' = undefined, 'first' = the first id. Default: 'none'. */
  before?: 'none' | 'first';
  /** At the end of the page, the last id is current even if it never reaches the line. Default: true. */
  lastAtEnd?: boolean;
}

/** Wait after the last scroll event (browsers without scrollend), ms. */
const SCROLL_IDLE = 120;

/**
 * The id of the current section: the last target (element with that id) whose top is at or above the line.
 * IntersectionObserver on the band above the line, checked again when scrolling ends.
 */
export function useAnchorSpy(ids: readonly string[], { line = 0.25, before = 'none', lastAtEnd = true }: AnchorSpyOptions = {}) {
  const [current, setCurrent] = useState<string>();
  const key = ids.join('\n');

  useEffect(() => {
    const list = key ? key.split('\n') : [];
    if (!list.length || typeof window === 'undefined') return;

    const update = () => {
      const y = window.innerHeight * line;
      let hit: string | undefined = before === 'first' ? list[0] : undefined;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) hit = id;
      }
      const root = document.documentElement;
      if (lastAtEnd && root.scrollHeight > window.innerHeight && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
        hit = list[list.length - 1];
      }
      setCurrent(hit);
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(update, { rootMargin: `0px 0px -${Math.round((1 - line) * 100)}% 0px`, threshold: [0, 1] });
      for (const id of list) {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      }
    }
    // a fast scroll can jump over the band: check again once the scroll has ended
    let idle = 0;
    const hasScrollEnd = 'onscrollend' in window;
    const onScroll = () => {
      clearTimeout(idle);
      idle = window.setTimeout(update, SCROLL_IDLE);
    };
    const endEvent = hasScrollEnd ? 'scrollend' : 'scroll';
    const onEnd = hasScrollEnd ? update : onScroll;
    update();
    window.addEventListener(endEvent, onEnd, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io?.disconnect();
      clearTimeout(idle);
      window.removeEventListener(endEvent, onEnd);
      window.removeEventListener('resize', onScroll);
    };
  }, [key, line, before, lastAtEnd]);

  return current;
}
