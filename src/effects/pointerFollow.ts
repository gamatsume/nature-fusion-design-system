import { useEffect, useState, type RefObject } from 'react';
import type { MotionName } from '../tokens';
import { motionPausedQuery, type MotionOffQuery } from '../components/MotionPreference/motionPause';

export interface PointerFollowOptions {
  /** Motion set whose duration sets the lag. Default: current. */
  follow?: MotionName;
  /** Motion set for a second, slower point (afterglow): --nf-pointer-trail-x / -y. Omit = none. */
  trail?: MotionName;
  /** Called when the effect turns on / off (reduced motion, touch, the page's motion pause, unsupported). */
  onEnabledChange?: (enabled: boolean) => void;
  /** Called with the smoothed position (px, relative to the element) whenever it changes. */
  onPointer?: (state: PointerState) => void;
  /** Also runs on touch devices; a touch drag counts as the pointer. Default false. */
  allowTouch?: boolean;
  /** Also runs under prefers-reduced-motion. Default false. The page's motion pause still stops it. */
  allowReducedMotion?: boolean;
  /** A virtual pointer drifts over the element along a slow path; the real pointer is ignored (previews). */
  demo?: boolean;
  /** No motion: the point rests at a fixed spot, shown as active (still previews; also under reduced motion). */
  still?: boolean;
}

export interface PointerState {
  x: number;
  y: number;
  /** The pointer is over the element. */
  active: boolean;
}

/** Media queries that turn pointer effects off. */
export const POINTER_FOLLOW_OFF = ['(prefers-reduced-motion: reduce)', '(pointer: coarse)'] as const;

/**
 * What turns a primitive off: the media queries of POINTER_FOLLOW_OFF (unless allowed) and the page's
 * motion pause (<html data-motion="paused">, MotionPauseToggle), which no option lifts.
 */
export function motionOffQueries({ allowReducedMotion = false, allowTouch = false }: { allowReducedMotion?: boolean; allowTouch?: boolean } = {}): MotionOffQuery[] {
  return [
    ...POINTER_FOLLOW_OFF.filter((q) => (q.includes('reduced') ? !allowReducedMotion : !allowTouch)).map((q) => window.matchMedia(q)),
    motionPausedQuery(),
  ];
}

const SETTLE_PX = 0.5;
const FALLBACK_MS = 200;

/**
 * Follows the pointer smoothly and writes the position to CSS variables on `element`:
 *   --nf-pointer-x / --nf-pointer-y  position in px, relative to the element
 *   --nf-pointer-active              1 while the pointer is over the element, else 0
 *   --nf-pointer-trail-x / -y        (with `trail`) a slower point following the first one
 * The lag = duration of `--nf-motion-{follow}-duration`. Off under reduced motion, on touch devices and while motion is paused.
 * Returns a cleanup function.
 */
export function pointerFollow(
  element: HTMLElement,
  { follow = 'current', trail, onEnabledChange, onPointer, allowTouch = false, allowReducedMotion = false, demo = false, still = false }: PointerFollowOptions = {},
): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const offQueries = still ? [] : motionOffQueries({ allowReducedMotion, allowTouch });
  let active = false;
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
    onPointer?.({ x: pos.x, y: pos.y, active });
  };
  const setActive = (on: boolean) => {
    style.setProperty('--nf-pointer-active', on ? '1' : '0');
    if (on !== active) {
      active = on;
      onPointer?.({ x: pos.x, y: pos.y, active });
    }
  };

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
    if (e.pointerType === 'touch' && !allowTouch) return;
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
  // touch: the finger lifted = the pointer left
  const onTouchEnd = (e: PointerEvent) => {
    if (e.pointerType === 'touch') setActive(false);
  };

  // demo: a virtual pointer on a slow Lissajous path
  let demoFrame = 0;
  const demoTick = (now: number) => {
    const r = element.getBoundingClientRect();
    const t = now / 1000;
    target = { x: r.width * (0.5 + 0.34 * Math.sin(t * 0.31)), y: r.height * (0.5 + 0.3 * Math.sin(t * 0.47 + 1.2)) };
    setActive(true);
    start();
    demoFrame = requestAnimationFrame(demoTick);
  };
  const runDemo = (on: boolean) => {
    if (on && !demoFrame) demoFrame = requestAnimationFrame(demoTick);
    if (!on && demoFrame) {
      cancelAnimationFrame(demoFrame);
      demoFrame = 0;
      stop();
    }
  };

  const listen = (on: boolean) => {
    if (demo) return runDemo(on);
    if (on === listening) return;
    listening = on;
    if (on) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
      if (allowTouch) window.addEventListener('pointerdown', onMove, { passive: true });
      if (allowTouch) window.addEventListener('pointerup', onTouchEnd, { passive: true });
    } else {
      window.removeEventListener('pointerdown', onMove);
      window.removeEventListener('pointerup', onTouchEnd);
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

  if (still) {
    // a fixed spot, no listeners, no frames
    target = pos = tail = { x: r.width * 0.68, y: r.height * 0.45 };
    enabled = true;
    element.dataset.pointerFollow = 'on';
    onEnabledChange?.(true);
    write();
    setActive(true);
    return () => {};
  }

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
export function usePointerFollow(ref: RefObject<HTMLElement | null>, options: Omit<PointerFollowOptions, 'onEnabledChange' | 'onPointer'> = {}): boolean {
  const [enabled, setEnabled] = useState(false);
  const { follow, trail, allowTouch, allowReducedMotion, demo, still } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return pointerFollow(el, { follow, trail, allowTouch, allowReducedMotion, demo, still, onEnabledChange: setEnabled });
  }, [ref, follow, trail, allowTouch, allowReducedMotion, demo, still]);
  return enabled;
}
