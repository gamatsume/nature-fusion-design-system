import { CSSProperties, ReactNode } from 'react';
export interface MediaProps {
    /** Image URL. Without src and children: placeholder. */
    src?: string;
    /** Alternative text of the image. "" = decorative. */
    alt?: string;
    /** Own media instead of <img> (picture, video, svg). Fills the frame. */
    children?: ReactNode;
    /** Shown when there is no src and no children (e.g. an illustration). Default: the container color. */
    placeholder?: ReactNode;
    /** CSS aspect-ratio of the frame, e.g. "16 / 9". Default: the image's own; placeholder 4 / 3. */
    ratio?: string;
    /** How the media fills the frame. Default: cover. */
    fit?: 'cover' | 'contain';
    /** object-position, e.g. "50% 100%". Default: center. */
    position?: string;
    /** Text under the media (figcaption). */
    caption?: ReactNode;
    /** below (default): under the frame. overlay: a small label on the frame (captionPosition). */
    captionPlacement?: 'below' | 'overlay';
    /** Corner of the overlay caption. Default: bottom-end. */
    captionPosition?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
    /** Fills its parent (width and height 100%; the ratio is ignored). For slots and backdrops of a set size. */
    fill?: boolean;
    /** Accessible name of a placeholder or own media read as one image (role="img"). */
    label?: string;
    /** Hides the whole figure from assistive technology (decoration). */
    decorative?: boolean;
    /** From pc: edge to edge of the screen (100vw; or --nf-bleed-width). Put it where its parent is centred on the screen (in .nf-container). No rounded corners while it bleeds. */
    bleed?: boolean;
    /** Rounded corners (shape: corner-m). */
    rounded?: boolean;
    /** img loading. Default: lazy. */
    loading?: 'lazy' | 'eager';
    className?: string;
    style?: CSSProperties;
}
/** Figure: image (or placeholder) in a frame of a fixed ratio, with an optional caption. */
export declare function Media({ src, alt, children, placeholder, ratio, fit, position, caption, captionPlacement, captionPosition, fill, label, decorative, rounded, bleed, loading, className, style, }: MediaProps): import('react').JSX.Element;
