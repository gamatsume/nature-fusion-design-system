import { ReactNode } from 'react';
/** Date as YYYY-MM-DD (local time). */
export declare const activityDateKey: (d: Date) => string;
/**
 * Days the grid shows: from the week start (weeks - 1) weeks before the week of `end`, through `end`.
 * Use it to count over exactly the visible days.
 */
export declare function activityRange(end: Date | string, weeks?: number, weekStart?: 0 | 1): {
    first: Date;
    last: Date;
    days: Date[];
};
/** Default step of a value: 0 for ≤ 0, else 1…levels in equal parts of max. */
export declare const activityLevel: (value: number, max: number, levels: number) => number;
export interface ActivityGridProps {
    /** Last day shown (Date or YYYY-MM-DD). Its week is the right-most column; later days stay blank. */
    end: Date | string;
    /** Number of weeks (columns). Default: 17. */
    weeks?: number;
    /** First day of the week: 0 = Sunday (default), 1 = Monday. */
    weekStart?: 0 | 1;
    /** Value per day, keyed YYYY-MM-DD. Days not listed = no record. 0 = recorded, none done. */
    values: Record<string, number>;
    /** Number of steps above 0. Default: 4. */
    levels?: number;
    /** Value of the darkest step. Default: the largest value (at least 1). */
    max?: number;
    /** Value → step (0…levels). Default: equal parts of max (activityLevel). */
    toLevel?: (value: number, max: number, levels: number) => number;
    /** Table name, e.g. 直近17週間の記録. */
    caption: ReactNode;
    hideCaption?: boolean;
    /** Screen reader summary after the caption. Default: period and days with a record. false = none. */
    summary?: ReactNode | false;
    /** Day marked as today (aria-current="date"). Default: none. */
    today?: Date | string;
    /** Month names above the columns. Default: true. */
    monthLabels?: boolean;
    /** Weekday names before the rows (always read by screen readers). Default: false. */
    weekdayLabels?: boolean;
    /** Legend under the grid (少ない〜多い, 記録なし). Default: true. */
    legend?: boolean;
    /** Legend words. Default: 少ない / 多い / 記録なし. */
    legendLabels?: {
        less?: string;
        more?: string;
        none?: string;
    };
    /** Value as text (screen readers, title). Default: the number; no record = 記録なし. */
    formatValue?: (value: number | null, date: Date) => string;
    /** Days with a record become buttons; called with YYYY-MM-DD and the value. Keyboard: arrows (APG Grid). */
    onPick?: (date: string, value: number) => void;
    /** Selected day (YYYY-MM-DD): aria-selected, focused first. With onPick. */
    selected?: string;
    /** Called when focus moves to a pickable day (arrow keys, Tab, click), before Enter / Space picks it (preview). */
    onFocusDay?: (date: string, value: number) => void;
    /** Name of the scroll area when the weeks do not fit (without onPick). Default: {caption の文字}（横にスクロール）. */
    scrollLabel?: string;
    className?: string;
}
/** Days in weeks × weekdays (e.g. 17 × 7). Each day's value as a step of --nf-color-data-fill. */
export declare function ActivityGrid({ end, weeks, weekStart, values, levels, max, toLevel, caption, hideCaption, summary, today, monthLabels, weekdayLabels, legend, legendLabels, formatValue, onPick, selected, onFocusDay, scrollLabel, className, }: ActivityGridProps): import('react').JSX.Element;
