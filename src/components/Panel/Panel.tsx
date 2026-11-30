import { Children, useId, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import { EmptyState } from '../EmptyState';
import './Panel.css';

export type PanelEmphasis = 'primary' | 'default' | 'quiet';

export interface PanelProps {
  title: ReactNode;
  /** Heading level of the title. Default: 2. */
  headingLevel?: 2 | 3 | 4;
  /** Next to the title: count, date range … */
  meta?: ReactNode;
  /** Right end of the heading row: Pager, links, small buttons. */
  actions?: ReactNode;
  /**
   * primary: the one thing to see first (accent line, larger title).
   * default: framed. quiet: no frame, smaller title (reference, quotes).
   */
  emphasis?: PanelEmphasis;
  /** Shown instead of the body when children is empty (null, false, []). Text (string / number) is wrapped in EmptyState; anything else is shown as is. */
  empty?: ReactNode;
  /** inline (default): the empty message joins the heading row; the panel is one line tall. block: in the body. */
  emptyLayout?: 'inline' | 'block';
  /** Under the body: source, last update, "more" link. */
  footer?: ReactNode;
  children?: ReactNode;
  id?: string;
  className?: string;
}

const isEmpty = (children: ReactNode) => Children.toArray(children).length === 0;

/** Dashboard card: heading, actions, body, footer. */
export function Panel({
  title,
  headingLevel = 2,
  meta,
  actions,
  emphasis = 'default',
  empty,
  emptyLayout = 'inline',
  footer,
  children,
  id,
  className,
}: PanelProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as const;
  const showEmpty = empty !== undefined && isEmpty(children);
  const inlineEmpty = showEmpty && emptyLayout === 'inline';
  // text (string / number) → EmptyState; anything else (element, array, fragment) as is:
  // no EmptyState inside EmptyState (<p> > <div>)
  const emptyIsElement = !(typeof empty === 'string' || typeof empty === 'number');
  return (
    <section
      id={id}
      className={cx('nf-panel', className)}
      aria-labelledby={headingId}
      data-emphasis={emphasis}
      data-empty={showEmpty ? emptyLayout : undefined}
    >
      <div className="nf-panel__header">
        <Heading id={headingId} className="nf-panel__title">
          {title}
        </Heading>
        {meta && <span className="nf-panel__meta">{meta}</span>}
        {inlineEmpty &&
          (emptyIsElement ? <div className="nf-panel__empty">{empty}</div> : <EmptyState className="nf-panel__empty">{empty}</EmptyState>)}
        {actions && <div className="nf-panel__actions">{actions}</div>}
      </div>
      {!inlineEmpty && (
        <div className="nf-panel__body">{showEmpty ? emptyIsElement ? empty : <EmptyState size="block">{empty}</EmptyState> : children}</div>
      )}
      {footer && <div className="nf-panel__footer">{footer}</div>}
    </section>
  );
}
