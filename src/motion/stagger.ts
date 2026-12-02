import type { CSSProperties } from 'react';

/** Steps of a stagger. One step = Motion `shimmer` ÷ 3; 5 steps stay within `swell` in every Theme. */
export const STAGGER_MAX_STEPS = 5;

/** Style for the item at `index` of a staggered list: sets `--nf-reveal-step` (clamped to 0…STAGGER_MAX_STEPS). */
export function staggerStyle(index: number): CSSProperties {
  const step = Math.max(0, Math.min(Math.floor(index) || 0, STAGGER_MAX_STEPS));
  return { '--nf-reveal-step': step } as CSSProperties;
}
