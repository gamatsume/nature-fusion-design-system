import { ReactNode } from 'react';
import { Rhythm } from '../_shared/rhythm';
export type { Rhythm };
export interface StackProps {
    /** The relation of the children to each other: tight (one unit) / group (same level) / lead (page heading → body) / section (large units). Default: group. The theme decides the space (--nf-rhythm-*). */
    gap?: Rhythm;
    /** Element. ul / ol drop the list marks. Default: div. */
    as?: 'div' | 'section' | 'article' | 'main' | 'ul' | 'ol';
    children?: ReactNode;
    className?: string;
}
/**
 * Places its children one under another, apart by the relation they have (gap).
 * The children keep no outer space of their own: the container decides it.
 */
export declare function Stack({ gap, as: Tag, children, className }: StackProps): import('react').JSX.Element;
