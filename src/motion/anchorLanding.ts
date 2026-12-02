// No React: the core of useAnchorLanding.
import { motionAllowed } from './motionAllowed';
import './motion.css';

/** Attribute on <html> while anchor scrolling is smooth (motion.css). */
export const ANCHOR_SCROLL_ATTRIBUTE = 'data-nf-anchor-scroll';
/** Attribute on the landed element while it is emphasized (motion.css). */
export const LANDING_ATTRIBUTE = 'data-nf-landing';
/** Elements that are emphasized by default: headings, and anything marked data-nf-landing-target. */
export const LANDING_TARGETS = 'h1, h2, h3, h4, h5, h6, [data-nf-landing-target]';

/** Wait after the last scroll event before the scroll counts as settled (ms). */
const SCROLL_IDLE = 120;
/** Give up waiting for the scroll to settle (ms). */
const SCROLL_LIMIT = 1500;

const pending = new WeakMap<Element, () => void>();

/** Longest anchor move that scrolls smoothly, in viewport heights. Farther = jump at once (only the landing moves). */
export const ANCHOR_SMOOTH_MAX_VIEWPORTS = 2;

/**
 * Whether a move of the page to `top` (document scroll position, px) scrolls smoothly: motion may run and the distance is
 * at most ANCHOR_SMOOTH_MAX_VIEWPORTS viewport heights. Pass the result to window.scrollTo's behavior.
 */
export function anchorScrollSmooth(top: number): boolean {
  if (typeof window === 'undefined' || !motionAllowed()) return false;
  return Math.abs(top - window.scrollY) <= window.innerHeight * ANCHOR_SMOOTH_MAX_VIEWPORTS;
}

/** The element a "#id" (or "id") points to, or null. */
export function anchorTarget(hash: string): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  let id = hash.replace(/^#/, '');
  if (!id) return null;
  try {
    id = decodeURIComponent(id);
  } catch {
    /* keep it as written */
  }
  return document.getElementById(id);
}

/** Sections that land on their heading: the one named by aria-labelledby, else the first that matches. */
const SECTIONS = 'section, article, aside';

/** The element to emphasize for `el`: itself when it matches `selector`, a section's heading, or null. */
function landingElement(el: Element, selector: string | null): Element | null {
  if (!selector || el.matches(selector)) return el;
  if (!el.matches(SECTIONS)) return null;
  const label = el.getAttribute('aria-labelledby')?.trim().split(/\s+/)[0];
  const named = label ? document.getElementById(label) : null;
  if (named && el.contains(named) && named.matches(selector)) return named;
  return el.querySelector(selector);
}

/**
 * Emphasizes `target` (element, or "#id") once the page's scroll has settled: sets data-nf-landing for one run of the
 * landing animation (motion.css). Nothing under prefers-reduced-motion or while motion is paused.
 * `selector`: only elements that match it (default LANDING_TARGETS; null = any element). A section (section / article /
 * aside) that does not match lands on its heading.
 */
export function landOnAnchor(target: Element | string | null, selector: string | null = LANDING_TARGETS) {
  if (typeof window === 'undefined' || !target) return;
  const found = typeof target === 'string' ? anchorTarget(target) : target;
  const el = found && landingElement(found, selector);
  if (!el || !motionAllowed()) return;
  pending.get(el)?.();

  let idle = 0;
  let limit = 0;
  const done = () => {
    window.removeEventListener('scroll', onScroll, true);
    clearTimeout(idle);
    clearTimeout(limit);
    pending.delete(el);
  };
  const land = () => {
    done();
    el.removeAttribute(LANDING_ATTRIBUTE);
    void (el as HTMLElement).offsetWidth; // restart the animation
    el.setAttribute(LANDING_ATTRIBUTE, '');
    const clear = (e: Event) => {
      if (e.target !== el) return;
      el.removeAttribute(LANDING_ATTRIBUTE);
      el.removeEventListener('animationend', clear);
      el.removeEventListener('animationcancel', clear);
    };
    el.addEventListener('animationend', clear);
    el.addEventListener('animationcancel', clear);
  };
  const onScroll = () => {
    clearTimeout(idle);
    idle = window.setTimeout(land, SCROLL_IDLE);
  };
  window.addEventListener('scroll', onScroll, { capture: true, passive: true });
  idle = window.setTimeout(land, SCROLL_IDLE);
  limit = window.setTimeout(land, SCROLL_LIMIT);
  pending.set(el, done);
}

export interface AnchorLandingOptions {
  /** Smooth scrolling to in-page links (scroll-behavior on <html>). Default: true. */
  smooth?: boolean;
  /** Emphasize the landed element. Default: true. */
  highlight?: boolean;
  /** Elements that are emphasized. Default: headings and [data-nf-landing-target]. null = any element. */
  selector?: string | null;
}

/**
 * In-page links of the document: smooth scroll (CSS scroll-behavior, only while motion may run; a jump beyond
 * ANCHOR_SMOOTH_MAX_VIEWPORTS) and a short emphasis of the landed heading. Follows clicks on same-page "#id" links and hashchange (back / forward).
 * Returns the cleanup.
 */
export function startAnchorLanding({ smooth = true, highlight = true, selector = LANDING_TARGETS }: AnchorLandingOptions = {}) {
  if (typeof document === 'undefined') return () => {};
  const root = document.documentElement;
  if (smooth) root.setAttribute(ANCHOR_SCROLL_ATTRIBUTE, '');
  if (!smooth && !highlight) return () => {};
  let active = true;

  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || (a.target && a.target !== '_self')) return;
    const url = new URL(a.href, window.location.href);
    const here = window.location;
    if (!url.hash || url.origin !== here.origin || url.pathname !== here.pathname || url.search !== here.search) return;
    // a far target: the browser's scroll jumps (scroll-behavior off for this move)
    const target = smooth && anchorTarget(url.hash);
    if (target && root.hasAttribute(ANCHOR_SCROLL_ATTRIBUTE) && !anchorScrollSmooth(target.getBoundingClientRect().top + window.scrollY)) {
      root.removeAttribute(ANCHOR_SCROLL_ATTRIBUTE);
      setTimeout(() => active && root.setAttribute(ANCHOR_SCROLL_ATTRIBUTE, ''), 0);
    }
    // after the browser (or a router) has moved
    if (highlight) setTimeout(() => landOnAnchor(url.hash, selector), 0);
  };
  const onHash = () => landOnAnchor(window.location.hash, selector);
  document.addEventListener('click', onClick);
  if (highlight) window.addEventListener('hashchange', onHash);
  return () => {
    active = false;
    document.removeEventListener('click', onClick);
    window.removeEventListener('hashchange', onHash);
    if (smooth) root.removeAttribute(ANCHOR_SCROLL_ATTRIBUTE);
  };
}
