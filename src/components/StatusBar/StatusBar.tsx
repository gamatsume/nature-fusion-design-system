import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './StatusBar.css';

/* StatusBar — Moss only: one thin row of the app's state (last update, sync, counts). Same look as Footer
   variant="moss". Its look in other Themes is not guaranteed. */

export type StatusTone = 'neutral' | 'success' | 'warning' | 'error';

export interface StatusBarProps {
  /** `<StatusItem />`s. */
  children: ReactNode;
  /** Accessible name of the list of items. Default: 状態. */
  label?: string;
  /** Changes are read aloud (role="status", polite). For a row whose values change while the page is open. Default: false. */
  live?: boolean;
  /** At the end of the row (notes, links). Not part of the list. */
  end?: ReactNode;
  className?: string;
}

/** Moss only. One row of status items; it wraps when they do not fit. */
export function StatusBar({ children, label = '状態', live, end, className }: StatusBarProps) {
  return (
    <div className={cx('nf-status-bar', className)} role={live ? 'status' : undefined}>
      <ul className="nf-status-bar__items" aria-label={label}>
        {children}
      </ul>
      {end && <div className="nf-status-bar__end">{end}</div>}
    </div>
  );
}

export interface StatusItemProps {
  /** Name of the value, e.g. 最終更新. Shown quieter, before the value. */
  label?: ReactNode;
  /** The value. */
  children: ReactNode;
  /** A dot before the item. The words carry the meaning; the color only repeats it. Default: none. */
  tone?: StatusTone;
  className?: string;
}

/** One item of StatusBar: label + value. */
export function StatusItem({ label, children, tone, className }: StatusItemProps) {
  return (
    <li className={cx('nf-status-bar__item', className)} data-tone={tone}>
      {tone && <span className="nf-status-bar__dot" aria-hidden="true" />}
      {label && <span className="nf-status-bar__label">{label}</span>}
      <span className="nf-status-bar__value">{children}</span>
    </li>
  );
}
