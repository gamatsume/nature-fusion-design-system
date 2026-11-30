import { ReactNode } from 'react';
export type DateLevel = 'full' | 'part' | 'zero';
type LevelOrNone = DateLevel | 'none';
export interface DateGridProps {
    year: number;
    /** 1–12. */
    month: number;
    /** Level per day of the month (1–31). Days not listed = none. */
    values: Partial<Record<number, DateLevel>>;
    /** Table name, e.g. 11月の記録. */
    caption: ReactNode;
    hideCaption?: boolean;
    /** First day of the week: 0 = Sunday (default), 1 = Monday. */
    weekStart?: 0 | 1;
    /** Day of the month marked as today (aria-current="date"). */
    today?: number;
    /** Names of the levels (legend and screen readers). */
    levelLabels?: Partial<Record<LevelOrNone, string>>;
    /** Legend under the grid. Default: true. */
    legend?: boolean;
    className?: string;
}
/** Month calendar: each day full / part / zero / none. */
export declare function DateGrid({ year, month, values, caption, hideCaption, weekStart, today, levelLabels, legend, className }: DateGridProps): import('react').JSX.Element;
export {};
