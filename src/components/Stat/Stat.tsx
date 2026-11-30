import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './Stat.css';

export interface StatGroupProps {
  children: ReactNode;
  className?: string;
}

/** Row of Stats (<dl>). */
export function StatGroup({ children, className }: StatGroupProps) {
  return <dl className={cx('nf-stat-group', className)}>{children}</dl>;
}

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
export function Stat({ label, value, unit, note, meter, size = 'm', className }: StatProps) {
  return (
    <div className={cx('nf-stat', className)} data-size={size}>
      <dt className="nf-stat__label">{label}</dt>
      <dd className="nf-stat__value">
        {value}
        {unit && <span className="nf-stat__unit">{unit}</span>}
      </dd>
      {meter !== undefined && (
        <dd className="nf-stat__meter" aria-hidden="true">
          <span style={{ width: `${Math.max(0, Math.min(1, meter)) * 100}%` }} />
        </dd>
      )}
      {note && <dd className="nf-stat__note">{note}</dd>}
    </div>
  );
}
