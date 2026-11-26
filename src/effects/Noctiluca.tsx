import { useMemo, useRef, type CSSProperties } from 'react';
import type { MotionName } from '../tokens';
import { pointCloud, useIntroSweep } from './intro';
import { usePointerFollow } from './pointerFollow';
import './effects.css';

export interface NoctilucaProps {
  /** Lag of the light (motion set). Default: current. */
  follow?: MotionName;
  /** Lag of the afterglow (motion set). Default: swell. */
  trail?: MotionName;
  className?: string;
}

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    noctiluca: NoctilucaProps;
  }
}

/**
 * 夜光虫 (Noctiluca): plankton light up where the pointer stirs the water, and the glow trails it.
 * pointerFollow + a soft glow and a dot field masked around the pointer. Decorative.
 */
export function Noctiluca({ follow = 'current', trail = 'swell', className }: NoctilucaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerFollow(ref, { follow, trail });
  // first view: one sweep of light, to show it reacts (not under reduced motion / touch)
  useIntroSweep(ref, enabled, 'swell', 4);
  const style = useMemo(
    () =>
      ({
        '--nf-noctiluca-dots-a': pointCloud(293, 130, 3, [0.9, 2.4]),
        '--nf-noctiluca-dots-b': pointCloud(409, 150, 11, [0.7, 1.8]),
      }) as CSSProperties,
    [],
  );
  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-noctiluca', className].filter(Boolean).join(' ')}
      style={style}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    >
      <div className="nf-noctiluca__afterglow" />
      <div className="nf-noctiluca__glow" />
      <div className="nf-noctiluca__plankton" />
    </div>
  );
}
