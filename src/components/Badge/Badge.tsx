import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './Badge.css';

export type BadgeTone = 'neutral' | 'accent' | 'error' | 'warning';

export interface BadgeProps {
  /** neutral: counts, days left. accent: new / done. error: overdue. warning: due soon. Default: neutral. */
  tone?: BadgeTone;
  /** soft (filled container) or outline. Default: soft. */
  variant?: 'soft' | 'outline';
  children: ReactNode;
  className?: string;
}

/** Text children: also the title (a badge longer than its box ends in an ellipsis). */
const textOf = (node: ReactNode) => (typeof node === 'string' || typeof node === 'number' ? String(node) : undefined);

/** Small round piece: count, days left, state. */
export function Badge({ tone = 'neutral', variant = 'soft', children, className }: BadgeProps) {
  return (
    <span className={cx('nf-badge', className)} data-tone={tone} data-variant={variant}>
      <span className="nf-badge__text" title={textOf(children)}>{children}</span>
    </span>
  );
}

export interface TagProps {
  /** Key shown before the value (e.g. 状態). */
  label?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Property chip: optional key + value. */
export function Tag({ label, children, className }: TagProps) {
  return (
    <span className={cx('nf-tag', className)}>
      {label && <span className="nf-tag__label" title={textOf(label)}>{label}</span>}
      <span className="nf-tag__value" title={textOf(children)}>{children}</span>
    </span>
  );
}
