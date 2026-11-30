import { ReactNode } from 'react';
export interface ChecklistProps {
    children: ReactNode;
    className?: string;
}
/** List of ChecklistItem (display only). */
export declare function Checklist({ children, className }: ChecklistProps): import('react').JSX.Element;
export interface ChecklistItemProps {
    done?: boolean;
    children: ReactNode;
    /** Right end: due date, Badge. */
    meta?: ReactNode;
    /** Screen-reader text for the state. Default: 完了 / 未完了. */
    doneLabel?: string;
    todoLabel?: string;
    className?: string;
}
/** A task row: check mark (done) or dot, text, meta. Display only (an input = Checkbox). */
export declare function ChecklistItem({ done, children, meta, doneLabel, todoLabel, className }: ChecklistItemProps): import('react').JSX.Element;
