import { ReactNode } from 'react';
export interface StatGroupProps {
    children: ReactNode;
    className?: string;
}
/** Row of Stats (<dl>). */
export declare function StatGroup({ children, className }: StatGroupProps): import('react').JSX.Element;
export interface StatProps {
    label: ReactNode;
    value: ReactNode;
    /** After the value, smaller: %, 日, 件. */
    unit?: ReactNode;
    /** Under the value: change, comparison. */
    note?: ReactNode;
    /** 0–1: a thin meter under the value (rate, progress). */
    meter?: number;
    /** s: inline label + value (lists). m: value large. Default: m. */
    size?: 's' | 'm';
    className?: string;
}
/** A number and its name. Use inside StatGroup. */
export declare function Stat({ label, value, unit, note, meter, size, className }: StatProps): import('react').JSX.Element;
