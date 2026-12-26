/** primary = the usual event, error = a deadline, neutral = a minor one (on-surface-variant). */
export type CalendarTone = 'primary' | 'error' | 'neutral';
export interface CalendarEvent {
    /** Read with the day (accessible name and title). */
    label: string;
    /** Color of the dot. Default: primary. */
    tone?: CalendarTone;
}
/** A range of days, both ends included (start ≤ end). */
export interface CalendarRange {
    start: Date;
    end: Date;
}
export interface CalendarLabels {
    previousMonth: string;
    nextMonth: string;
    today: string;
    /** Added to the name of today's cell. */
    todayMark: string;
    /** Added to the name of a day that cannot be picked. */
    unavailable: string;
    /** Added to the name of a day with events, e.g. 予定2件：水やり、剪定. */
    events: (count: number, labels: string[]) => string;
    /** With a legend: in place of events, the count per legend name, e.g. 予定1件、期限1件：見積もり、道具の手入れ. A day with an event whose tone has no legend name uses events. */
    eventsByTone: (counts: {
        name: string;
        count: number;
    }[], labels: string[]) => string;
    /** Range: names of the two ends. */
    rangeStart: string;
    rangeEnd: string;
    /** Range: announced after the first day is picked. */
    pickEnd: string;
    /** Name of the legend list (legend prop). */
    legend: string;
}
export interface CalendarDayInfo {
    today: boolean;
    selected: boolean;
    unavailable: boolean;
    events: CalendarEvent[];
}
interface CalendarBaseProps {
    /** Shown month (any day of it). Controlled; with onMonthChange. */
    month?: Date;
    /** First shown month when uncontrolled. Default: the month of the value, else of today. */
    defaultMonth?: Date;
    onMonthChange?: (month: Date) => void;
    /** Today (aria-current="date", the 今日 button). Default: the current date. Pass it with SSR. */
    today?: Date;
    /** Earliest / latest day that can be picked and reached. */
    min?: Date;
    max?: Date;
    /** Days that cannot be picked (still reachable with the keyboard; aria-disabled). */
    disabledDates?: Date[] | ((date: Date) => boolean);
    /** First day of the week: 0 = Sunday (default), 1 = Monday. */
    weekStart?: 0 | 1;
    /** BCP 47 locale for the month and weekday names (Intl). Default: ja. */
    locale?: string;
    /** Events per day, keyed by calendarDateKey(date) (YYYY-MM-DD, local time). */
    events?: Record<string, CalendarEvent[]>;
    /** dots: one dot per event (up to 3, tone colors). count: the number of events in a badge. Default: dots. */
    eventDisplay?: 'dots' | 'count';
    /**
     * Legend of the dot colors under the grid: the name of each tone, e.g. { primary: '予定', error: '期限' }.
     * Only the tones given are listed. Default: none.
     */
    legend?: Partial<Record<CalendarTone, string>>;
    /** The 今日 button in the header. Default: true. */
    todayButton?: boolean;
    /**
     * false: no header row (month name and ‹ 今日 ›). The month name still names the grid (visually hidden).
     * For a month control outside, e.g. a Pager in a Panel's actions, with month / onMonthChange. Default: true.
     */
    header?: boolean;
    /** Texts for screen readers and buttons. Default: Japanese. */
    labels?: Partial<CalendarLabels>;
    /** Accessible name of a day. Default: the full date (Intl) + 今日 / range end / 予定 / 選べない日. */
    dayLabel?: (date: Date, info: CalendarDayInfo) => string;
    /** Called when focus moves to a day (keyboard, click). */
    onFocusDate?: (date: Date) => void;
    /**
     * id of a day's button, e.g. (date) => `stay-${calendarDateKey(date)}`: an ErrorSummary link can lead to that day.
     * Only the days of the shown month are in the page: show the day's month (month / onMonthChange) before the link is used.
     */
    dayId?: (date: Date) => string | undefined;
    /** Name of the whole calendar (group), e.g. 予定のカレンダー. */
    'aria-label'?: string;
    className?: string;
}
export interface CalendarSingleProps extends CalendarBaseProps {
    mode?: 'single';
    value?: Date | null;
    defaultValue?: Date | null;
    onValueChange?: (value: Date) => void;
}
export interface CalendarRangeProps extends CalendarBaseProps {
    /** range: the first pick sets the start, the second the end (either order). Esc cancels the first pick. */
    mode: 'range';
    value?: CalendarRange | null;
    defaultValue?: CalendarRange | null;
    /** Called when both ends are picked. */
    onValueChange?: (value: CalendarRange) => void;
}
export type CalendarProps = CalendarSingleProps | CalendarRangeProps;
/** YYYY-MM-DD in local time: the key of `events`. */
export declare const calendarDateKey: (d: Date) => string;
/** Month grid to pick a day or a range; events as dots or counts. APG Grid keys, one Tab stop. */
export declare function Calendar(props: CalendarProps): import('react').JSX.Element;
export {};
