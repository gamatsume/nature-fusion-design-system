import { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
/** Ground of a layer: surface = the page, low = surface-container-low, container = surface-container. */
export type KasumiGround = 'surface' | 'low' | 'container';
/** Width of the column: text = a heading and a short text (--nf-kasumi-text-width), media = one picture (--nf-kasumi-media-width). */
export type KasumiWidth = 'text' | 'media';
/** Least height of a layer: screen = one screen (--nf-kasumi-layer-min-height), short = a text of a few lines
 * (--nf-kasumi-layer-short-min-height), fit = its content and padding only. */
export type KasumiSize = 'screen' | 'short' | 'fit';
export interface KasumiProps extends ComponentPropsWithoutRef<'div'> {
    /** KasumiLayer elements, one thing each. */
    children?: ReactNode;
    className?: string;
}
export type KasumiLayerProps<E extends ElementType = 'div'> = {
    /** Element to render. Default: div. */
    as?: E;
    /** Ground of the layer. Default: none (the ground of the page). */
    ground?: KasumiGround;
    /** Default: text. */
    width?: KasumiWidth;
    /** Default: screen. A picture takes a screen; a short text, less; plain information (hours, fees), its content. */
    size?: KasumiSize;
    className?: string;
    children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<E>, 'as' | 'className' | 'children'>;
/**
 * Kasumi (霞). For the Mist Theme; other Themes are not designed for it.
 * A column of layers (KasumiLayer). The mist follows the scroll: a child of a layer is in the mist (transparent,
 * blurred) while its top is below the bottom edge of the screen and clears step by step with the scroll position until
 * its top reaches 2/3 of the screen. The amount is --_mist on the child (1 = mist, 0 = clear; Kasumi.css).
 * Everything on the screen clears at once when the scrolling has stopped (4 × settle without movement), as soon as a
 * link has landed on an anchor, and at the end of the page; keyboard focus inside a layer clears that layer. A child with data-kasumi-plain is never in the mist.
 * prefers-reduced-motion, the page's motion pause, print and no JavaScript: every layer is clear from the start.
 */
export declare function Kasumi({ className, children, ...props }: KasumiProps): import('react').JSX.Element;
/** One layer of a Kasumi: one thing (a heading and a short text, or one picture). */
export declare function KasumiLayer<E extends ElementType = 'div'>({ as, ground, width, size, className, children, ...props }: KasumiLayerProps<E>): import('react').JSX.Element;
