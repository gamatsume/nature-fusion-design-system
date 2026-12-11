import { RefObject } from 'react';
import { RiseOnViewOptions } from './riseOnView';
/**
 * Drives --nf-rise on the element in `ref` (riseOnView) while mounted: melted while out of view, forms once in view.
 * Nothing moves under prefers-reduced-motion or while motion is paused.
 */
export declare function useRiseOnView(ref: RefObject<HTMLElement | null>, { target, threshold, onSettle }?: RiseOnViewOptions): void;
