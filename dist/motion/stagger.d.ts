import { CSSProperties } from 'react';
/** Steps of a stagger. One step = Motion `shimmer` ÷ 3; 5 steps stay within `swell` in every Theme. */
export declare const STAGGER_MAX_STEPS = 5;
/** Style for the item at `index` of a staggered list: sets `--nf-reveal-step` (clamped to 0…STAGGER_MAX_STEPS). */
export declare function staggerStyle(index: number): CSSProperties;
