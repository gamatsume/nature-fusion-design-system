/**
 * Attribute that a modal surface puts on what toasts must not cover.
 * band: its action band (footer) — toasts move up above it.
 * side: a side sheet — toasts move to the page beside it (when the room left is wide enough).
 */
export declare const TOAST_AVOID_ATTRIBUTE = "data-nf-toast-avoid";
export interface ToastInsets {
    bottom: number;
    right: number;
}
/** Insets for the viewport `el` from the surfaces open now. */
export declare function measureToastInsets(el: HTMLElement): ToastInsets;
/**
 * While toasts are shown: watches for surfaces with the avoid attribute (Sheet, Dialog). Only while one is
 * in the page, measures every frame (it slides in and changes height) and writes --nf-toast-inset-bottom /
 * --nf-toast-inset-right and data-lifted (above a band) on the viewport. Returns the stop.
 */
export declare function followToastInsets(el: HTMLElement): () => void;
