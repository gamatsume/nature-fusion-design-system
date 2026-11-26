import { useEffect, useState, type RefObject } from 'react';
import type { MotionName } from '../tokens';

export interface PointerFollowOptions {
  /** Motion set whose duration sets the lag. Default: current. */
  follow?: MotionName;
  /** Motion set for a second, slower point (afterglow): --nf-pointer-trail-x / -y. Omit = none. */
  trail?: MotionName;
  /** Called when the effect turns on / off (reduced motion, touch, unsupported). */
  onEnabledChange?: (enabled: boolean) => void;
}

/** Media queries that turn pointer effects off. */
export const POINTER_FOLLOW_OFF = ['(prefers-reduced-motion: reduce)', '(pointer: coarse)'] as const;

const SETTLE_PX = 0.5;
const FALLBACK_MS = 200;

/**
 * Follows the pointer smoothly and writes the position to CSS variables on `element`:
 *   --nf-pointer-x / --nf-pointer-y  position in px, relative to the element
 *   --nf-pointer-active              1 while the pointer is over the element, else 0
 *   --nf-pointer-trail-x / -y        (with `trail`) a slower point following the first one
 * The lag = duration of `--nf-motion-{follow}-duration`. Off under reduced motion and on touch devices.
 * Returns a cleanup function.
 */
export function pointerFollow(element: HTMLElement, { follow = 'current', trail, onEnabledChange }: PointerFollowOptions = {}): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const offQueries = POINTER_FOLLOW_OFF.map((q) => window.matchMedia(q));
  const style = element.style;

  let target = { x: 0, y: 0 };
  let pos = { x: 0, y: 0 };
  let tail = { x: 0, y: 0 };
  let frame = 0;
  let last = 0;
  let enabled = false;
  let visible = true;
  let listening = false;

  const write = () => {
    style.setProperty('--nf-pointer-x', `${pos.x.toFixed(1)}px`);
    style.setProperty('--nf-pointer-y', `${pos.y.toFixed(1)}px`);
    if (trail) {
      style.setProperty('--nf-pointer-trail-x', `${tail.x.toFixed(1)}px`);
      style.setProperty('--nf-pointer-trail-y', `${tail.y.toFixed(1)}px`);
    }
  };
  const setActive = (on: boolean) => style.setProperty('--nf-pointer-active', on ? '1' : '0');

  /** Time constant from a motion token (≈ 95% of the way after `duration`). */
  const tau = (name: MotionName) => {
    const raw = getComputedStyle(element).getPropertyValue(`--nf-motion-${name}-duration`);
    const ms = parseFloat(raw);
    return (Number.isFinite(ms) && ms > 0 ? ms : FALLBACK_MS) / 3;
  };

  const tick = (now: number) => {
    const dt = last ? now - last : 16;
    last = now;
    const k = 1 - Math.exp(-dt / tau(follow));
    pos = { x: pos.x + (target.x - pos.x) * k, y: pos.y + (target.y - pos.y) * k };
    if (trail) {
      const kt = 1 - Math.exp(-dt / tau(trail));
      tail = { x: tail.x + (pos.x - tail.x) * kt, y: tail.y + (pos.y - tail.y) * kt };
    }
    const near = (a: { x: number; y: number }) => Math.abs(target.x - a.x) < SETTLE_PX && Math.abs(target.y - a.y) < SETTLE_PX;
    if (near(pos) && (!trail || near(tail))) {
      pos = { ...target };
      tail = { ...target };
      write();
      frame = 0; // pointer stopped: no more frames
      return;
    }
    write();
    frame = requestAnimationFrame(tick);
  };
  const start = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const r = element.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
    setActive(inside);
    if (!inside) return;
    target = { x, y };
    start();
  };
  const onLeave = () => setActive(false);

  const listen = (on: boolean) => {
    if (on === listening) return;
    listening = on;
    if (on) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    } else {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      stop();
      setActive(false);
    }
  };

  const update = () => {
    const next = !offQueries.some((q) => q.matches);
    if (next !== enabled) {
      enabled = next;
      element.dataset.pointerFollow = enabled ? 'on' : 'off';
      onEnabledChange?.(enabled);
    }
    listen(enabled && visible);
  };

  element.dataset.pointerFollow = 'off';
  // Start from the centre.
  const r = element.getBoundingClientRect();
  target = pos = tail = { x: r.width / 2, y: r.height / 2 };
  write();
  setActive(false);

  // Off screen: no listeners, no frames.
  const io =
    typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          update();
        });
  io?.observe(element);
  offQueries.forEach((q) => q.addEventListener('change', update));
  update();

  return () => {
    io?.disconnect();
    offQueries.forEach((q) => q.removeEventListener('change', update));
    listen(false);
  };
}

/** React: runs pointerFollow on `ref.current`. Returns whether it is on. */
export function usePointerFollow(ref: RefObject<HTMLElement | null>, options: Omit<PointerFollowOptions, 'onEnabledChange'> = {}): boolean {
  const [enabled, setEnabled] = useState(false);
  const { follow, trail } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return pointerFollow(el, { follow, trail, onEnabledChange: setEnabled });
  }, [ref, follow, trail]);
  return enabled;
}
