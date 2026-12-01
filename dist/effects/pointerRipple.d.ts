export interface PointerRippleOptions {
    /** Called with the press position (px, relative to the element). */
    onRipple: (point: {
        x: number;
        y: number;
    }) => void;
    /** Also on touch devices. Default false. */
    allowTouch?: boolean;
    /** Also under prefers-reduced-motion. Default false. */
    allowReducedMotion?: boolean;
}
/**
 * Reports presses (pointerdown) that land on `element`, even though effects take no pointer events
 * (listens on window and hit-tests the element's box). Off under reduced motion, on touch devices and while motion is paused.
 * Returns a cleanup function.
 */
export declare function pointerRipple(element: HTMLElement, { onRipple, allowTouch, allowReducedMotion }: PointerRippleOptions): () => void;
