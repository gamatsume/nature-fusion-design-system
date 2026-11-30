import { ReactNode } from 'react';
export type CarouselVariant = 'standard';
declare module '../../themes/defineTheme' {
    interface ThemeComponentVariants {
        Carousel: CarouselVariant;
    }
}
export interface CarouselProps {
    /** Default: the theme's default (standard). */
    variant?: CarouselVariant;
    /** Accessible name of the carousel. */
    label: string;
    /** One child = one slide. */
    children: ReactNode;
    /** Current slide (0-based), controlled. */
    index?: number;
    defaultIndex?: number;
    onIndexChange?: (index: number) => void;
    prevLabel?: string;
    nextLabel?: string;
    className?: string;
}
/** One slide at a time, previous / next buttons, no auto-rotation (WAI-ARIA APG Carousel). */
export declare function Carousel({ variant, label, children, index, defaultIndex, onIndexChange, prevLabel, nextLabel, className, }: CarouselProps): import('react').JSX.Element;
