export interface AnchorSpyOptions {
    /** Line that decides the current section, as a fraction of the viewport height from the top. Default: 0.25. */
    line?: number;
    /** Before the first target reaches the line: 'none' = undefined, 'first' = the first id. Default: 'none'. */
    before?: 'none' | 'first';
    /** At the end of the page, the last id is current even if it never reaches the line. Default: true. */
    lastAtEnd?: boolean;
}
/**
 * The id of the current section: the last target (element with that id) whose top is at or above the line.
 * IntersectionObserver on the band above the line, checked again when scrolling ends.
 */
export declare function useAnchorSpy(ids: readonly string[], { line, before, lastAtEnd }?: AnchorSpyOptions): string | undefined;
