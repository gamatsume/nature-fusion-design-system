'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { useRovingGrid } from '../_shared/useRovingGrid';
import '../_shared/shared.css';
import './ActivityGrid.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

/** Date as YYYY-MM-DD (local time). */
export const activityDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** YYYY-MM-DD → local Date (new Date('YYYY-MM-DD') would be UTC). */
const toDate = (v: Date | string) => {
  if (v instanceof Date) return new Date(v.getFullYear(), v.getMonth(), v.getDate());
  const [y, m, d] = v.split('-').map(Number);
  return new Date(y, m - 1, d);
};

/**
 * Days the grid shows: from the week start (weeks - 1) weeks before the week of `end`, through `end`.
 * Use it to count over exactly the visible days.
 */
export function activityRange(end: Date | string, weeks = 17, weekStart: 0 | 1 = 0): { first: Date; last: Date; days: Date[] } {
  const last = toDate(end);
  const first = new Date(last);
  first.setDate(first.getDate() - ((last.getDay() - weekStart + 7) % 7) - (weeks - 1) * 7);
  const days: Date[] = [];
  for (const d = new Date(first); d <= last; d.setDate(d.getDate() + 1)) days.push(new Date(d));
  return { first, last, days };
}

/** Default step of a value: 0 for ≤ 0, else 1…levels in equal parts of max. */
export const activityLevel = (value: number, max: number, levels: number) =>
  value <= 0 || max <= 0 ? 0 : Math.min(levels, Math.max(1, Math.ceil((value / max) * levels - 1e-9)));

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
  legendLabels?: { less?: string; more?: string; none?: string };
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

interface Cell {
  key: string;
  date: Date;
  value: number | null;
  /** none = no record; future = after `today`, no record; blank = after `end` (not drawn). */
  level: number | 'none' | 'future' | 'blank';
}

