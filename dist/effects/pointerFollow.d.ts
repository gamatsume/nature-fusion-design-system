import { RefObject } from 'react';
import { MotionName } from '../tokens';
import { MotionOffQuery } from '../components/MotionPreference/motionPause';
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
export declare const POINTER_FOLLOW_OFF: readonly ["(prefers-reduced-motion: reduce)", "(pointer: coarse)"];
/**
 * What turns a primitive off: the media queries of POINTER_FOLLOW_OFF (unless allowed) and the page's
 * motion pause (<html data-motion="paused">, MotionPauseToggle), which no option lifts.
 */
export declare function motionOffQueries({ allowReducedMotion, allowTouch }?: {
    allowReducedMotion?: boolean;
    allowTouch?: boolean;
}): MotionOffQuery[];
/**
 * Follows the pointer smoothly and writes the position to CSS variables on `element`:
 *   --nf-pointer-x / --nf-pointer-y  position in px, relative to the element
 *   --nf-pointer-active              1 while the pointer is over the element, else 0
 *   --nf-pointer-trail-x / -y        (with `trail`) a slower point following the first one
 * The lag = duration of `--nf-motion-{follow}-duration`. Off under reduced motion, on touch devices and while motion is paused.
 * Returns a cleanup function.
 */
export declare function pointerFollow(element: HTMLElement, { follow, trail, onEnabledChange, onPointer, allowTouch, allowReducedMotion, demo, still }?: PointerFollowOptions): () => void;
/** React: runs pointerFollow on `ref.current`. Returns whether it is on. */
export declare function usePointerFollow(ref: RefObject<HTMLElement | null>, options?: Omit<PointerFollowOptions, 'onEnabledChange' | 'onPointer'>): boolean;
