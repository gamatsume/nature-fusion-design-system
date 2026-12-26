import { useRef, type MouseEvent } from 'react';

const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex]';
const SECTIONS = 'section, article, aside';
const HEADINGS = 'h1, h2, h3, h4, h5, h6';

/** The element a link of this page (href="#id") leads to, or null: another page, a new tab, no such id, not shown. */
function linkedElement(e: MouseEvent): HTMLElement | null {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
  if (!a || (a.target && a.target !== '_self')) return null;
  const url = new URL(a.href, window.location.href);
  const here = window.location;
  if (url.hash.length < 2 || url.origin !== here.origin || url.pathname !== here.pathname || url.search !== here.search) return null;
  let id = url.hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* keep it as written */
  }
  const el = document.getElementById(id);
  return el && el.getClientRects().length > 0 ? el : null;
}

/** Where the focus goes for `el`: a section's heading (the one that is emphasized on landing, motion/anchorLanding.ts), else the element itself. */
function focusElement(el: HTMLElement): HTMLElement {
  if (el.matches(FOCUSABLE) || !el.matches(SECTIONS)) return el;
  const label = el.getAttribute('aria-labelledby')?.trim().split(/\s+/)[0];
  const named = label ? document.getElementById(label) : null;
  return named && el.contains(named) ? named : (el.querySelector<HTMLElement>(HEADINGS) ?? el);
}

/**
 * A menu (modal Dialog) with links to places in this page: after such a link the focus goes to that place, not back to
 * the menu button, so the next Tab goes on from there. The page's own scroll is left alone.
 * onClickCapture = on the popup. take = in finalFocus: true when the focus is taken (return false to the Dialog).
 */
export function useAnchorFocus() {
  const chosen = useRef<HTMLElement | null>(null);
  const onClickCapture = (e: MouseEvent) => {
    chosen.current = linkedElement(e);
  };
  const take = () => {
    const place = chosen.current;
    chosen.current = null;
    if (!place?.isConnected) return false;
    // Not returned to the Dialog: it would focus the first link inside the element instead of the element.
    // After the Dialog's own cleanup, as its return of the focus.
    queueMicrotask(() => {
      const el = focusElement(place);
      if (!el.matches(FOCUSABLE)) {
        el.setAttribute('tabindex', '-1');
        // only for this focus: a click on the heading later does not focus it
        el.addEventListener('blur', () => el.removeAttribute('tabindex'), { once: true });
      }
      el.focus({ preventScroll: true });
    });
    return true;
  };
  return { onClickCapture, take };
}
