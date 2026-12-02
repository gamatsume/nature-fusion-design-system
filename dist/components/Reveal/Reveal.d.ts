import { ComponentPropsWithoutRef, ElementType, RefObject } from 'react';
/** Ref for a container: every .nf-reveal element inside it appears on scroll (one observer for all). */
export declare function useReveal<T extends HTMLElement>(): RefObject<T | null>;
export type RevealProps<E extends ElementType = 'div'> = {
    /** Element to render. Default: div. */
    as?: E;
    className?: string;
    /** Position in a staggered group (0 = no delay). Each step delays by Motion `shimmer` ÷ 3, at most 5 steps. */
    stagger?: number;
} & Omit<ComponentPropsWithoutRef<E>, 'as' | 'className'>;
/**
 * Rises into view (motion: surface) the first time it scrolls into view. prefers-reduced-motion, the page's motion pause
 * (<html data-motion="paused">), no JavaScript, or no IntersectionObserver: shown at once, without the stagger delay.
 */
export declare function Reveal<E extends ElementType = 'div'>({ as, className, stagger, style, ...props }: RevealProps<E>): import('react').JSX.Element;
