import { ReactNode } from 'react';
import { Axis } from '../_shared/axis';
import { Rhythm } from '../_shared/rhythm';
export interface ProseProps {
    /** Rendered HTML (e.g. Markdown output). */
    children: ReactNode;
    /** Space between text and an image (before and after it), by relation (--nf-rhythm-*). Unset: the paragraph space. Class: data-text-media. */
    textMediaGap?: Rhythm;
    /** Space between images one after another, by relation. Unset: the paragraph space. Class: data-media-gap. */
    mediaGap?: Rhythm;
    /** Text keeps to the reading width (--nf-prose-measure); images keep the full width of the Prose (up to their own size), wider than the text. Class: data-measure. */
    measure?: boolean;
    /** Where the text starts on a wide screen. offset: text on the second axis (after the theme's offset columns, --nf-grid-offset), headings and images from column 1; an image right after an image moves to the second axis. Below pc: start. Default: start. Attribute: data-axis. */
    axis?: Axis;
    /** From pc: images edge to edge of the screen: first = the first image only, all = every image. Put the Prose in .nf-container (its parent centred on the screen). Attribute: data-bleed. One image in HTML: class nf-bleed on its block. */
    bleed?: 'first' | 'all';
    className?: string;
}
/**
 * Body text styles for rendered Markdown / HTML: headings, lists, links, code, quotes, tables, images. Same as class .nf-prose.
 * An image = a direct child that is an image block: <p> whose elements are only images (Markdown), .nf-prose-media, <figure>, <picture>, <img>, <video>.
 */
export declare function Prose({ children, textMediaGap, mediaGap, measure, axis, bleed, className }: ProseProps): import('react').JSX.Element;
