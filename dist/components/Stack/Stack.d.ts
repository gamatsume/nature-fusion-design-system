import { ReactNode } from 'react';
import { Axis } from '../_shared/axis';
import { Rhythm } from '../_shared/rhythm';
export type { Rhythm, Axis };
export interface StackProps {
    /** The relation of the children to each other: tight (one unit) / group (same level) / lead (page heading → body) / section (large units). Default: group. The theme decides the space (--nf-rhythm-*). */
    gap?: Rhythm;
    /** Axis the stack starts on. offset = after the theme's offset columns (--nf-grid-offset; 0 below pc). Default: start. */
    axis?: Axis;
    /** Element. ul / ol drop the list marks. Default: div. */
    as?: 'div' | 'section' | 'article' | 'main' | 'ul' | 'ol';
    children?: ReactNode;
    className?: string;
}
/**
 * Places its children one under another, apart by the relation they have (gap).
 * The children keep no outer space of their own: the container decides it.
 */
export declare function Stack({ gap, axis, as: Tag, children, className }: StackProps): import('react').JSX.Element;
