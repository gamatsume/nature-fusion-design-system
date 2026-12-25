'use client';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import '../_shared/focus.css';
import './Table.css';

export interface TableProps {
  /** Table name (<caption>). */
  caption: ReactNode;
  /** Hide the caption visually (kept for screen readers). */
  hideCaption?: boolean;
  /** Header row stays while the body scrolls. Needs maxHeight. */
  stickyHeader?: boolean;
  /** Max height of the scroll area (CSS length), e.g. 20rem. */
  maxHeight?: string;
  /** Alternate row shading. */
  zebra?: boolean;
  /** Full width of the container. Default: true. */
  fullWidth?: boolean;
  /** <thead> / <tbody> / <tfoot>. Cells: data-numeric (right, tabular figures), data-width="fit" (as narrow as the content). */
  children: ReactNode;
  className?: string;
}

/** Data table. Scrolls sideways (and down with maxHeight) inside its own region. */
export function Table({ caption, hideCaption, stickyHeader, maxHeight, zebra, fullWidth = true, children, className }: TableProps) {
  // focusable region only while it scrolls (keyboard scrolling)
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  // the region's name = the caption (text or elements, shown or hidden), by its id: unique per table
  const captionId = useId();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScrolls(el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cx('nf-table', className)}
      style={maxHeight ? { maxHeight } : undefined}
      data-sticky={stickyHeader || undefined}
      data-zebra={zebra || undefined}
      tabIndex={scrolls ? 0 : undefined}
      role={scrolls ? 'region' : undefined}
      aria-labelledby={scrolls ? captionId : undefined}
    >
      <table className="nf-table__table" data-full={fullWidth || undefined}>
        <caption id={captionId} className={hideCaption ? 'nf-visually-hidden' : 'nf-table__caption'}>{caption}</caption>
        {children}
      </table>
    </div>
  );
}
