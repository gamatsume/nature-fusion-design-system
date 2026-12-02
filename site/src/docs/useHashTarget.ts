import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { landOnAnchor } from '@nf/motion';

/**
 * Scroll to the element `id` when the URL's #hash names it: once it exists (the page loads after the route), and
 * again when the hash changes to it later (a redirect of an old #anchor lands on a page that is already shown).
 * Used by headings (DocHeading) and the items of an observation note (NoteItem).
 */
export function useHashTarget(id: string | undefined) {
  const { hash } = useLocation();
  const shown = useRef(false);
  useLayoutEffect(() => {
    let target = hash.slice(1);
    try {
      target = decodeURIComponent(target);
    } catch {}
    const first = !shown.current;
    shown.current = true;
    if (!id || target !== id) return;
    const el = document.getElementById(id);
    // the page has just loaded: jump now, and once more after the rest of the page has laid out
    if (first) {
      const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      scroll();
      landOnAnchor(el);
      const timer = setTimeout(scroll, 100);
      return () => clearTimeout(timer);
    }
    // the hash changed on a shown page: move with the anchor motion (scroll-behavior of <html>)
    el?.scrollIntoView();
    landOnAnchor(el);
  }, [id, hash]);
}