/** Days in weeks × weekdays (e.g. 17 × 7). Each day's value as a step of --nf-color-data-fill. */
export function ActivityGrid({
  end,
  weeks = 17,
  weekStart = 0,
  values,
  levels = 4,
  max,
  toLevel = activityLevel,
  caption,
  hideCaption,
  summary,
  today,
  monthLabels = true,
  weekdayLabels = false,
  legend = true,
  legendLabels,
  formatValue = (value) => (value === null ? (legendLabels?.none ?? '記録なし') : String(value)),
  onPick,
  selected,
  onFocusDay,
  scrollLabel,
  className,
}: ActivityGridProps) {
  // weeks wider than the box: the scroll area becomes a focusable region (without onPick; with it, focus moves the cells into view)
  const scroller = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  useEffect(() => {
    const el = scroller.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = () => setOverflow(el.scrollWidth > el.clientWidth + 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, []);
  const last = toDate(end);
  const todayKey = today === undefined ? undefined : activityDateKey(toDate(today));
  const top = Math.max(1, max ?? Math.max(0, ...Object.values(values)));
  // first day: the week start, (weeks - 1) weeks before the week that holds `end`
  const { first } = activityRange(last, weeks, weekStart);
  const lastKey = activityDateKey(last);
  // cells in date order: index = week * 7 + row
  const cells: Cell[] = Array.from({ length: weeks * 7 }, (_, i) => {
    const date = new Date(first);
    date.setDate(first.getDate() + i);
    const key = activityDateKey(date);
    const v = values[key];
    const value = v === undefined || key > lastKey ? null : v;
    const level = key > lastKey ? 'blank' : value === null ? (todayKey !== undefined && key > todayKey ? 'future' : 'none') : Math.max(0, Math.min(levels, Math.round(toLevel(value, top, levels))));
    return { key, date, value, level };
  });
  // step k = k / levels of data-fill over surface-container (srgb-linear: luminance in equal steps)
  const mixOf = (level: number) => `${Math.round((level / Math.max(1, levels)) * 1000) / 10}%`;
  const nameOf = (c: Cell) =>
    `${c.date.getMonth() + 1}月${c.date.getDate()}日${c.key === todayKey ? '（今日）' : ''} ${c.level === 'future' ? 'これからの日' : formatValue(c.value, c.date)}`;

  // month labels: only on the week whose shown days include the 1st
  const months = Array.from({ length: weeks }, (_, w) => {
    const days = cells.slice(w * 7, w * 7 + 7);
    const firstOfMonth = days.find((c) => c.date.getDate() === 1 && c.level !== 'blank');
    return firstOfMonth ? `${firstOfMonth.date.getMonth() + 1}月` : '';
  });

  // keyboard (APG Grid): columns = weeks, rows = weekdays; days without a record are skipped
  const pickable = (i: number) => !!onPick && cells[i] !== undefined && cells[i].value !== null;
  const indexOfKey = (key: string | undefined) => (key === undefined ? -1 : cells.findIndex((c) => c.key === key));
  let initial = [indexOfKey(selected), indexOfKey(todayKey)].find((i) => i >= 0 && pickable(i)) ?? -1;
  if (initial < 0) for (let i = cells.length - 1; i >= 0; i--) if (pickable(i)) { initial = i; break; }
  const roving = useRovingGrid(cells.length, pickable, initial < 0 ? null : initial, (key, i, nav) => {
    const row = i % 7;
    const colStart = i - row;
    switch (key) {
      case 'ArrowLeft':
        return nav.step(-7);
      case 'ArrowRight':
        return nav.step(7);
      case 'ArrowUp':
        return i - 1 >= colStart ? nav.within(i - 1, colStart) : null;
      case 'ArrowDown':
        return i + 1 <= colStart + 6 ? nav.within(i + 1, colStart + 6) : null;
      case 'Home':
        return nav.ctrl ? nav.within(0, i) : nav.within(row, i, 7);
      case 'End':
        return nav.ctrl ? nav.within(cells.length - 1, i) : nav.within(row + (weeks - 1) * 7, i, 7);
      default:
        return undefined;
    }
  }, (i) => {
    const c = cells[i];
    if (c && c.value !== null) onFocusDay?.(c.key, c.value);
  });

  const recorded = cells.filter((c) => c.value !== null).length;
  const firstLabel = `${cells[0].date.getFullYear()}年${cells[0].date.getMonth() + 1}月${cells[0].date.getDate()}日`;
  const lastLabel = `${last.getFullYear()}年${last.getMonth() + 1}月${last.getDate()}日`;
  const summaryText = summary === undefined ? `${firstLabel}〜${lastLabel}。記録のある日 ${recorded} 日。` : summary;
  const grid = !!onPick;

  return (
    <div className={cx('nf-activity-grid', className)} data-pickable={grid || undefined} style={{ '--nf-activity-grid-weeks': weeks } as CSSProperties}>
      <div
        ref={scroller}
        className="nf-activity-grid__scroll"
        {...(overflow && !grid
          ? { tabIndex: 0, role: 'region', 'aria-label': scrollLabel ?? `${typeof caption === 'string' ? caption : `${weeks}週間の記録`}（横にスクロール）` }
          : {})}
      >
        <table className="nf-activity-grid__table" role={grid ? 'grid' : undefined}>
          <caption className={hideCaption ? 'nf-visually-hidden' : 'nf-activity-grid__caption'}>
            {caption}
            {summaryText !== false && <span className="nf-visually-hidden"> {summaryText}</span>}
          </caption>
          {monthLabels && (
            <thead aria-hidden="true">
              <tr>
                <td className="nf-activity-grid__corner" data-shown={weekdayLabels || undefined} />
                {months.map((m, w) => (
                  <td key={w} className="nf-activity-grid__month" data-end={w >= weeks - 2 || undefined}>
                    {m && <span>{m}</span>}
                  </td>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {Array.from({ length: 7 }, (_, row) => (
              <tr key={row}>
                <th scope="row" className={weekdayLabels ? 'nf-activity-grid__weekday' : 'nf-visually-hidden'}>
                  {weekdayLabels ? <abbr title={`${WEEKDAYS[(row + weekStart) % 7]}曜日`}>{WEEKDAYS[(row + weekStart) % 7]}</abbr> : `${WEEKDAYS[(row + weekStart) % 7]}曜日`}
                </th>
                {Array.from({ length: weeks }, (_, w) => {
                  const i = w * 7 + row;
                  const c = cells[i];
                  if (c.level === 'blank') return <td key={c.key} />;
                  const style = typeof c.level === 'number' ? ({ '--nf-activity-grid-mix': mixOf(c.level) } as CSSProperties) : undefined;
                  const name = nameOf(c);
                  const current = c.key === todayKey ? ('date' as const) : undefined;
                  if (pickable(i)) {
                    return (
                      <td key={c.key} aria-current={current} aria-selected={c.key === selected}>
                        <button
                          type="button"
                          className="nf-activity-grid__cell nf-activity-grid__pick"
                          data-level={c.level}
                          data-today={current ? '' : undefined}
                          data-selected={c.key === selected || undefined}
                          style={style}
                          aria-label={name}
                          title={name}
                          onClick={() => onPick?.(c.key, c.value ?? 0)}
                          {...roving.cellProps(i)}
                        />
                      </td>
                    );
                  }
                  return (
                    <td key={c.key} aria-current={current}>
                      <span className="nf-activity-grid__cell" data-level={c.level} data-today={current ? '' : undefined} style={style} title={name} />
                      <span className="nf-visually-hidden">{name}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {legend && (
        <div className="nf-activity-grid__legend" aria-hidden="true">
          <span>{legendLabels?.less ?? '少ない'}</span>
          {Array.from({ length: levels + 1 }, (_, l) => (
            <span
              key={l}
              className="nf-activity-grid__cell"
              data-level={l}
              style={{ '--nf-activity-grid-mix': mixOf(l) } as CSSProperties}
            />
          ))}
          <span>{legendLabels?.more ?? '多い'}</span>
          <span className="nf-activity-grid__cell nf-activity-grid__legend-none" data-level="none" />
          <span>{legendLabels?.none ?? '記録なし'}</span>
        </div>
      )}
    </div>
  );
}
