import { useRef } from 'react';
import { useDisplacementField } from './displacementField';
import { defineEffect, defineParams, lightGain, withDefaults, type EffectColorRole, type EffectProps } from './params';
import type { FieldState } from './particleField';
import './effects.css';

export const kagerouParams = defineParams({
  horizon: { type: 'range', min: 0.3, max: 1, step: 0.05, default: 0.75, label: '地平の高さ（上 0 〜 下 1）' },
  band: { type: 'range', min: 0.15, max: 0.8, step: 0.05, default: 0.6, label: '帯の幅' },
  amplitude: { type: 'range', min: 1, max: 14, step: 1, default: 5, label: '揺らぎ', unit: 'px' },
  scale: { type: 'range', min: 0.5, max: 2, step: 0.1, default: 1, label: '揺らぎの大きさ' },
  speed: { type: 'range', min: 0.3, max: 2, step: 0.1, default: 1, label: '速さ' },
  opacity: { type: 'range', min: 0.1, max: 0.6, step: 0.05, default: 0.25, label: '濃さ' },
  color: { type: 'role', options: ['on-surface-variant', 'outline', 'effect-ember', 'effect-sunlight', 'tertiary', 'secondary'], default: 'effect-ember', label: '空気の色' },
  warmth: { type: 'range', min: 0, max: 0.6, step: 0.05, default: 0, label: '暖かさ（ember を混ぜる）' },
  lines: { type: 'role', options: ['outline', 'on-surface-variant', 'primary', 'tertiary'], default: 'outline', label: '地平の線の色' },
  mirage: { type: 'boolean', default: false, label: '逃げ水（地面の光る帯）' },
});
export type KagerouProps = EffectProps<typeof kagerouParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    kagerou: KagerouProps;
  }
}

/** Faint horizon lines (offsets in band half-heights from the horizon) and their strength. */
const STRATA: [number, number][] = [
  [-0.05, 1],
  [0.4, 0.5],
];
/** Bright refraction streaks inside the haze: [offset, thickness (share of half a band)]. Strength = opacity × BRIGHT. */
const STREAKS: [number, number][] = [
  [-0.4, 0.08],
  [-0.12, 0.14],
  [0.22, 0.2],
];
const BRIGHT = 0.7;
/** Haze strength by mode: a grey haze reads faint on a light ground, so it is stronger there. */
const HAZE = { light: 1.2, dark: 1 } as const;
/** Streaks across the width: pieces, and how much they fade on the side away from the light (× |sin angle|). */
const LIGHT_STEPS = 24;
const LIGHT_FALL = 0.6;
/** Lines are drawn at opacity × this. */
const LINE = 0.9;
/** Mirage strip at opacity × this (capped at 1). */
const MIRAGE = 1.2;

/** Mix of two #RRGGBB colors (share w of b). Other formats: a. */
const mixHex = (a: string, b: string, w: number) => {
  if (!/^#[0-9a-f]{6}$/i.test(a) || !/^#[0-9a-f]{6}$/i.test(b)) return a;
  const ch = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(ch(a, i) * (1 - w) + ch(b, i) * w).toString(16).padStart(2, '0')).join('');
};
/** The bright of the refraction: the light ground on light, sunlight on dark. */
const brightRole = (mode: 'light' | 'dark'): EffectColorRole => (mode === 'light' ? 'surface' : 'effect-sunlight');

/** #RRGGBB + alpha → #RRGGBBAA (other formats: unchanged, the caller sets globalAlpha). */
const withAlpha = (c: string, a: number) =>
  /^#[0-9a-f]{6}$/i.test(c) ? `${c}${Math.round(Math.min(1, Math.max(0, a)) * 255).toString(16).padStart(2, '0')}` : c;

/**
 * 陽炎 (Kagerou): heat haze. A band of warm air over the horizon whose lines waver; with `mirage`, a bright strip
 * on the ground (逃げ水). The bright streaks follow the Light tokens (side and intensity).
 * displacementField warps only this band (never the text). Decorative.
 */
