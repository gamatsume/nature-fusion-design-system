'use client';
import { useId, useRef, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '../../icons';
import '../_shared/focus.css';
import './Pager.css';

export type PagerOrder = 'timeline' | 'list';

export interface PagerProps {
  /** timeline: newest first (index 0 = newest). list: in display order (index 0 = first). */
  labels: string[];
  index: number;
  onIndexChange: (index: number) => void;
  /**
   * timeline (default): records over time. ‹ = older (index + 1), › = newer, reset button back to resetTo.
   * list: items of a list (habits, people). ‹ = previous (index − 1), › = next. No reset button.
   */
  order?: PagerOrder;
  /** What is being paged, for accessible names: 前の{unit} / 次の{unit} / {unit}を選ぶ. Default: ページ. */
  unit?: string;
  /** timeline: target of the reset button. Default: 0 (newest). */
  resetTo?: number;
  /** timeline: reset button text, e.g. 最新 / 今日. Its place is kept while index = resetTo, so the arrows never move. */
  resetLabel?: ReactNode;
  /** Right end: counts, totals. */
  children?: ReactNode;
  className?: string;
}

/** Older / newer (or previous / next) / pick / back to latest. One page = nothing to page: only children. */
export function Pager({ labels, index, onIndexChange, order = 'timeline', unit = 'ページ', resetTo = 0, resetLabel, children, className }: PagerProps) {
  const selectId = useId();
  const select = useRef<HTMLSelectElement>(null);
  if (labels.length < 2) return children ? <div className={cx('nf-pager', className)}><span className="nf-pager__extra">{children}</span></div> : null;
  const last = labels.length - 1;
  const timeline = order === 'timeline';
  // ‹ goes to: timeline = older (+1), list = previous (−1)
  const prevTarget = timeline ? index + 1 : index - 1;
  const nextTarget = timeline ? index - 1 : index + 1;
  const inRange = (i: number) => i >= 0 && i <= last;
  const showReset = timeline && !!resetLabel;
  const atReset = index === resetTo;
  return (
    <div className={cx('nf-pager', className)} role="group" aria-label={`${unit}の切り替え`} data-order={order}>
      {showReset && (
        // before ‹ (› stays at the end of the row); kept in the layout (hidden + inert) at resetTo, so the arrows stay put
        <button
          type="button"
          className="nf-pager__reset"
          data-hidden={atReset || undefined}
          inert={atReset}
          aria-hidden={atReset || undefined}
          onClick={() => {
            // the button hides at resetTo: focus moves to the select first
            select.current?.focus();
            onIndexChange(resetTo);
          }}
        >
          {resetLabel}
        </button>
      )}
      {/* at the ends: aria-disabled (not disabled) so focus stays on the button */}
      <button type="button" className="nf-pager__step" aria-label={`前の${unit}`} aria-disabled={!inRange(prevTarget) || undefined} onClick={() => inRange(prevTarget) && onIndexChange(prevTarget)}>
        <ChevronLeftIcon />
      </button>
      <span className="nf-pager__select">
        <select ref={select} id={selectId} aria-label={`${unit}を選ぶ`} value={index} onChange={(e) => onIndexChange(Number(e.target.value))}>
          {labels.map((label, i) => (
            <option key={i} value={i}>
              {label}
            </option>
          ))}
        </select>
        <ChevronDownIcon />
      </span>
      <button type="button" className="nf-pager__step" aria-label={`次の${unit}`} aria-disabled={!inRange(nextTarget) || undefined} onClick={() => inRange(nextTarget) && onIndexChange(nextTarget)}>
        <ChevronRightIcon />
      </button>
      {children && <span className="nf-pager__extra">{children}</span>}
    </div>
  );
}
