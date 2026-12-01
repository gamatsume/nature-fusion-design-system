import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { CheckIcon } from '../../icons';
import '../_shared/shared.css';
import './Checklist.css';

export interface ChecklistProps {
  children: ReactNode;
  className?: string;
}

/** List of ChecklistItem (display only). */
export function Checklist({ children, className }: ChecklistProps) {
  return <ul className={cx('nf-checklist', className)}>{children}</ul>;
}

export interface ChecklistItemProps {
  done?: boolean;
  children: ReactNode;
  /** Right end: due date, Badge. */
  meta?: ReactNode;
  /** Screen-reader text for the state. Default: 完了 / 未完了. */
  doneLabel?: string;
  todoLabel?: string;
  className?: string;
}

/** A task row: check mark (done) or dot, text, meta. Display only (an input = Checkbox). */
export function ChecklistItem({ done, children, meta, doneLabel = '完了', todoLabel = '未完了', className }: ChecklistItemProps) {
  return (
    <li className={cx('nf-checklist__item', className)} data-done={done || undefined}>
      {/* a mark, not a control: check (done) / dot (to do) */}
      <span className="nf-checklist__mark" aria-hidden="true">{done ? <CheckIcon weight="semibold" /> : <span className="nf-checklist__dot" />}</span>
      <span className="nf-visually-hidden">{done ? doneLabel : todoLabel}：</span>
      <span className="nf-checklist__text">{children}</span>
      {meta && <span className="nf-checklist__meta">{meta}</span>}
    </li>
  );
}
