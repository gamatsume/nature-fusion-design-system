import { RefObject } from 'react';
/** The whole box (with its scroll-margin) has room in every scroller around it. */
export declare function fits(el: HTMLElement): boolean;
/**
 * Tab into a multi-line field: the browser brings the caret into view, not the box, so the rest of the box (and its focus
 * ring) can stay off the screen, and scroll-margin does not reach it (Codex N-014). After the browser's own scroll this
 * scrolls the least that shows the whole box. Only for a focus moved by the Tab key: not for a click, a tap, focus() or
 * typing. A box taller than the screen is left as the browser placed it (the caret stays in view).
 * Tab from outside the document (the page around an iframe, the browser's own bar): that keydown is not sent here, but the
 * window gets the focus and then the keyup of Tab. The scroll waits for it; the outer document is not read.
 */
export declare function useRevealOnTab(ref: RefObject<HTMLElement | null>): void;
