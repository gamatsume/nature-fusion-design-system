import { Children, Fragment, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './MetaLine.css';

export interface MetaLineProps {
  /** Pieces joined by the separator. Empty pieces are skipped. */
  children: ReactNode;
  /** Default: ・ */
  separator?: ReactNode;
  className?: string;
}

/** One quiet line of metadata: source・date・author. */
export function MetaLine({ children, separator = '・', className }: MetaLineProps) {
  const parts = Children.toArray(children);
  if (!parts.length) return null;
  return (
    <p className={cx('nf-meta-line', className)}>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="nf-meta-line__sep" aria-hidden="true">{separator}</span>}
          {p}
        </Fragment>
      ))}
    </p>
  );
}
