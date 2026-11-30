import { ReactNode } from 'react';
export type DateLevel = 'full' | 'part' | 'zero';
/** none = a past day (or today) without a record; future = after `today`, without a record. */
type LevelOrNone = DateLevel | 'none' | 'future';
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
    /**
     * Days with a record (not none) become buttons; called with the day of the month.
     * Keyboard: one Tab stop (selectedDay → today → first pickable day); arrows move between pickable days.
     */
    onPickDay?: (day: number) => void;
    /** Day of the month shown as selected (aria-selected) and focused first. With onPickDay. */
    selectedDay?: number;
    /**
     * Called when focus moves to a pickable day (arrow keys, Tab, click), before Enter / Space picks it.
     * For a preview of the focused day; onPickDay stays the confirmation.
     */
    onFocusDay?: (day: number) => void;
    /** Accessible name (and title) of a pickable day. Default: {month}月{day}日 {level name} (today: 今日). */
    dayLabel?: (day: number, level: DateLevel) => string;
    className?: string;
}
/** Month calendar: each day full / part / zero / none. With onPickDay, days with a record are buttons. */
export declare function DateGrid({ year, month, values, caption, hideCaption, weekStart, today, levelLabels, legend, onPickDay, selectedDay, onFocusDay, dayLabel, className, }: DateGridProps): import('react').JSX.Element;
export {};
