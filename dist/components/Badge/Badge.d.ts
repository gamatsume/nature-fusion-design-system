import { ReactNode } from 'react';
export type BadgeTone = 'neutral' | 'accent' | 'error' | 'warning';
export interface BadgeProps {
    /** neutral: counts, days left. accent: new / done. error: overdue. warning: due soon. Default: neutral. */
    tone?: BadgeTone;
    /** soft (filled container) or outline. Default: soft. */
    variant?: 'soft' | 'outline';
    children: ReactNode;
    className?: string;
}
/** Small round piece: count, days left, state. */
export declare function Badge({ tone, variant, children, className }: BadgeProps): import('react').JSX.Element;
export interface TagProps {
    /** Key shown before the value (e.g. 状態). */
    label?: ReactNode;
    children: ReactNode;
    className?: string;
}
/** Property chip: optional key + value. */
export declare function Tag({ label, children, className }: TagProps): import('react').JSX.Element;
