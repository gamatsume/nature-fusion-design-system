/**
 * While the text of `target(el)` is cut (ellipsis / line-clamp), el gets title = the full text; otherwise none.
 * A title the element already had is left alone.
 */
export declare function useOverflowTitle(el: HTMLElement | null, target?: (el: HTMLElement) => Element | null, deps?: unknown[]): void;
