import { RefObject } from 'react';
import { EffectColorRole } from './params';
/**
 * WebGL2 field: a canvas the caller draws with WebGL2 (bubble-net, Shinkai).
 * Same on / off rules as particleField: draws only while enabled, on screen and the tab is visible;
 * off under reduced motion and on touch devices (unless allowed) and while motion is paused (<html data-motion="paused">).
 * Off: one still frame (field.still = true) instead of a blank canvas.
 */
export type Rgb = [number, number, number];
export interface WebglFieldState {
    /** CSS px. */
    width: number;
    height: number;
    /** Drawing buffer px (capped by maxPixels / maxDpr). */
    pixelWidth: number;
    pixelHeight: number;
    dpr: number;
    /** Seconds since the last frame (max 0.05); 0 for a still frame. */
    dt: number;
    /** Seconds since start. */
    time: number;
    /** A semantic role as sRGB 0–1 (follows theme and mode; read again every 0.5 s). */
    rgb: (role: EffectColorRole) => Rgb;
    /** This frame is the still one (reduced motion, paused, `still`). */
    still: boolean;
    /** Playing (not a still frame). */
    running: boolean;
    canvas: HTMLCanvasElement;
}
export type WebglFieldStatus = 'running' | 'still' | 'idle' | 'unsupported' | 'lost';
export interface WebglFieldOptions<R> {
    /** Makes the resources (again after a restored context). Throw = unsupported. */
    setup: (gl: WebGL2RenderingContext, field: WebglFieldState) => R;
    draw: (gl: WebGL2RenderingContext, res: R, field: WebglFieldState) => void;
    /** After a size change (screen-size layers). */
    resize?: (gl: WebGL2RenderingContext, res: R, field: WebglFieldState) => void;
    dispose?: (gl: WebGL2RenderingContext, res: R) => void;
    /** Extensions it needs; an inner array = any one of them. Missing = unsupported. */
    requires?: readonly (string | readonly string[])[];
    /** Cap of drawing buffer pixels. Default 1280 × 720. */
    maxPixels?: number;
    /** Default 2. */
    maxDpr?: number;
    /** Default 60. */
    maxFps?: 30 | 60;
    allowTouch?: boolean;
    allowReducedMotion?: boolean;
    /** One still frame, no motion. */
    still?: boolean;
    onStatusChange?: (status: WebglFieldStatus) => void;
}
export interface WebglField<R> {
    /** Replaces callbacks and `still` (the other flags need a new field). */
    update: (options: Partial<WebglFieldOptions<R>>) => void;
    /** Draws the still frame again (values changed while still / idle). */
    redraw: () => void;
    destroy: () => void;
}
export declare function webglField<R>(element: HTMLElement, initial: WebglFieldOptions<R>): WebglField<R>;
/**
 * React: runs webglField on `ref.current`. Callbacks follow every render;
 * maxPixels / maxDpr / maxFps / allowTouch / allowReducedMotion rebuild the field; `still` changes in place.
 * Returns [status, controller ref].
 */
export declare function useWebglField<R>(ref: RefObject<HTMLElement | null>, options: Omit<WebglFieldOptions<R>, 'onStatusChange'>): [WebglFieldStatus | undefined, RefObject<WebglField<R> | null>];
