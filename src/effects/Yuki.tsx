import { useRef } from 'react';
import { defineEffect, defineParams, withDefaults, type EffectProps } from './params';
import { glowSprite, useParticleField, type FieldState } from './particleField';
import './effects.css';

export const yukiParams = defineParams({
  density: { type: 'range', min: 0.05, max: 1, step: 0.05, default: 0.5, label: '量' },
  size: { type: 'range', min: 0.4, max: 2, step: 0.1, default: 1, label: '粒の大きさ' },
  speed: { type: 'range', min: 0.2, max: 2.5, step: 0.1, default: 1, label: '速さ' },
  wind: { type: 'range', min: -1, max: 1, step: 0.05, default: 0.15, label: '風' },
  opacity: { type: 'range', min: 0.2, max: 1, step: 0.05, default: 0.6, label: '濃さ' },
  color: { type: 'role', options: ['secondary', 'primary', 'tertiary', 'on-surface-variant', 'outline'], default: 'secondary', label: '色（light は縁）' },
  interaction: { type: 'boolean', default: true, label: 'ポインタを避ける' },
  motion: { type: 'motion', default: 'current', label: 'ポインタの追従' },
});
export type YukiProps = EffectProps<typeof yukiParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    yuki: YukiProps;
  }
}

interface Flake {
  x: number;
  y: number;
  /** 0 = far (small, slow, faint) … 1 = near. */
  depth: number;
  r: number;
  phase: number;
  sway: number;
  vx: number;
  vy: number;
}

/** Flakes per px² at density 1 (≈ 400 on 1280 × 600). */
const AREA_PER_FLAKE = 1900;
const MAX_FLAKES = 700;
const AVOID_PX = 120;
/** light: strength of the edge under a white flake. */
const EDGE_ALPHA = 0.45;

/**
 * 雪 (Yuki): flakes of different sizes and speeds fall; around the pointer they drift aside as if blown.
 * particleField + pointerFollow. Decorative.
 */
export function Yuki({ className, allowTouch, allowReducedMotion, demo, still, ...props }: YukiProps) {
  const v = withDefaults(yukiParams, props);
  const ref = useRef<HTMLDivElement>(null);
  let sprite: HTMLCanvasElement | undefined;
  let edge: HTMLCanvasElement | undefined;
  let light = false;

  const create = (f: FieldState, initial: boolean): Flake => {
    const depth = Math.random() ** 1.6;
    const r = (0.8 + depth * 2.6) * v.size;
    return {
      x: Math.random() * (f.width + 80) - 40,
      y: initial ? Math.random() * f.height : -r * 3 - Math.random() * 40,
      depth,
      r,
      phase: Math.random() * Math.PI * 2,
      sway: 6 + Math.random() * 14,
      vx: 0,
      vy: 0,
    };
  };

  const [enabled] = useParticleField<Flake>(ref, {
    count: (f) => Math.min(MAX_FLAKES, ((f.width * f.height) / AREA_PER_FLAKE) * v.density),
    follow: v.interaction ? v.motion : false,
    allowTouch,
    allowReducedMotion,
    demo,
    still,
    create,
    before: (_, f) => {
      // light: white flakes with a soft edge of the role color; dark: flakes of the role color
      light = f.mode === 'light';
      sprite = glowSprite(f.color(light ? 'surface' : v.color), 0.35);
      edge = light ? glowSprite(f.color(v.color), 0.1) : undefined;
    },
    update: (p, f) => {
      const { dt, pointer } = f;
      p.phase += dt * (0.6 + p.depth * 0.5);
      if (v.interaction && pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        const reach = AVOID_PX * (0.6 + p.depth * 0.6);
        if (d < reach) {
          const k = (1 - d / reach) ** 2;
          // pushed aside, and carried along by the pointer's own wind
          p.vx += (dx / d) * k * 900 * dt + pointer.vx * k * 2.2 * dt;
          p.vy += (dy / d) * k * 500 * dt + pointer.vy * k * 1.2 * dt;
        }
      }
      const damp = Math.exp(-dt * 1.6);
      p.vx *= damp;
      p.vy *= damp;
      const fall = (16 + p.depth * 46) * v.speed;
      const wind = v.wind * 70 * (0.5 + p.depth) * v.speed;
      p.x += (wind + Math.cos(p.phase) * p.sway * 0.6 + p.vx) * dt;
      p.y += (fall + p.vy) * dt;
      if (p.x < -40) p.x += f.width + 80;
      else if (p.x > f.width + 40) p.x -= f.width + 80;
      return p.y < f.height + p.r * 3 && p.y > -f.height;
    },
    draw: (ctx, p) => {
      if (!sprite) return;
      const a = (0.4 + p.depth * 0.6) * v.opacity;
      const s = p.r * 2.4;
      if (edge) {
        ctx.globalAlpha = a * EDGE_ALPHA;
        const e = s * 1.35;
        ctx.drawImage(edge, p.x - e, p.y - e + 0.5, e * 2, e * 2);
        ctx.globalAlpha = Math.min(1, a * 1.3);
      } else ctx.globalAlpha = a;
      ctx.drawImage(sprite, p.x - s, p.y - s, s * 2, s * 2);
    },
  });

  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-yuki', className].filter(Boolean).join(' ')}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    />
  );
}

export const yuki = defineEffect({
  name: 'yuki',
  title: 'Yuki',
  nameJa: '雪',
  description: '大きさと速さの違う雪。ポインタの周りで風に流れる。',
  component: Yuki,
  params: yukiParams,
  presets: [
    { id: 'konayuki', label: '粉雪', values: { density: 0.85, size: 0.6, speed: 0.9, wind: 0.1, opacity: 0.6 } },
    { id: 'botan-yuki', label: 'ぼたん雪', values: { density: 0.3, size: 1.8, speed: 0.45, wind: 0.05, opacity: 0.55 } },
    { id: 'fubuki', label: '吹雪', values: { density: 1, size: 0.9, speed: 2.2, wind: 0.85, opacity: 0.6 } },
  ],
  // light: the edge ring (the white body matches the surface); dark: the flake
  contrast: (v, mode) => (mode === 'light' ? [{ role: v.color, alpha: v.opacity * EDGE_ALPHA }] : [{ role: v.color, alpha: v.opacity }]),
  gallery: { theme: 'base', mode: 'dark' },
  primitives: ['particleField', 'pointerFollow'],
});
