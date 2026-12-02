/** Attribute on <html> while anchor scrolling is smooth (motion.css). */
export declare const ANCHOR_SCROLL_ATTRIBUTE = "data-nf-anchor-scroll";
/** Attribute on the landed element while it is emphasized (motion.css). */
export declare const LANDING_ATTRIBUTE = "data-nf-landing";
/** Elements that are emphasized by default: headings, and anything marked data-nf-landing-target. */
export declare const LANDING_TARGETS = "h1, h2, h3, h4, h5, h6, [data-nf-landing-target]";
/** Longest anchor move that scrolls smoothly, in viewport heights. Farther = jump at once (only the landing moves). */
export declare const ANCHOR_SMOOTH_MAX_VIEWPORTS = 2;
/**
 * Whether a move of the page to `top` (document scroll position, px) scrolls smoothly: motion may run and the distance is
 * at most ANCHOR_SMOOTH_MAX_VIEWPORTS viewport heights. Pass the result to window.scrollTo's behavior.
 */
export declare function anchorScrollSmooth(top: number): boolean;
/** The element a "#id" (or "id") points to, or null. */
export declare function anchorTarget(hash: string): HTMLElement | null;
/**
 * Emphasizes `target` (element, or "#id") once the page's scroll has settled: sets data-nf-landing for one run of the
 * landing animation (motion.css). Nothing under prefers-reduced-motion or while motion is paused.
 * `selector`: only elements that match it (default LANDING_TARGETS; null = any element). A section (section / article /
 * aside) that does not match lands on its heading.
 */
export declare function landOnAnchor(target: Element | string | null, selector?: string | null): void;
export interface AnchorLandingOptions {
    /** Smooth scrolling to in-page links (scroll-behavior on <html>). Default: true. */
    smooth?: boolean;
    /** Emphasize the landed element. Default: true. */
    highlight?: boolean;
    /** Elements that are emphasized. Default: headings and [data-nf-landing-target]. null = any element. */
    selector?: string | null;
}
/**
 * In-page links of the document: smooth scroll (CSS scroll-behavior, only while motion may run; a jump beyond
 * ANCHOR_SMOOTH_MAX_VIEWPORTS) and a short emphasis of the landed heading. Follows clicks on same-page "#id" links and hashchange (back / forward).
 * Returns the cleanup.
 */
export declare function startAnchorLanding({ smooth, highlight, selector }?: AnchorLandingOptions): () => void;
