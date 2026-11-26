import { useMemo, useRef, type CSSProperties } from 'react';
import type { MotionName } from '../tokens';
import { pointCloud, useIntroSweep } from './intro';
import { usePointerFollow } from './pointerFollow';
import './effects.css';

export interface KomorebiProps {
  /** Lag of the light (motion set). Default: swell (slow). */
  follow?: MotionName;
  className?: string;
}

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    komorebi: KomorebiProps;
  }
}

/**
 * 木漏れ日 (Komorebi): light through leaves. Light mode: sun flecks under swaying leaf shadows,
 * slowly following the pointer. Dark mode: a small, warm flicker like the glow of a kiln. Decorative.
 */
export function Komorebi({ follow = 'swell', className }: KomorebiProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerFollow(ref, { follow });
  useIntroSweep(ref, enabled, 'swell', 5);
  // irregular flecks (light) and leaves (shade): seeded point clouds used as masks
  const style = useMemo(
    () =>
      ({
        '--nf-komorebi-flecks': pointCloud(331, 46, 7, [3, 11]),
        '--nf-komorebi-leaves': pointCloud(467, 38, 19, [10, 26]),
      }) as CSSProperties,
    [],
  );
  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-komorebi', className].filter(Boolean).join(' ')}
      style={style}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    >
      <div className="nf-komorebi__leaves" />
      <div className="nf-komorebi__light" />
      <div className="nf-komorebi__flecks" />
    </div>
  );
}
