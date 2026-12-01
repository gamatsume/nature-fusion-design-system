import { RefObject } from 'react';
import { FieldState } from './particleField';
export interface DisplacementFieldOptions {
    /**
     * Draws the source (unwarped) into `ctx`, in CSS px of the field. Called every frame before the warp,
     * so colors follow theme and mode. Only this drawing is warped: nothing else on the page.
     */
    source: (ctx: CanvasRenderingContext2D, field: FieldState) => void;
    /** Horizontal shift at its largest (px). Default 6. */
    amplitude?: number;
    /** Vertical shift at its largest (px), by column: horizontal lines turn wavy. Default amplitude × 0.4. */
    amplitudeY?: number;
    /** Wavelength of the warp down the field (px). Default 48. */
    wavelength?: number;
    /** Wavelength of the column (up / down) warp across the field (px). Default wavelength × 1.6. */
    wavelengthY?: number;
    /** Speed of the waves (1 = as designed). Default 1. */
    speed?: number;
    /** Rows / columns drawn per slice (px). Smaller = smoother, more draw calls. Default 2. */
    slice?: number;
    /** Strength of the sideways shift by height (0 = top, 1 = bottom) → 0–1. Default: 1 everywhere. */
    profile?: (y: number) => number;
    allowTouch?: boolean;
    allowReducedMotion?: boolean;
    /** One still frame (warped at t = 1.7 s), no motion. */
    still?: boolean;
    onEnabledChange?: (enabled: boolean) => void;
}
export interface DisplacementField {
    /** Replaces source / amplitude / wavelength / speed / profile (flags that change the setup need a new field). */
    update: (options: Partial<DisplacementFieldOptions>) => void;
    destroy: () => void;
}
/** Smooth, non-repeating wave (−1…1) at y (px) and time t (s): three sines of unrelated periods. */
export declare const shimmer: (y: number, t: number, wavelength: number) => number;
/**
 * Warps a drawing on a canvas inside `element`: the source is drawn to an offscreen canvas, then copied
 * row slice by row slice, each shifted sideways by a moving wave, then column by column, each shifted up or down
 * by another wave — heat haze.
 * Lifecycle from particleField: canvas sized to the element (devicePixelRatio ≤ 2), frames only while enabled,
 * on screen and the tab is visible; off under reduced motion and on touch devices unless allowed, and while motion is paused.
 */
export declare function displacementField(element: HTMLElement, initial: DisplacementFieldOptions): DisplacementField;
/**
 * React: runs displacementField on `ref.current`. source / amplitude / wavelength / speed / profile follow every
 * render; allowTouch / allowReducedMotion / still rebuild it. Returns whether it is enabled.
 */
export declare function useDisplacementField(ref: RefObject<HTMLElement | null>, options: Omit<DisplacementFieldOptions, 'onEnabledChange'>): boolean;
