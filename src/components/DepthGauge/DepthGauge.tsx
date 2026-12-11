'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { breakpoints } from '../../tokens';
import { cx } from '../_shared/cx';
import '../_shared/shared.css';
import './DepthGauge.css';

export interface DepthGaugeItem {
  /** id of the band (DepthSection, or the Ocean Hero's id). */
  id: string;
  /** Name of the depth, e.g. 表層. */
  label: ReactNode;
  /** Depth at the top of the band, in m. */
  depth: number;
}

export interface DepthGaugeProps {
  /** The page's bands, top to bottom. */
  items: DepthGaugeItem[];
  /** Accessible name of the <nav>. Default: 深さ. */
  label?: string;
  /** true = fixed to the screen (pc: the right edge, vertical; below pc: the bottom edge). false = in the flow, one row. Default: true. */
  floating?: boolean;
  className?: string;
}

const PC_QUERY = `(min-width: ${breakpoints.pc})`;

/** The band the reader is in: its top has passed this share of the screen's height. */
const READ_LINE = 0.4;
/** Below pc, near the top (the surface: within this share of a screen) the gauge sinks out of the way. */
const SURFACE = 0.5;
/** Below pc, past the last band (its bottom above this share of the screen) the gauge sinks out of the way. */
const SEABED = 0.75;

interface Position {
  current: number;
  /** Depth now, in m: the current band's depth (it stays until the next band's top passes the reading line). */
  depth: number;
  /** At the surface or past the last band (hidden below pc). */
  away: boolean;
}

/** Ocean only. Links to the page's DepthSections and the current depth. Not guaranteed in other Themes. */
export function DepthGauge({ items, label = '深さ', floating = true, className }: DepthGaugeProps) {
  const [pos, setPos] = useState<Position>({ current: 0, depth: items[0]?.depth ?? 0, away: true });
  // pc: the floating gauge is the vertical scale at the screen's right edge (declared off the grid below)
  const [pc, setPc] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PC_QUERY);
    const sync = () => setPc(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const key = items.map((i) => `${i.id}:${i.depth}`).join(',');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = window.innerHeight;
      const rects = items.map((i) => document.getElementById(i.id)?.getBoundingClientRect() ?? null);
      let current = 0;
      rects.forEach((r, i) => {
        if (r && r.top <= h * READ_LINE) current = i;
      });
      const depth = items[current]?.depth ?? 0;
      const last = rects[rects.length - 1];
      const away = window.scrollY < h * SURFACE || (!!last && last.bottom < h * SEABED);
      setPos((p) => (p.current === current && p.depth === depth && p.away === away ? p : { current, depth, away }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // items is read through key (a new array with the same bands does not restart it)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (
    <nav
      className={cx('nf-depth-gauge', className)}
      aria-label={label}
      data-floating={floating || undefined}
      data-away={(floating && pos.away) || undefined}
      // off the page's grid by design, only as the vertical scale at the screen's right edge (floating, pc): its marks and
      // depths line up at their end (THEME_STRUCTURE.md 整列). In the flow and the band below pc it stays on the grid
      data-nf-offgrid={floating && pc ? '' : undefined}
    >
      {/* the depth now: shown, not read (the current link carries aria-current) */}
      <p className="nf-depth-gauge__now" aria-hidden="true">
        {pos.depth}
        <span>m</span>
      </p>
      <ol className="nf-depth-gauge__list">
        {items.map((item, i) => (
          <li key={item.id} className="nf-depth-gauge__item">
            <a className="nf-depth-gauge__link" href={`#${item.id}`} aria-current={i === pos.current ? 'location' : undefined}>
              <span className="nf-depth-gauge__label">{item.label}</span>
              <span className="nf-depth-gauge__depth">{item.depth}m</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
