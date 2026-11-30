import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import './Prose.css';

export interface ProseProps {
  /** Rendered HTML (e.g. Markdown output). */
  children: ReactNode;
  className?: string;
}

/** Body text styles for rendered Markdown / HTML: headings, lists, links, code, quotes, tables. Same as class .nf-prose. */
export function Prose({ children, className }: ProseProps) {
  return <div className={cx('nf-prose', className)}>{children}</div>;
}
