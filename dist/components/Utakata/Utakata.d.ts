import { CSSProperties, ElementType } from 'react';
/** A range of the word's place on the screen: 0 = the bottom edge, 1 = the top edge. */
export type UtakataRange = readonly [start: number, end: number];
export interface UtakataProps {
    /** The sentence. Split into words at spaces; the whole sentence is read aloud once. */
    text: string;
    /** Element to render. Default: p. */
    as?: ElementType;
    /** Largest blur, as a share of the font size. Default: --nf-utakata-blur (0.18em). */
    blur?: number;
    /** How far a word rises while it forms and while it melts, as a share of the font size. Default: --nf-utakata-drift (0.25em). */
    drift?: number;
    /** Where a word forms (melted → sharp). Default: [0.05, 0.35]. */
    appear?: UtakataRange;
    /** Where a word melts away upward. false = it stays once formed. Default: [0.68, 0.95]. */
    vanish?: UtakataRange | false;
    /** Lead of the first word over the last one in a line, as a share of the screen height. Default: 0.08. */
    stagger?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * Utakata (うたかた): a sentence whose words gather out of a blur into letters as they rise into view, and melt away
 * upward near the top. Tied to scrolling; each word follows its own place on the screen, the left one a little ahead.
 * prefers-reduced-motion, the page's motion pause (or data-motion="paused" on an ancestor), or no JavaScript: the sentence stays
 * sharp and still.
 */
export declare function Utakata({ text, as, blur, drift, appear, vanish, stagger, className, style, }: UtakataProps): import('react').JSX.Element;
