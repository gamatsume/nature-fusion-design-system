import type { ReactNode } from 'react';
import { cx } from '../_shared/cx';
import type { Axis } from '../_shared/axis';
import type { Rhythm } from '../_shared/rhythm';
import './Stack.css';

export type { Rhythm, Axis };

export interface StackProps {
  /** The relation of the children to each other: tight (one unit) / group (same level) / lead (page heading → body) / section (large units). Default: group. The theme decides the space (--nf-rhythm-*). */
  gap?: Rhythm;
  /** Axis the stack starts on. offset = after the theme's offset columns (--nf-grid-offset; 0 below pc), declared off the grid (data-nf-offgrid). Default: start. */
  axis?: Axis;
  /** Element. ul / ol drop the list marks. Default: div. */
  as?: 'div' | 'section' | 'article' | 'main' | 'ul' | 'ol';
  children?: ReactNode;
  className?: string;
}

/**
 * Places its children one under another, apart by the relation they have (gap).
 * The children keep no outer space of their own: the container decides it.
 */
export function Stack({ gap = 'group', axis, as: Tag = 'div', children, className }: StackProps) {
  return (
    // list-style: none drops the list role in Safari / VoiceOver: say it again
    <Tag className={cx('nf-stack', className)} data-gap={gap} data-axis={axis === 'offset' ? axis : undefined} data-nf-offgrid={axis === 'offset' ? '' : undefined} role={Tag === 'ul' || Tag === 'ol' ? 'list' : undefined}>
      {children}
    </Tag>
  );
}
