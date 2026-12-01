import { useMemo, useRef, type CSSProperties } from 'react';
import { pointCloud, useIntroSweep } from './intro';
import { defineEffect, defineParams, type EffectProps } from './params';
import { usePointerFollow } from './pointerFollow';
import './effects.css';

export const noctilucaParams = defineParams({
  /** Lag of the light. */
  follow: { type: 'motion', default: 'current', label: '光の追従' },
  /** Lag of the afterglow. */
  trail: { type: 'motion', default: 'swell', label: '残光の追従' },
  strength: { type: 'range', min: 0.2, max: 1, step: 0.05, default: 1, label: '濃さ' },
  size: { type: 'range', min: 0.5, max: 1.6, step: 0.1, default: 1, label: '光の大きさ' },
  density: { type: 'range', min: 0.3, max: 2, step: 0.1, default: 1, label: '夜光虫の量' },
});
export type NoctilucaProps = EffectProps<typeof noctilucaParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    noctiluca: NoctilucaProps;
  }
}

/**
 * 夜光虫 (Noctiluca): plankton light up where the pointer stirs the water, and the glow trails it.
 * pointerFollow + a soft glow and a dot field masked around the pointer. Brightness follows --nf-light-intensity. Decorative.
 */
export function Noctiluca({
  follow = 'current',
  trail = 'swell',
  strength = 1,
  size = 1,
  density = 1,
  className,
  allowTouch,
  allowReducedMotion,
  demo,
  still,
}: NoctilucaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerFollow(ref, { follow, trail, allowTouch, allowReducedMotion, demo, still });
  // first view: one sweep of light, to show it reacts (not under reduced motion / touch / previews)
  useIntroSweep(ref, enabled && !demo && !still, 'swell', 4);
  const style = useMemo(
    () =>
      ({
        '--nf-noctiluca-dots-a': pointCloud(293, Math.round(130 * density), 3, [0.9, 2.4]),
        '--nf-noctiluca-dots-b': pointCloud(409, Math.round(150 * density), 11, [0.7, 1.8]),
        '--nf-effect-strength': strength,
        '--nf-effect-size': size,
      }) as CSSProperties,
    [density, strength, size],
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

export const noctiluca = defineEffect({
  name: 'noctiluca',
  title: 'Noctiluca',
  nameJa: '夜光虫',
  description: 'ポインタがかき混ぜた水が光る。',
  component: Noctiluca,
  params: noctilucaParams,
  presets: [
    { id: 'nagisa', label: '渚', values: {} },
    { id: 'shiosai', label: '潮騒', values: { follow: 'swell', trail: 'swell' } },
    { id: 'kirameki', label: 'きらめき', values: { follow: 'shimmer', trail: 'current' } },
  ],
  // afterglow, then glow (plankton dots: radius < 3px, not counted)
  contrast: (v) => [
    { role: 'tertiary', alpha: 0.18 * v.strength },
    { role: 'primary', alpha: 0.3 * v.strength },
  ],
  theme: 'ocean',
  bestMode: 'dark',
  primitives: ['pointerFollow'],
});
