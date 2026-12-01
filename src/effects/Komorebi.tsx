import { useMemo, useRef, type CSSProperties } from 'react';
import { pointCloud, useIntroSweep } from './intro';
import { defineEffect, defineParams, type EffectProps } from './params';
import { usePointerFollow } from './pointerFollow';
import './effects.css';

export const komorebiParams = defineParams({
  /** Lag of the light. */
  follow: { type: 'motion', default: 'swell', label: '光の追従' },
  strength: { type: 'range', min: 0.2, max: 1, step: 0.05, default: 1, label: '濃さ' },
  size: { type: 'range', min: 0.5, max: 1.6, step: 0.1, default: 1, label: '光の大きさ' },
  density: { type: 'range', min: 0.3, max: 2, step: 0.1, default: 1, label: '木漏れ日の量' },
});
export type KomorebiProps = EffectProps<typeof komorebiParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    komorebi: KomorebiProps;
  }
}

/**
 * 木漏れ日 (Komorebi): light through leaves. Light mode: sun flecks under swaying leaf shadows,
 * slowly following the pointer. Dark mode: a small, warm flicker like the glow of a kiln.
 * The leaf shadows are cast and sway along --nf-light-angle; their depth follows --nf-light-intensity (effects.css). Decorative.
 */
export function Komorebi({ follow = 'swell', strength = 1, size = 1, density = 1, className, allowTouch, allowReducedMotion, demo, still }: KomorebiProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerFollow(ref, { follow, allowTouch, allowReducedMotion, demo, still });
  useIntroSweep(ref, enabled && !demo && !still, 'swell', 5);
  // irregular flecks (light) and leaves (shade): seeded point clouds used as masks
  const style = useMemo(
    () =>
      ({
        '--nf-komorebi-flecks': pointCloud(331, Math.round(46 * density), 7, [3, 11]),
        '--nf-komorebi-leaves': pointCloud(467, 38, 19, [10, 26]),
        '--nf-effect-strength': strength,
        '--nf-effect-size': size,
      }) as CSSProperties,
    [density, strength, size],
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

export const komorebi = defineEffect({
  name: 'komorebi',
  title: 'Komorebi',
  nameJa: '木漏れ日',
  description: '葉の影ごしの光がポインタを追う。dark では窯の灯り。',
  component: Komorebi,
  params: komorebiParams,
  presets: [
    { id: 'gogo', label: '午後', values: {} },
    { id: 'asa', label: '朝', values: { follow: 'current' } },
  ],
  // light: a sun fleck (sunlight + 30% ember); dark: the kiln glow (ember 44%)
  contrast: (v, mode) =>
    mode === 'dark'
      ? [{ role: 'effect-ember', alpha: 0.44 * v.strength }]
      : [
          { role: 'effect-sunlight', alpha: v.strength },
          { role: 'effect-ember', alpha: 0.3 * v.strength },
        ],
  theme: 'base',
  bestMode: 'dark',
  primitives: ['pointerFollow'],
});
