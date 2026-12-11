/** Attribute on the root that drives --nf-rise (rise.css). No attribute = 1 (formed). */
export declare const RISE_ATTRIBUTE = "data-nf-rise";
/** Attribute on the element whose appearance starts the rise (Utakata with drive="rise" sets it on itself). */
export declare const RISE_TARGET_ATTRIBUTE = "data-nf-rise-target";
/** deep = melted (out of view), rising = forming, surface = formed. */
export type RiseState = 'deep' | 'rising' | 'surface';
export interface RiseOnViewOptions {
    /** Starts the rise when this much of it is in view. Default: the root's [data-nf-rise-target], else the root. */
    target?: Element | null;
    /** Share of the target in view that starts the rise. Default: 0.6. */
    threshold?: number;
    /** Called when the rise has finished (state surface). */
    onSettle?: () => void;
}
/**
 * Drives --nf-rise on `root`: melted (deep) while out of view, forms once (rising → surface) when `target` is in view.
 * prefers-reduced-motion, <html data-motion="paused"> or an ancestor's data-motion="paused": no attribute (= 1, formed).
 * Returns the cleanup.
 */
export declare function riseOnView(root: HTMLElement, options?: RiseOnViewOptions): () => void;
