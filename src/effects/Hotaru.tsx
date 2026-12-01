import { useRef } from 'react';
import { defineEffect, defineParams, lightGain, withDefaults, type EffectProps } from './params';
import { glowSprite, useParticleField, type FieldState } from './particleField';
import './effects.css';

export const hotaruParams = defineParams({
  count: { type: 'range', min: 3, max: 60, step: 1, default: 16, label: '数' },
  size: { type: 'range', min: 0.5, max: 2, step: 0.1, default: 1, label: '光の大きさ' },
  speed: { type: 'range', min: 0.2, max: 2, step: 0.1, default: 0.6, label: '漂う速さ' },
  blink: { type: 'range', min: 1.2, max: 6, step: 0.1, default: 3.2, label: '明滅の周期', unit: 's' },
  sync: { type: 'range', min: 0, max: 1, step: 0.05, default: 0.2, label: '明滅のそろい' },
  attraction: { type: 'range', min: 0, max: 1, step: 0.05, default: 0.5, label: 'ポインタに寄る' },
  opacity: { type: 'range', min: 0.2, max: 1, step: 0.05, default: 0.85, label: '明るさ' },
  color: { type: 'role', options: ['tertiary', 'effect-sunlight', 'effect-ember', 'primary', 'secondary'], default: 'tertiary', label: '色' },
  motion: { type: 'motion', default: 'swell', label: 'ポインタの追従' },
});
export type HotaruProps = EffectProps<typeof hotaruParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    hotaru: HotaruProps;
  }
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Heading of the wander (rad). */
  heading: number;
  turn: number;
  /** Blink phase 0–1. */
  phase: number;
  /** Own period factor (each one a little different). */
  rate: number;
  orbit: number;
  orbitR: number;
  /** Current brightness 0–1. */
  glow: number;
}

const TAU = Math.PI * 2;
const HALO = 0.4;
const CORE_PX = 2.6;
/** light: a glow on a light ground needs more. */
const gain = (mode: 'light' | 'dark') => (mode === 'light' ? 1.6 : 1);
const MARGIN = 40;

/** Flash shape over one cycle: slow rise, slower fall, long dark rest. */
const flash = (phase: number) => {
  const s = (t: number) => t * t * (3 - 2 * t);
  if (phase < 0.18) return s(phase / 0.18);
  if (phase < 0.55) return 1 - s((phase - 0.18) / 0.37);
  return 0;
};

/**
 * 蛍 (Hotaru): lights drift and slowly blink; they come to the pointer and circle it. Brightness follows --nf-light-intensity.
 * Blinks pull each other into step (sync), like Genji fireflies. particleField + pointerFollow. Decorative.
 */
