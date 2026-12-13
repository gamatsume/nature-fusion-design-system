import { CSSProperties, ElementType } from 'react';
/** A range of the word's place on the screen: 0 = the bottom edge, 1 = the top edge. */
export type UtakataRange = readonly [start: number, end: number];
/** scroll = each word follows its place on the screen. rise = the words form with the ancestor's --nf-rise (riseOnView). */
export type UtakataDrive = 'scroll' | 'rise';
/** none = the page sets the size. width = from 768px, one line as wide as Utakata; below, words wrap at --nf-utakata-fit-compact-size. */
export type UtakataFit = 'none' | 'width';
export interface UtakataProps {
    /** The sentence. Split into words at spaces; the whole sentence is read aloud once. */
    text: string;
    /** Element to render. Default: p. */
    as?: ElementType;
    /** What moves the words. Default: scroll. */
    drive?: UtakataDrive;
    /** Size to the width. Default: none. */
    fit?: UtakataFit;
    /** Largest blur, as a share of the font size. Default: --nf-utakata-blur (0.18em); rise: --nf-utakata-rise-blur (0.09em). */
    blur?: number;
    /** How far a word rises while it forms and while it melts, as a share of the font size. Default: --nf-utakata-drift (0.25em); rise: --nf-utakata-rise-drift (0.15em). */
    drift?: number;
    /** Where a word forms (melted → sharp). scroll only. Default: [0.05, 0.35]. */
    appear?: UtakataRange;
    /** Where a word melts away upward. false = it stays once formed. scroll only. Default: [0.68, 0.95]. */
    vanish?: UtakataRange | false;
    /** Lead of the first word over the last one in a line, as a share of the screen height. scroll only. Default: 0.08. */
    stagger?: number;
    /** rise only: once formed, the words keep melting and forming again, slowly (the left one a little ahead). Runs only while in view. Default: false. */
    tide?: boolean;
    /** tide: one cycle in seconds (formed, melting and sinking, melted, rising and forming). Default: `current` × 30 (Ocean 12s). */
    tideDuration?: number;
    /**
     * rise only: the sentence flows sideways without end, repeated with no break; the edges of the screen cut it
     * (as wide as the screen, or --nf-bleed-width, where the parent is centred on it). One line; `fit` is not used. Runs only while in view. Default: false.
     */
    flow?: boolean;
    /** flow: speed in font sizes (em) per second. Default: 0.8. */
    flowSpeed?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * Utakata (うたかた): a sentence whose words gather out of a blur into letters as they rise into view, and melt away
 * upward near the top. Tied to scrolling; each word follows its own place on the screen, the left one a little ahead.
 * drive="rise": the words form instead with the ancestor's light, --nf-rise (riseOnView), in CSS; the left one a little ahead.
 * tide (rise only): once formed, the words keep melting and forming again.
 * flow (rise only): the sentence flows sideways without end, cut by the edges of the screen.
 * prefers-reduced-motion, the page's motion pause (or data-motion="paused" on an ancestor), or no JavaScript: the sentence stays
 * sharp and still.
 */
export declare function Utakata({ text, as, drive, fit, blur, drift, appear, vanish, stagger, tide, tideDuration, flow, flowSpeed, className, style, }: UtakataProps): import('react').JSX.Element;
