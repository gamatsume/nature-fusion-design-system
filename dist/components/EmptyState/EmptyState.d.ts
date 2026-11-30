import { ReactNode } from 'react';
export interface EmptyStateProps {
    /** inline: one quiet line (inside a Panel). block: centred with room for a description and an action. */
    size?: 'inline' | 'block';
    /** The message, e.g. 予定なし. */
    children: ReactNode;
    /** block only: a second line. */
    description?: ReactNode;
    /** block only: a button or link. */
    action?: ReactNode;
    className?: string;
}
/** "Nothing here" message. */
export declare function EmptyState({ size, children, description, action, className }: EmptyStateProps): import('react').JSX.Element;
