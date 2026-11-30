import { ReactNode } from 'react';
export interface MetaLineProps {
    /** Pieces joined by the separator. Empty pieces are skipped. */
    children: ReactNode;
    /** Default: ・ */
    separator?: ReactNode;
    className?: string;
}
/** One quiet line of metadata: source・date・author. */
export declare function MetaLine({ children, separator, className }: MetaLineProps): import('react').JSX.Element | null;
