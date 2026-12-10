'use client';
import { useEffect, useRef, type RefObject } from 'react';
import { riseOnView, type RiseOnViewOptions } from './riseOnView';

/**
 * Drives --nf-rise on the element in `ref` (riseOnView) while mounted: melted while out of view, forms once in view.
 * Nothing moves under prefers-reduced-motion or while motion is paused.
 */
export function useRiseOnView(ref: RefObject<HTMLElement | null>, { target, threshold, onSettle }: RiseOnViewOptions = {}) {
  const settleRef = useRef(onSettle);
  settleRef.current = onSettle;
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    return riseOnView(root, { target, threshold, onSettle: () => settleRef.current?.() });
  }, [ref, target, threshold]);
}
