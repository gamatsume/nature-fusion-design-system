import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import './Chart.css';

export interface BarDatum {
  label: string;
  value: number;
  /** Second, lighter value behind the bar (e.g. days with any record vs. days done). */
  secondary?: number;
}

export interface BarChartProps {
  data: BarDatum[];
  /** Table name for screen readers and the caption, e.g. 日ごとの達成（直近14日）. */
  label: string;
  /** Show the label above the chart. */
  showLabel?: boolean;
  /** vertical: columns (daily). horizontal: rows with label and value (monthly). Default: vertical. */
  orientation?: 'vertical' | 'horizontal';
  /** Top of the scale. Default: largest value. */
  max?: number;
  /** Value text in the hidden table and the horizontal rows. Default: the number. */
  format?: (value: number) => ReactNode;
  /** vertical: chart height (CSS length). Default: 4rem. */
  height?: string;
  /** vertical: label under the first and last column. Default: true. */
  edgeLabels?: boolean;
  className?: string;
}

/** Bar chart without dependencies. The bars are decorative; the values are in a hidden table. */
export function BarChart({ data, label, showLabel, orientation = 'vertical', max, format = (v) => v, height = '4rem', edgeLabels = true, className }: BarChartProps) {
  const top = max ?? Math.max(1, ...data.map((d) => Math.max(d.value, d.secondary ?? 0)));
  const pct = (v: number) => `${Math.max(0, Math.min(1, v / top)) * 100}%`;
  const hasSecondary = data.some((d) => d.secondary !== undefined);
  return (
    <figure className={cx('nf-bar-chart', className)} data-orientation={orientation}>
      {showLabel && <figcaption className="nf-chart__label" aria-hidden="true">{label}</figcaption>}
      {orientation === 'vertical' ? (
        <div aria-hidden="true">
          <div className="nf-bar-chart__columns" style={{ height }}>
            {data.map((d, i) => (
              <span key={i} className="nf-bar-chart__column" title={`${d.label}：${d.value}`}>
                {d.secondary !== undefined && <span className="nf-bar-chart__bar" data-secondary style={{ height: pct(d.secondary) }} />}
                <span className="nf-bar-chart__bar" style={{ height: pct(d.value) }} />
              </span>
            ))}
          </div>
          {edgeLabels && data.length > 1 && (
            <div className="nf-bar-chart__edges">
              <span>{data[0].label}</span>
              <span>{data[data.length - 1].label}</span>
            </div>
          )}
        </div>
      ) : (
        <ul className="nf-bar-chart__rows" aria-hidden="true">
          {data.map((d, i) => (
            <li key={i}>
              <span className="nf-bar-chart__row-label" title={d.label}>{d.label}</span>
              <span className="nf-bar-chart__track">
                {d.secondary !== undefined && <span className="nf-bar-chart__bar" data-secondary style={{ width: pct(d.secondary) }} />}
                <span className="nf-bar-chart__bar" style={{ width: pct(d.value) }} />
              </span>
              <span className="nf-bar-chart__value">{format(d.value)}</span>
            </li>
          ))}
        </ul>
      )}
      <table className="nf-visually-hidden">
        <caption>{label}</caption>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <th scope="row">{d.label}</th>
              <td>{format(d.value)}</td>
              {hasSecondary && <td>{d.secondary !== undefined ? format(d.secondary) : ''}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
