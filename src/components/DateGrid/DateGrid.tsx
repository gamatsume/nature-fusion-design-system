import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import './DateGrid.css';

export type DateLevel = 'full' | 'part' | 'zero';
type LevelOrNone = DateLevel | 'none';

const DEFAULT_LABELS: Record<LevelOrNone, string> = { full: 'できた', part: '一部', zero: 'できなかった', none: '記録なし' };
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
  /** Days with a record (not none) become buttons; called with the day of the month. */
  onPickDay?: (day: number) => void;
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
  return (
    <div className={cx('nf-date-grid', className)}>
      <table className="nf-date-grid__table">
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
              {week.map((day, i) => {
                if (day === null) return <td key={i} />;
                const level: LevelOrNone = values[day] ?? 'none';
                // a day with a record, when pickable: a button named by dayLabel
                if (onPickDay && level !== 'none') {
                  const name = nameOf(day, level);
                  return (
                    <td key={i} aria-current={day === today ? 'date' : undefined}>
                      <button
                        type="button"
                        className="nf-date-grid__mark nf-date-grid__pick"
                        data-level={level}
                        data-today={day === today || undefined}
                        aria-label={name}
                        title={name}
                        onClick={() => onPickDay(day)}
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
          {(['full', 'part', 'zero', 'none'] as const).map((l) => (
            <li key={l}>
              <span className="nf-date-grid__swatch" data-level={l} aria-hidden="true" />
              {labels[l]}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
