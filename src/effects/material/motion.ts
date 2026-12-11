import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { isMotionPaused, subscribeMotionPaused } from '../../components/MotionPreference/motionPause';

const REDUCED = '(prefers-reduced-motion: reduce)';
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Motion is stopped: prefers-reduced-motion, or the page's motion pause (<html data-motion="paused">). */
export function isMotionStill(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(REDUCED).matches || isMotionPaused();
}

/** Calls `onChange` when reduced motion or the page's motion pause changes. Returns the unsubscribe. */
export const subscribeStill = (onChange: () => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener('change', onChange);
  const off = subscribeMotionPaused(onChange);
  return () => {
    mq.removeEventListener('change', onChange);
    off();
  };
};

/** React: whether motion is stopped (reduced motion or the page's pause). Server: false. */
export function useMotionStill(): boolean {
  return useSyncExternalStore(subscribeStill, isMotionStill, () => false);
}

/**
 * One-time reveal state of `ref.current`:
 *   'static' = the final look (server, no script, motion stopped, or `enabled` false)
 *   'wait'   = hidden in the fog until it comes into view
 *   'play'   = clearing (CSS animation)
 * Written to `data-reveal` by the caller. Motion stopped while waiting, or printing (beforeprint) = 'static' at once.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, enabled = true): 'static' | 'wait' | 'play' {
  const still = useMotionStill();
  const [state, setState] = useState<'static' | 'wait' | 'play'>('static');
  // played (or stopped) once: never hidden again
  const settled = useRef(false);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled || still || settled.current || typeof IntersectionObserver === 'undefined') {
      if (still) settled.current = true;
      setState((s) => (s === 'play' && !still ? s : 'static'));
      return;
    }
    setState('wait');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      window.removeEventListener('beforeprint', print);
      settled.current = true;
      setState('play');
    });
    // printing: the final look (the print CSS does the same before React renders)
    const print = () => {
      io.disconnect();
      settled.current = true;
      setState('static');
    };
    io.observe(el);
    window.addEventListener('beforeprint', print);
    return () => {
      io.disconnect();
      window.removeEventListener('beforeprint', print);
    };
  }, [ref, enabled, still]);
  return still ? 'static' : state;
}
