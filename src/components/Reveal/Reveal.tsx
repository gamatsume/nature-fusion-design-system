'use client';
import { useLayoutEffect, useEffect, useRef, type ComponentPropsWithoutRef, type ElementType, type RefObject } from 'react';
import { cx } from '../_shared/cx';
import { staggerStyle } from '../../motion/stagger';
import './Reveal.css';

const useIsoLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Shows each .nf-reveal element inside `root` (the root too, when it has the class) once it scrolls into view:
 * sets data-shown. Elements already in view after an in-page jump are shown at once.
 */
function observe(root: HTMLElement) {
  const targets = [...(root.classList.contains('nf-reveal') ? [root] : []), ...root.querySelectorAll<HTMLElement>('.nf-reveal')];
  const show = (t: HTMLElement) => {
    t.dataset.shown = '';
    io.unobserve(t);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && show(e.target as HTMLElement)), {
    rootMargin: '0px 0px 10% 0px',
  });
  targets.forEach((t) => io.observe(t));
  // after an in-page jump the observer can lag a frame: show anything already in view at once
  let frame = 0;
  const sweep = () => {
    frame = 0;
    const limit = window.innerHeight * 1.1;
    targets.forEach((t) => t.dataset.shown === undefined && t.getBoundingClientRect().top < limit && show(t));
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(sweep);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', sweep);
  return () => {
    io.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('hashchange', sweep);
  };
}

/** Ref for a container: every .nf-reveal element inside it appears on scroll (one observer for all). */
export function useReveal<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (typeof IntersectionObserver !== 'undefined') return observe(root);
    // no observer: everything at once
    [root, ...root.querySelectorAll<HTMLElement>('.nf-reveal')].forEach((t) => (t.dataset.shown = ''));
  }, []);
  return ref;
}

export type RevealProps<E extends ElementType = 'div'> = {
  /** Element to render. Default: div. */
  as?: E;
  className?: string;
  /** Position in a staggered group (0 = no delay). Each step delays by Motion `shimmer` ÷ 3, at most 5 steps. */
  stagger?: number;
} & Omit<ComponentPropsWithoutRef<E>, 'as' | 'className'>;

/**
 * Rises into view (motion: surface) the first time it scrolls into view. prefers-reduced-motion, the page's motion pause
 * (<html data-motion="paused">), no JavaScript, or no IntersectionObserver: shown at once, without the stagger delay.
 */
export function Reveal<E extends ElementType = 'div'>({ as, className, stagger, style, ...props }: RevealProps<E>) {
  const ref = useReveal<HTMLElement>();
  const Tag: ElementType = as ?? 'div';
  return <Tag ref={ref} className={cx('nf-reveal', className)} style={stagger === undefined ? style : { ...staggerStyle(stagger), ...style }} {...props} />;
}
