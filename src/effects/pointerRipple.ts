import { POINTER_FOLLOW_OFF } from './pointerFollow';

export interface PointerRippleOptions {
  /** Called with the press position (px, relative to the element). */
  onRipple: (point: { x: number; y: number }) => void;
  /** Also on touch devices. Default false. */
  allowTouch?: boolean;
  /** Also under prefers-reduced-motion. Default false. */
  allowReducedMotion?: boolean;
}

/**
 * Reports presses (pointerdown) that land on `element`, even though effects take no pointer events
 * (listens on window and hit-tests the element's box). Off under reduced motion and on touch devices.
 * Returns a cleanup function.
 */
export function pointerRipple(element: HTMLElement, { onRipple, allowTouch = false, allowReducedMotion = false }: PointerRippleOptions): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const offQueries = POINTER_FOLLOW_OFF.filter((q) => (q.includes('reduced') ? !allowReducedMotion : !allowTouch)).map((q) => window.matchMedia(q));
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch' && !allowTouch) return;
    if (offQueries.some((q) => q.matches)) return;
    const r = element.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) return;
    onRipple({ x, y });
  };
  window.addEventListener('pointerdown', onDown, { passive: true });
  return () => window.removeEventListener('pointerdown', onDown);
}
