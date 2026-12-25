'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { ChevronLeftIcon, ChevronRightIcon } from '../../icons';
import '../_shared/shared.css';
import './Calendar.css';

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
  eventsByTone: (counts: { name: string; count: number }[], labels: string[]) => string;
  /** Range: names of the two ends. */
  rangeStart: string;
  rangeEnd: string;
  /** Range: announced after the first day is picked. */
  pickEnd: string;
  /** Name of the legend list (legend prop). */
  legend: string;
}

const JA_LABELS: CalendarLabels = {
  previousMonth: '前の月',
  nextMonth: '次の月',
  today: '今日',
  todayMark: '今日',
  unavailable: '選べない日',
  events: (n, labels) => `予定${n}件：${labels.join('、')}`,
  eventsByTone: (counts, labels) => `${counts.map((c) => `${c.name}${c.count}件`).join('、')}：${labels.join('、')}`,
  rangeStart: '開始日',
  rangeEnd: '終了日',
  pickEnd: '終了日を選ぶ（Esc で取り消し）',
  legend: '凡例',
};

/** Order of the tones in the legend and in a day's name. */
const legendTones = ['primary', 'error', 'neutral'] as const;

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

/* ---------- dates (local time, no library) ---------- */

const pad = (n: number) => String(n).padStart(2, '0');
/** YYYY-MM-DD in local time: the key of `events`. */
export const calendarDateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const daysIn = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const addMonths = (d: Date, n: number) => {
  const y = d.getFullYear();
  const m = d.getMonth() + n;
  return new Date(y, m, Math.min(d.getDate(), daysIn(y, m)));
};
const firstOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const cmp = (a: Date, b: Date) => day0(a).getTime() - day0(b).getTime();
const clamp = (d: Date, min?: Date, max?: Date) => (min && cmp(d, min) < 0 ? day0(min) : max && cmp(d, max) > 0 ? day0(max) : d);

const toRange = (mode: 'single' | 'range', v: Date | CalendarRange | null | undefined): CalendarRange | null => {
  if (!v) return null;
  if (mode === 'single') return v instanceof Date ? { start: day0(v), end: day0(v) } : null;
  return v instanceof Date ? null : { start: day0(v.start), end: day0(v.end) };
};

