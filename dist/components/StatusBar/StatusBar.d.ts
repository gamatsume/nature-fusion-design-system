import { ReactNode } from 'react';
export type StatusTone = 'neutral' | 'success' | 'warning' | 'error';
export interface StatusBarProps {
    /** `<StatusItem />`s. */
    children: ReactNode;
    /** Accessible name of the list of items. Default: 状態. */
    label?: string;
    /** Changes are read aloud (role="status", polite). For a row whose values change while the page is open. Default: false. */
    live?: boolean;
    /** At the end of the row (notes, links). Not part of the list. */
    end?: ReactNode;
    className?: string;
}
/** Moss only. One row of status items; it wraps when they do not fit. */
export declare function StatusBar({ children, label, live, end, className }: StatusBarProps): import('react').JSX.Element;
export interface StatusItemProps {
    /** Name of the value, e.g. 最終更新. Shown quieter, before the value. */
    label?: ReactNode;
    /** The value. */
    children: ReactNode;
    /** A dot before the item. The words carry the meaning; the color only repeats it. Default: none. */
    tone?: StatusTone;
    className?: string;
}
/** One item of StatusBar: label + value. */
export declare function StatusItem({ label, children, tone, className }: StatusItemProps): import('react').JSX.Element;