export function Hotaru({ className, allowTouch, allowReducedMotion, demo, still, ...props }: HotaruProps) {
  const v = withDefaults(hotaruParams, props);
  const ref = useRef<HTMLDivElement>(null);
  let halo: HTMLCanvasElement | undefined;
  let core: HTMLCanvasElement | undefined;
  let mean = { r: 0, psi: 0 };
  const list: Firefly[] = [];

  const create = (f: FieldState): Firefly => ({
    x: MARGIN + Math.random() * Math.max(1, f.width - MARGIN * 2),
    y: MARGIN + Math.random() * Math.max(1, f.height - MARGIN * 2),
    vx: 0,
    vy: 0,
    heading: Math.random() * TAU,
    turn: 0,
    phase: Math.random(),
    rate: 0.85 + Math.random() * 0.3,
    orbit: Math.random() * TAU,
    orbitR: 36 + Math.random() * 70,
    glow: 0,
  });

  const [enabled] = useParticleField<Firefly>(ref, {
    count: v.count,
    follow: v.motion,
    allowTouch,
    allowReducedMotion,
    demo,
    still,
    create,
    before: (_, f) => {
      const c = f.color(v.color);
      halo = glowSprite(c, 0.02);
      core = glowSprite(c, 0.45);
      // mean field of the blink phases (Kuramoto order parameter)
      let sx = 0;
      let sy = 0;
      for (const p of list) {
        sx += Math.cos(p.phase * TAU);
        sy += Math.sin(p.phase * TAU);
      }
      const n = list.length || 1;
      mean = { r: Math.hypot(sx, sy) / n, psi: Math.atan2(sy, sx) };
      list.length = 0;
    },
    update: (p, f) => {
      const { dt, pointer } = f;
      list.push(p);
      // blink: own rhythm + a pull toward the others
      const pull = v.sync * 1.6 * mean.r * Math.sin(mean.psi - p.phase * TAU);
      p.phase = (p.phase + dt * (p.rate / v.blink + pull / TAU)) % 1;
      if (p.phase < 0) p.phase += 1;
      // still: each one caught at its own brightness
      p.glow = f.still ? 0.3 + ((p.rate - 0.85) / 0.3) * 0.7 : flash(p.phase);

      // wander: a slowly turning heading
      p.turn += (Math.random() - 0.5) * dt * 6;
      p.turn *= Math.exp(-dt * 1.5);
      p.heading += p.turn * dt;
      const base = 16 * v.speed;
      let tx = Math.cos(p.heading) * base;
      let ty = Math.sin(p.heading) * base * 0.7;

      // come to the pointer and circle it
      if (v.attraction > 0 && pointer.active) {
        p.orbit += dt * (0.35 + v.speed * 0.3);
        const gx = pointer.x + Math.cos(p.orbit) * p.orbitR - p.x;
        const gy = pointer.y + Math.sin(p.orbit) * p.orbitR * 0.7 - p.y;
        const d = Math.hypot(gx, gy) || 1;
        const pullTo = Math.min(d * 0.9, 70 * (0.5 + v.speed)) * v.attraction;
        tx = tx * (1 - v.attraction * 0.6) + (gx / d) * pullTo;
        ty = ty * (1 - v.attraction * 0.6) + (gy / d) * pullTo;
      }
      // keep inside, softly
      if (p.x < MARGIN) tx += (MARGIN - p.x) * 0.8;
      if (p.x > f.width - MARGIN) tx -= (p.x - f.width + MARGIN) * 0.8;
      if (p.y < MARGIN) ty += (MARGIN - p.y) * 0.8;
      if (p.y > f.height - MARGIN) ty -= (p.y - f.height + MARGIN) * 0.8;

      const k = Math.min(1, dt * 1.4);
      p.vx += (tx - p.vx) * k;
      p.vy += (ty - p.vy) * k;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return true;
    },
    draw: (ctx, p, f) => {
      if (!halo || !core) return;
      // the theme's light intensity (Light): ≤ 1, so the contrast below stays the strongest case
      const b = p.glow * lightGain(f.light);
      const hr = 22 * v.size * (0.6 + 0.4 * b);
      ctx.globalAlpha = Math.min(1, HALO * b * v.opacity * gain(f.mode));
      ctx.drawImage(halo, p.x - hr, p.y - hr, hr * 2, hr * 2);
      const cr = CORE_PX * v.size;
      ctx.globalAlpha = (0.12 + 0.88 * b) * v.opacity;
      ctx.drawImage(core, p.x - cr, p.y - cr, cr * 2, cr * 2);
    },
  });

  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-hotaru', className].filter(Boolean).join(' ')}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    />
  );
}

export const hotaru = defineEffect({
  name: 'hotaru',
  title: 'Hotaru',
  nameJa: '蛍',
  description: 'ゆっくり明滅しながら漂い、ポインタに寄ってくる光。',
  component: Hotaru,
  params: hotaruParams,
  presets: [
    { id: 'yoi', label: '宵の蛍', values: {} },
    { id: 'genji', label: '源氏蛍', values: { count: 12, size: 1.15, speed: 0.4, blink: 4, sync: 0.85 } },
    { id: 'heike', label: '平家蛍', values: { count: 40, size: 0.7, speed: 0.9, blink: 1.6, sync: 0.1 } },
  ],
  // the glow ring; the core counts only from radius 3px (size ≥ 1.2)
  contrast: (v, mode) => [
    { role: v.color, alpha: Math.min(1, HALO * v.opacity * gain(mode)) },
    ...(CORE_PX * v.size >= 3 ? [{ role: v.color, alpha: v.opacity }] : []),
  ],
  theme: 'ocean',
  bestMode: 'dark',
  primitives: ['particleField', 'pointerFollow'],
});
