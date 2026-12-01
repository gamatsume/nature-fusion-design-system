'use client';

import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { useRovingGrid } from '../_shared/useRovingGrid';
import '../_shared/shared.css';
import './DateGrid.css';

export type DateLevel = 'full' | 'part' | 'zero';
/** none = a past day (or today) without a record; future = after `today`, without a record. */
type LevelOrNone = DateLevel | 'none' | 'future';

const DEFAULT_LABELS: Record<LevelOrNone, string> = { full: 'できた', part: '一部', zero: 'できなかった', none: '記録なし', future: 'これからの日' };
const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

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
export function DateGrid({
  year,
  month,
  values,
  caption,
  hideCaption,
  weekStart = 0,
  today,
  levelLabels,
  legend = true,
  onPickDay,
  selectedDay,
  onFocusDay,
  dayLabel,
  className,
}: DateGridProps) {
  const labels = { ...DEFAULT_LABELS, ...levelLabels };
  const nameOf = (day: number, level: DateLevel) =>
    dayLabel ? dayLabel(day, level) : `${month}月${day}日${day === today ? '（今日）' : ''} ${labels[level]}`;
  const first = new Date(year, month - 1, 1).getDay();
  const days = new Date(year, month, 0).getDate();
  const lead = (first - weekStart + 7) % 7;
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  const heads = Array.from({ length: 7 }, (_, i) => WEEKDAYS[(i + weekStart) % 7]);
  // keyboard (APG Grid): cell index = position in `cells`; days without a record are skipped
  const pickable = (i: number) => !!onPickDay && cells[i] !== null && cells[i] !== undefined && values[cells[i]!] !== undefined;
  const indexOf = (day: number | undefined) => (day === undefined ? -1 : lead + day - 1);
  const initial = [indexOf(selectedDay), indexOf(today)].find((i) => i >= 0 && pickable(i)) ?? cells.findIndex((_, i) => pickable(i));
  const roving = useRovingGrid(cells.length, pickable, initial < 0 ? null : initial, (key, i, nav) => {
    const rowStart = i - (i % 7);
    switch (key) {
      case 'ArrowLeft':
        return nav.step(-1);
      case 'ArrowRight':
        return nav.step(1);
      case 'ArrowUp':
        return nav.step(-7);
      case 'ArrowDown':
        return nav.step(7);
      case 'Home':
        return nav.ctrl ? nav.within(0, i) : nav.within(rowStart, i);
      case 'End':
        return nav.ctrl ? nav.within(cells.length - 1, i) : nav.within(rowStart + 6, i);
      default:
        return undefined;
    }
  }, (i) => {
    const day = cells[i];
    if (day) onFocusDay?.(day);
  });
  const grid = !!onPickDay;
  return (
    <div className={cx('nf-date-grid', className)}>
      <table className="nf-date-grid__table" role={grid ? 'grid' : undefined}>
        <caption className={hideCaption ? 'nf-visually-hidden' : 'nf-date-grid__caption'}>{caption}</caption>
        <thead>
          <tr>
            {heads.map((h) => (
              <th key={h} scope="col" abbr={`${h}曜日`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, c) => {
                const i = w * 7 + c;
                if (day === null) return <td key={i} />;
                const level: LevelOrNone = values[day] ?? (today !== undefined && day > today ? 'future' : 'none');
                // a day with a record, when pickable: a button named by dayLabel
                if (onPickDay && level !== 'none' && level !== 'future') {
                  const name = nameOf(day, level);
                  return (
                    <td key={i} aria-current={day === today ? 'date' : undefined} aria-selected={day === selectedDay}>
                      <button
                        type="button"
                        className="nf-date-grid__mark nf-date-grid__pick"
                        data-level={level}
                        data-today={day === today || undefined}
                        data-selected={day === selectedDay || undefined}
                        aria-label={name}
                        title={name}
                        onClick={() => onPickDay(day)}
                        {...roving.cellProps(i)}
                      >
                        {day}
                      </button>
                    </td>
                  );
                }
                return (
                  <td key={i} aria-current={day === today ? 'date' : undefined}>
                    <span className="nf-date-grid__mark" data-level={level} data-today={day === today || undefined}>
                      {day}
                    </span>
                    <span className="nf-visually-hidden">{day === today ? `今日・${labels[level]}` : labels[level]}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {legend && (
        <ul className="nf-date-grid__legend" aria-label="凡例">
          {(['full', 'part', 'zero', 'none', 'future'] as const)
            .filter((l) => l !== 'future' || (today !== undefined && today < days))
            .map((l) => (
            <li key={l}>
              {/* future has no mark: said in words (数字だけ = …) instead of a sample digit */}
              {l === 'future' ? `数字だけ＝${labels[l]}` : (
                <>
                  <span className="nf-date-grid__swatch" data-level={l} aria-hidden="true" />
                  {labels[l]}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
