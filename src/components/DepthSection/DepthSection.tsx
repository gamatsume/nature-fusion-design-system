import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import './DepthSection.css';

/** Depth (m) drawn as the darkest water: from here down, the band's ground stops darkening. */
const FLOOR = 1000;

/** screen = at least one full screen (100svh). content = as tall as its content (with the band's space above and below). */
export type DepthSectionSize = 'screen' | 'content';

export interface DepthSectionProps {
  /** id of the section: the target of DepthGauge's link. */
  id: string;
  /** Depth at the top of the band, in m. The ground darkens with it (0 = the page surface, 1000m and deeper = the darkest). */
  depth: number;
  /** Depth of the next band, in m. The ground darkens halfway toward it, so the next band starts a step darker. Default: depth. */
  to?: number;
  /** Name of the depth, e.g. 表層. Shown with the depth at the top of the band. */
  label: ReactNode;
  /** Large picture behind the band (decorative: aria-hidden), covered by the water's color. */
  media?: ReactNode;
  /** id of the band's heading (aria-labelledby). Default: the depth and its name. */
  labelledBy?: string;
  /** Height of the band. content: for a band with little in it (no empty water below). Default: screen. */
  size?: DepthSectionSize;
  children?: ReactNode;
  className?: string;
}

const share = (m: number) => Math.min(1, Math.max(0, m / FLOOR));
/** How the band looks by depth: shallow (light shafts, a small mark), mid, deep (no light, a large mark, more space). */
const zoneOf = (m: number) => (m < 250 ? 'shallow' : m < 700 ? 'mid' : 'deep');

/** Ocean only. One full-screen band of a dive (size="content": as tall as its content): the deeper, the darker its ground. Not guaranteed in other Themes. */
export function DepthSection({ id, depth, to, label, media, labelledBy, size = 'screen', children, className }: DepthSectionProps) {
  const markId = `${id}-depth`;
  const style = { '--_depth-from': share(depth), '--_depth-to': share((depth + (to ?? depth)) / 2), '--_depth-next': share(to ?? depth) } as CSSProperties;
  return (
    <section id={id} className={cx('nf-depth-section', className)} aria-labelledby={labelledBy ?? markId} style={style} data-zone={zoneOf(depth)} data-has-media={media ? true : undefined} data-size={size === 'content' ? 'content' : undefined}>
      {media && (
        <div className="nf-depth-section__media" aria-hidden="true">
          {media}
        </div>
      )}
      <div className="nf-depth-section__head">
        <div className="nf-container">
          <p id={markId} className="nf-depth-section__mark">
            <span className="nf-depth-section__label">{label}</span>
            <span className="nf-depth-section__depth">{depth}m</span>
          </p>
        </div>
      </div>
      <div className="nf-depth-section__body">{children}</div>
    </section>
  );
}
