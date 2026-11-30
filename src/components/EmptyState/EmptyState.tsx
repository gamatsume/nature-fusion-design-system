import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './EmptyState.css';

export interface EmptyStateProps {
  /** inline: one quiet line (inside a Panel). block: centred with room for a description and an action. */
  size?: 'inline' | 'block';
  /** The message, e.g. 予定なし. */
  children: ReactNode;
  /** block only: a second line. */
  description?: ReactNode;
  /** block only: a button or link. */
  action?: ReactNode;
  className?: string;
}

/** "Nothing here" message. */
export function EmptyState({ size = 'inline', children, description, action, className }: EmptyStateProps) {
  return (
    <div className={cx('nf-empty-state', className)} data-size={size}>
      <p className="nf-empty-state__message">{children}</p>
      {size === 'block' && description && <p className="nf-empty-state__description">{description}</p>}
      {size === 'block' && action && <div className="nf-empty-state__action">{action}</div>}
    </div>
  );
}
