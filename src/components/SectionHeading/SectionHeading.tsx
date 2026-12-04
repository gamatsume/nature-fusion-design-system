import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './SectionHeading.css';

export interface SectionHeadingProps {
  /** Heading text. */
  title: ReactNode;
  /** Short label above the title. */
  eyebrow?: ReactNode;
  /** Sentence under the title. */
  lead?: ReactNode;
  /** Links / buttons at the end of the row (e.g. すべて見る). */
  actions?: ReactNode;
  /** Heading level. Default: 2. */
  level?: 2 | 3 | 4;
  /** id of the heading element (for aria-labelledby / #links). */
  id?: string;
  className?: string;
}

/** Heading of a page section: eyebrow, title, lead; actions at the end of the row. */
export function SectionHeading({ title, eyebrow, lead, actions, level = 2, id, className }: SectionHeadingProps) {
  const Heading = `h${level}` as const;
  return (
    <div className={cx('nf-section-heading', className)} data-has-actions={actions ? true : undefined}>
      <div className="nf-section-heading__text">
        {eyebrow && <p className="nf-section-heading__eyebrow">{eyebrow}</p>}
        <Heading id={id} className="nf-section-heading__title">
          {title}
        </Heading>
        {lead && <p className="nf-section-heading__lead">{lead}</p>}
      </div>
      {actions && <div className="nf-section-heading__actions">{actions}</div>}
    </div>
  );
}
