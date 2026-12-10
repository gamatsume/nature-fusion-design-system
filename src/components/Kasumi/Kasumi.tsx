'use client';
import { Children, useEffect, useLayoutEffect, useRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './Kasumi.css';

const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** Ground of a layer: surface = the page, low = surface-container-low, container = surface-container. */
export type KasumiGround = 'surface' | 'low' | 'container';

/** Width of the column: text = a heading and a short text (--nf-kasumi-text-width), media = one picture (--nf-kasumi-media-width). */
export type KasumiWidth = 'text' | 'media';

/** Least height of a layer: screen = one screen (--nf-kasumi-layer-min-height), short = a text of a few lines
 * (--nf-kasumi-layer-short-min-height), fit = its content and padding only. */
export type KasumiSize = 'screen' | 'short' | 'fit';

export interface KasumiProps extends ComponentPropsWithoutRef<'div'> {
  /** KasumiLayer elements, one thing each. */
  children?: ReactNode;
  className?: string;
}

export type KasumiLayerProps<E extends ElementType = 'div'> = {
  /** Element to render. Default: div. */
  as?: E;
  /** Ground of the layer. Default: none (the ground of the page). */
  ground?: KasumiGround;
  /** Default: text. */
  width?: KasumiWidth;
  /** Default: screen. A picture takes a screen; a short text, less; plain information (hours, fees), its content. */
  size?: KasumiSize;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<E>, 'as' | 'className' | 'children'>;

/** Where the mist ends, from the top of the screen: a child is clear (opacity 1, no blur) once its top reaches it. */
const CLEAR_AT = 2 / 3;
/** After a jump to an anchor (and without the settle token): the scroll has ended once no scroll event came for this
 * long (ms), as in anchorLanding. */
const IDLE = 150;

/** A CSS time ("150ms", "0.15s") in ms; NaN when it is not one. */
function toMs(value: string) {
  const v = value.trim();
  return v.endsWith('ms') ? parseFloat(v) : v.endsWith('s') ? parseFloat(v) * 1000 : NaN;
}
/** Children that never go into the mist: the information needed to visit (dates, hours, the fee). */
const PLAIN = '[data-kasumi-plain]';

/**
 * Kasumi (霞). For the Mist Theme; other Themes are not designed for it.
 * A column of layers (KasumiLayer). The mist follows the scroll: a child of a layer is in the mist (transparent,
 * blurred) while its top is below the bottom edge of the screen and clears step by step with the scroll position until
 * its top reaches 2/3 of the screen. The amount is --_mist on the child (1 = mist, 0 = clear; Kasumi.css).
 * Everything on the screen clears at once when the scrolling has stopped (4 × settle without movement), as soon as a
 * link has landed on an anchor, and at the end of the page; keyboard focus inside a layer clears that layer. A child with data-kasumi-plain is never in the mist.
 * prefers-reduced-motion, the page's motion pause, print and no JavaScript: every layer is clear from the start.
 */
export function Kasumi({ className, children, ...props }: KasumiProps) {
  const ref = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const layers = [...root.querySelectorAll<HTMLElement>('.nf-kasumi__layer')];
    const columnOf = (l: HTMLElement) => l.querySelector<HTMLElement>(':scope > .nf-kasumi__column') ?? l;
    const childrenOf = (l: HTMLElement) =>
      [...columnOf(l).children].filter((c): c is HTMLElement => c instanceof HTMLElement && !c.matches(PLAIN));
    // children still (partly) in the mist
    const misty = new Set<HTMLElement>();
    layers.forEach((l) => l.dataset.clear === undefined && childrenOf(l).forEach((c) => c.dataset.clear === undefined && misty.add(c)));
    const clearChild = (c: HTMLElement) => {
      c.dataset.clear = '';
      c.style.removeProperty('--_mist');
      misty.delete(c);
    };
    // a whole layer: its children clear one after another (Kasumi.css)
    const clearLayer = (l: HTMLElement) => {
      if (l.dataset.clear !== undefined) return;
      l.dataset.clear = '';
      childrenOf(l).forEach(clearChild);
    };
    // the layers on the screen now (their content, not only their ground)
    const clearOnScreen = () =>
      layers.forEach((l) => {
        const r = columnOf(l).getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) clearLayer(l);
      });
    // the mist of each child from where it is: 1 at the bottom edge, 0 at CLEAR_AT
    const follow = () => {
      const bottom = window.innerHeight;
      const end = bottom * CLEAR_AT;
      misty.forEach((c) => {
        const top = c.getBoundingClientRect().top;
        if (top <= end) clearChild(c);
        else c.style.setProperty('--_mist', top >= bottom ? '1' : ((top - end) / (bottom - end)).toFixed(3));
      });
    };
    let frame = 0;
    let hold = 0;
    const update = () => {
      frame = 0;
      follow();
      // the end of the page: layers that can no longer come further up clear where they are
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) clearOnScreen();
    };
    // stopped: no scroll for 4 × settle (Mist 600ms)
    const settle = toMs(getComputedStyle(root).getPropertyValue('--nf-motion-settle-duration'));
    const stopAfter = settle > 0 ? settle * 4 : IDLE;
    // a link to an anchor: its layers clear as soon as the scroll of the jump ends, not after the wait
    let landing = false;
    const stopped = () => {
      landing = false;
      clearOnScreen();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      clearTimeout(hold);
      hold = window.setTimeout(stopped, landing ? IDLE : stopAfter);
    };
    const onScrollEnd = () => {
      if (!landing) return;
      landing = false;
      clearTimeout(hold);
      clearOnScreen();
    };
    // landing on an anchor (a link to #id, back / forward; also a jump with no scrolling)
    const onHash = () => {
      landing = true;
      requestAnimationFrame(clearOnScreen);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.hash && url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) landing = true;
    };
    // keyboard focus inside a layer (Tab, a link to an anchor): that layer clears at once
    const onFocus = (e: FocusEvent) => {
      const layer = (e.target as Element | null)?.closest?.<HTMLElement>('.nf-kasumi__layer');
      if (layer && root.contains(layer)) clearLayer(layer);
    };
    // before the first paint: the mist where each child is now, then the mist on (data-ready)
    update();
    root.dataset.ready = '';
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    root.addEventListener('focusin', onFocus);
    if (location.hash) onHash();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(hold);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
      root.removeEventListener('focusin', onFocus);
      delete root.dataset.ready;
    };
  }, [count]);
  return (
    <div ref={ref} className={cx('nf-kasumi', className)} {...props}>
      {children}
    </div>
  );
}

/** One layer of a Kasumi: one thing (a heading and a short text, or one picture). */
export function KasumiLayer<E extends ElementType = 'div'>({ as, ground, width = 'text', size = 'screen', className, children, ...props }: KasumiLayerProps<E>) {
  const Tag: ElementType = as ?? 'div';
  return (
    <Tag className={cx('nf-kasumi__layer', className)} data-ground={ground} data-width={width} data-size={size} {...props}>
      <div className="nf-kasumi__column">{children}</div>
    </Tag>
  );
}