export function Kagerou({ className, allowTouch, allowReducedMotion, demo, still, ...props }: KagerouProps) {
  const v = withDefaults(kagerouParams, props);
  const ref = useRef<HTMLDivElement>(null);
  const role = (r: EffectColorRole, f: FieldState) => f.color(r);

  const enabled = useDisplacementField(ref, {
    allowTouch,
    allowReducedMotion,
    still,
    amplitude: v.amplitude,
    amplitudeY: v.amplitude * 0.6,
    wavelengthY: 180 * v.scale,
    wavelength: 44 * v.scale,
    speed: v.speed * (demo ? 1.2 : 1),
    profile: (y) => {
      // strongest at the horizon, fading over one band height
      const d = Math.abs(y - v.horizon) / Math.max(0.05, v.band);
      return Math.max(0, 1 - d * d);
    },
    source: (ctx, f) => {
      const y0 = f.height * v.horizon;
      const hh = (f.height * v.band) / 2;
      // haze: a quiet warm grey, clear above, densest just under the horizon, fading into the ground
      const air = ctx.createLinearGradient(0, y0 - hh, 0, Math.min(f.height, y0 + hh));
      const c = mixHex(role(v.color, f), role('effect-ember', f), v.warmth);
      const a = Math.min(1, v.opacity * HAZE[f.mode]);
      // soft edges: eased in and out over most of the band
      for (const [at, k] of [[0, 0], [0.2, 0.12], [0.38, 0.5], [0.55, 0.92], [0.65, 1], [0.78, 0.6], [0.9, 0.18], [1, 0]] as const)
        air.addColorStop(at, withAlpha(c, a * k));
      ctx.fillStyle = air;
      ctx.fillRect(0, y0 - hh, f.width, 2 * hh);
      // refraction: soft bright streaks inside the haze (their edges waver). Light (Light tokens): brightest on the side
      // the light comes from (--nf-light-angle), fading toward the other side; strength × the light intensity
      const bright = role(brightRole(f.mode), f);
      const gain = lightGain(f.light);
      const side = Math.sin(f.light.angle);
      const step = f.width / LIGHT_STEPS;
      for (const [o, t] of STREAKS) {
        const y = y0 + o * hh;
        const half = Math.max(2, t * hh);
        const g = ctx.createLinearGradient(0, y - half, 0, y + half);
        g.addColorStop(0, withAlpha(bright, 0));
        g.addColorStop(0.5, withAlpha(bright, Math.min(1, v.opacity * BRIGHT)));
        g.addColorStop(1, withAlpha(bright, 0));
        ctx.fillStyle = g;
        for (let i = 0; i < LIGHT_STEPS; i++) {
          // share of the way from the lit side (0) to the far side (1)
          const u = (i + 0.5) / LIGHT_STEPS;
          ctx.globalAlpha = gain * (1 - LIGHT_FALL * Math.abs(side) * (side >= 0 ? u : 1 - u));
          ctx.fillRect(i * step, y - half, step + 0.5, 2 * half);
        }
        ctx.globalAlpha = 1;
      }
      // horizon lines: what the haze bends
      ctx.fillStyle = role(v.lines, f);
      for (const [o, k] of STRATA) {
        const y = y0 + o * hh;
        if (y < 0 || y > f.height) continue;
        ctx.globalAlpha = Math.min(1, v.opacity * LINE * k);
        ctx.fillRect(0, Math.round(y), f.width, 1);
      }
      // mirage: a bright, broken strip on the road (gaps every few hundred px)
      if (v.mirage) {
        ctx.globalAlpha = Math.min(1, v.opacity * MIRAGE) * gain;
        ctx.fillStyle = role('effect-sunlight', f);
        const y = y0 + hh * 0.18;
        const h = Math.max(2, hh * 0.1);
        for (let x = -40; x < f.width; x += 260) ctx.fillRect(x + 30, y, 180, h);
      }
      ctx.globalAlpha = 1;
    },
  });

  return (
    <div ref={ref} className={['nf-effect', 'nf-kagerou', className].filter(Boolean).join(' ')} data-enabled={enabled || undefined} aria-hidden="true" />
  );
}

export const kagerou = defineEffect({
  name: 'kagerou',
  title: 'Kagerou',
  nameJa: '陽炎',
  description: '地平の上の空気が揺らぎ、線がゆがむ。逃げ水も。',
  component: Kagerou,
  params: kagerouParams,
  presets: [
    { id: 'haru', label: '春の陽炎', values: {} },
    { id: 'nigemizu', label: '夏の逃げ水', values: { horizon: 0.9, band: 0.3, amplitude: 8, speed: 1.4, opacity: 0.15, color: 'effect-sunlight', warmth: 0, mirage: true } },
    { id: 'tooi-michi', label: '遠い道', values: { horizon: 0.6, band: 0.2, amplitude: 3, scale: 0.6, speed: 0.7, opacity: 0.25 } },
  ],
  // strongest: the haze (grey + ember share), a bright streak, a line, the mirage strip
  contrast: (v, mode) => [
    { role: v.color, alpha: Math.min(1, v.opacity * HAZE[mode]) * (1 - v.warmth) },
    { role: 'effect-ember' as const, alpha: Math.min(1, v.opacity * HAZE[mode]) * v.warmth },
    { role: brightRole(mode), alpha: Math.min(1, v.opacity * BRIGHT) },
    { role: v.lines, alpha: Math.min(1, v.opacity * LINE) },
    ...(v.mirage ? [{ role: 'effect-sunlight' as const, alpha: Math.min(1, v.opacity * MIRAGE) }] : []),
  ],
  theme: 'base',
  bestMode: 'light',
  gallery: { theme: 'base', mode: 'light' },
  primitives: ['displacementField'],
});