/** Month grid to pick a day or a range; events as dots or counts. APG Grid keys, one Tab stop. */
export function Calendar(props: CalendarProps) {
  const {
    month: monthProp,
    defaultMonth,
    onMonthChange,
    today: todayProp,
    min,
    max,
    disabledDates,
    weekStart = 0,
    locale = 'ja',
    events,
    eventDisplay = 'dots',
    legend,
    todayButton = true,
    header = true,
    labels: labelsProp,
    dayLabel,
    onFocusDate,
    dayId,
    'aria-label': ariaLabel,
    className,
  } = props;
  const mode = props.mode ?? 'single';
  const labels = { ...JA_LABELS, ...labelsProp };
  const titleId = useId();
  const [now] = useState(() => new Date());
  const today = day0(todayProp ?? now);

  // value: controlled (value !== undefined) or internal
  const controlled = props.value !== undefined;
  const [inner, setInner] = useState<CalendarRange | null>(() => toRange(mode, props.defaultValue));
  const selection = controlled ? toRange(mode, props.value) : inner;

  // shown month: controlled or internal
  const [innerMonth, setInnerMonth] = useState(() => firstOfMonth(clamp(defaultMonth ?? selection?.start ?? today, min, max)));
  const month = monthProp ? firstOfMonth(monthProp) : innerMonth;
  const setMonth = (d: Date) => {
    const next = firstOfMonth(d);
    if (sameMonth(next, month)) return;
    if (!monthProp) setInnerMonth(next);
    onMonthChange?.(next);
    // the days enter from the side of the button: next = from the right, previous = from the left
    setAnimate(cmp(next, month) > 0 ? 'next' : 'previous');
  };
  const [animate, setAnimate] = useState<'next' | 'previous' | null>(null);

  // range: the first picked day while the second is pending; preview = hovered / focused day
  const [anchor, setAnchor] = useState<Date | null>(null);
  const [preview, setPreview] = useState<Date | null>(null);

  // focus target (roving tabindex): the last focused day, kept inside the shown month
  const [focused, setFocused] = useState<Date | null>(null);
  const focusNext = useRef(false);
  const cells = useRef(new Map<string, HTMLButtonElement>());

  const disabledSet = useMemo(() => (Array.isArray(disabledDates) ? new Set(disabledDates.map(calendarDateKey)) : null), [disabledDates]);
  const outOfRange = (d: Date) => (!!min && cmp(d, min) < 0) || (!!max && cmp(d, max) > 0);
  const unavailable = (d: Date) =>
    outOfRange(d) || (disabledSet ? disabledSet.has(calendarDateKey(d)) : typeof disabledDates === 'function' ? disabledDates(d) : false);

  const year = month.getFullYear();
  const m = month.getMonth();
  const count = daysIn(year, m);
  const lead = (month.getDay() - weekStart + 7) % 7;
  // always 6 weeks
  const cellsOf = Array.from({ length: 42 }, (_, i) => (i >= lead && i < lead + count ? new Date(year, m, i - lead + 1) : null));

  // the Tab stop: focused (if shown) → pending range start → selection start → today → first reachable day of the month
  const inMonth = (d: Date | null | undefined): d is Date => !!d && sameMonth(d, month) && !outOfRange(d);
  const firstReachable = cellsOf.find((d) => d && !outOfRange(d)) ?? null;
  const tabStop = [focused, anchor, selection?.start, today].find(inMonth) ?? firstReachable;

  useEffect(() => {
    if (!focusNext.current || !tabStop) return;
    focusNext.current = false;
    cells.current.get(calendarDateKey(tabStop))?.focus();
  });

  const moveFocus = (target: Date) => {
    const t = clamp(target, min, max);
    if (!sameMonth(t, month)) setMonth(t);
    setFocused(t);
    if (anchor) setPreview(t);
    focusNext.current = true;
  };

  const pick = (d: Date) => {
    if (unavailable(d)) return;
    if (mode === 'single') {
      if (!controlled) setInner({ start: d, end: d });
      (props as CalendarSingleProps).onValueChange?.(d);
      return;
    }
    if (!anchor) {
      setAnchor(d);
      setPreview(d);
      return;
    }
    const range = cmp(anchor, d) <= 0 ? { start: anchor, end: d } : { start: d, end: anchor };
    setAnchor(null);
    setPreview(null);
    if (!controlled) setInner(range);
    (props as CalendarRangeProps).onValueChange?.(range);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, d: Date) => {
    const weekFirst = addDays(d, -((d.getDay() - weekStart + 7) % 7));
    let target: Date | null = null;
    switch (e.key) {
      case 'ArrowLeft':
        target = addDays(d, -1);
        break;
      case 'ArrowRight':
        target = addDays(d, 1);
        break;
      case 'ArrowUp':
        target = addDays(d, -7);
        break;
      case 'ArrowDown':
        target = addDays(d, 7);
        break;
      case 'PageUp':
        target = addMonths(d, e.shiftKey ? -12 : -1);
        break;
      case 'PageDown':
        target = addMonths(d, e.shiftKey ? 12 : 1);
        break;
      case 'Home':
        target = weekFirst;
        break;
      case 'End':
        target = addDays(weekFirst, 6);
        break;
      case 'Escape':
        if (!anchor) return;
        setAnchor(null);
        setPreview(null);
        e.preventDefault();
        // only while a range is pending: the Esc stays here (a Dialog / Sheet around does not close)
        e.stopPropagation();
        return;
      default:
        return;
    }
    e.preventDefault();
    moveFocus(target);
  };

  // the shown range: the selection, or anchor → preview while the end is pending
  const pending = anchor ? (cmp(anchor, preview ?? anchor) <= 0 ? { start: anchor, end: preview ?? anchor } : { start: preview!, end: anchor }) : null;
  const shown = pending ?? selection;

  const monthTitle = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long' }).format(month);
  const fullDate = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
  const dayNumber = new Intl.NumberFormat(locale);
  // weekday heads: 2026-11-01 is a Sunday
  const heads = Array.from({ length: 7 }, (_, i) => new Date(2026, 10, 1 + ((i + weekStart) % 7)));
  const narrow = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
  const long = new Intl.DateTimeFormat(locale, { weekday: 'long' });

  const prevMonth = addMonths(month, -1);
  const nextMonth = addMonths(month, 1);
  const prevDisabled = !!min && cmp(new Date(year, m, 0), min) < 0;
  const nextDisabled = !!max && cmp(new Date(year, m + 1, 1), max) > 0;
  const todayDisabled = outOfRange(today);

  return (
    <div className={cx('nf-calendar', className)} role="group" aria-label={ariaLabel} data-mode={mode} data-event-display={eventDisplay}>
      {!header && (
        <div className="nf-visually-hidden" id={titleId}>
          {monthTitle}
        </div>
      )}
      {header && (
        <div className="nf-calendar__header">
          <div className="nf-calendar__title" id={titleId} aria-live="polite">
            {monthTitle}
          </div>
          <div className="nf-calendar__nav">
            {/* at the ends: aria-disabled (not disabled) so focus stays on the button */}
            <button
              type="button"
              className="nf-calendar__step"
              aria-label={labels.previousMonth}
              aria-disabled={prevDisabled || undefined}
              onClick={() => !prevDisabled && setMonth(prevMonth)}
            >
              <ChevronLeftIcon />
            </button>
            {todayButton && (
              <button
                type="button"
                className="nf-calendar__today"
                aria-disabled={todayDisabled || undefined}
                onClick={() => {
                  if (todayDisabled) return;
                  setMonth(today);
                  setFocused(today);
                }}
              >
                {labels.today}
              </button>
            )}
            <button
              type="button"
              className="nf-calendar__step"
              aria-label={labels.nextMonth}
              aria-disabled={nextDisabled || undefined}
              onClick={() => !nextDisabled && setMonth(nextMonth)}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      )}
      <table className="nf-calendar__grid" role="grid" aria-labelledby={titleId} aria-multiselectable={mode === 'range' || undefined}>
        <thead>
          <tr>
            {heads.map((h) => (
              <th key={h.getDay()} scope="col" abbr={long.format(h)}>
                {narrow.format(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody key={calendarDateKey(month)} data-animate={animate ?? undefined}>
          {Array.from({ length: 6 }, (_, w) => (
            <tr key={w}>
              {cellsOf.slice(w * 7, w * 7 + 7).map((d, c) => {
                if (!d) return <td key={c} />;
                const key = calendarDateKey(d);
                const isToday = cmp(d, today) === 0;
                const off = unavailable(d);
                const dayEvents = events?.[key] ?? [];
                const inShown = !!shown && cmp(d, shown.start) >= 0 && cmp(d, shown.end) <= 0;
                const isStart = !!shown && cmp(d, shown.start) === 0;
                const isEnd = !!shown && cmp(d, shown.end) === 0;
                const selected = !pending && inShown;
                // range position for the band: start / middle / end (single day = none)
                const band = mode === 'range' && shown && cmp(shown.start, shown.end) !== 0 && inShown ? (isStart ? 'start' : isEnd ? 'end' : 'middle') : undefined;
                const isAnchor = !!anchor && cmp(d, anchor) === 0;
                const info: CalendarDayInfo = { today: isToday, selected, unavailable: off, events: dayEvents };
                const parts = [fullDate.format(d)];
                if (isToday) parts.push(labels.todayMark);
                if (mode === 'range' && selected && isStart) parts.push(labels.rangeStart);
                if (mode === 'range' && selected && isEnd && !isStart) parts.push(labels.rangeEnd);
                if (isAnchor) parts.push(labels.rangeStart);
                if (dayEvents.length) {
                  const eventLabels = dayEvents.map((ev) => ev.label);
                  // a legend names the tones: the day says them too, so the kind is not told by the dot alone (1.4.1).
                  // If any event's tone has no name in the legend, the day falls back to `events` (the plain count), so no event drops out of the count
                  const allNamed = !!legend && dayEvents.every((ev) => !!legend[ev.tone ?? 'primary']);
                  const counts = allNamed
                    ? legendTones
                        .filter((t) => legend[t])
                        .map((t) => ({ name: legend[t] as string, count: dayEvents.filter((ev) => (ev.tone ?? 'primary') === t).length }))
                        .filter((c) => c.count > 0)
                    : [];
                  parts.push(counts.length ? labels.eventsByTone(counts, eventLabels) : labels.events(dayEvents.length, eventLabels));
                }
                if (off) parts.push(labels.unavailable);
                const name = dayLabel ? dayLabel(d, info) : parts.join('、');
                const isStop = !!tabStop && cmp(d, tabStop) === 0;
                return (
                  <td
                    key={c}
                    aria-selected={selected || isAnchor}
                    aria-current={isToday ? 'date' : undefined}
                    data-band={band}
                    data-pending={(pending && band) || undefined}
                  >
                    <button
                      type="button"
                      id={dayId?.(d)}
                      className="nf-calendar__day"
                      ref={(el) => {
                        if (el) cells.current.set(key, el);
                        else cells.current.delete(key);
                      }}
                      tabIndex={isStop ? 0 : -1}
                      aria-label={name}
                      title={dayEvents.length ? name : undefined}
                      aria-disabled={off || undefined}
                      data-today={isToday || undefined}
                      data-selected={(selected && (mode === 'single' || isStart || isEnd)) || isAnchor || undefined}
                      data-preview={(pending && !isAnchor && preview && cmp(d, preview) === 0) || undefined}
                      data-out-of-range={outOfRange(d) || undefined}
                      onClick={() => {
                        setFocused(d);
                        pick(d);
                      }}
                      onFocus={() => {
                        setFocused(d);
                        if (anchor) setPreview(d);
                        onFocusDate?.(d);
                      }}
                      onPointerEnter={() => anchor && !off && setPreview(d)}
                      onKeyDown={(e) => onKeyDown(e, d)}
                    >
                      <span className="nf-calendar__mark">
                        <span className="nf-calendar__number" aria-hidden="true">
                          {dayNumber.format(d.getDate())}
                        </span>
                        {dayEvents.length > 0 && eventDisplay === 'dots' && (
                          <span className="nf-calendar__dots" aria-hidden="true">
                            {dayEvents.slice(0, 3).map((ev, i) => (
                              <span key={i} className="nf-calendar__dot" data-tone={ev.tone ?? 'primary'} />
                            ))}
                          </span>
                        )}
                        {dayEvents.length > 0 && eventDisplay === 'count' && (
                          // drawn by CSS (attr): kept out of the text that must match the name (2.5.3)
                          <span className="nf-calendar__count" aria-hidden="true" data-count={dayNumber.format(dayEvents.length)} />
                        )}
                      </span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {legend && (
        <ul className="nf-calendar__legend" aria-label={labels.legend}>
          {legendTones
            .filter((t) => legend[t])
            .map((t) => (
              <li key={t}>
                <span className="nf-calendar__dot" data-tone={t} aria-hidden="true" />
                {legend[t]}
              </li>
            ))}
        </ul>
      )}
      {mode === 'range' && (
        <span className="nf-visually-hidden" aria-live="polite">
          {anchor ? labels.pickEnd : ''}
        </span>
      )}
    </div>
  );
}
