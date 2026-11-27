import { useRef } from 'react';
import { defineEffect, defineParams, withDefaults, type EffectProps } from './params';
import { useParticleField, type FieldState } from './particleField';
import './effects.css';

export const hanafubukiParams = defineParams({
  density: { type: 'range', min: 0.05, max: 1, step: 0.05, default: 0.65, label: '量' },
  size: { type: 'range', min: 0.5, max: 2, step: 0.1, default: 1, label: '花びらの大きさ' },
  speed: { type: 'range', min: 0.2, max: 2, step: 0.1, default: 0.8, label: '速さ' },
  wind: { type: 'range', min: -1, max: 1, step: 0.05, default: 0.45, label: '風' },
  flutter: { type: 'range', min: 0, max: 1, step: 0.05, default: 0.6, label: '舞い' },
  opacity: { type: 'range', min: 0.2, max: 1, step: 0.05, default: 0.55, label: '濃さ' },
  color: { type: 'role', options: ['effect-blossom', 'effect-sunlight', 'tertiary', 'primary', 'secondary'], default: 'effect-blossom', label: '色' },
  interaction: { type: 'boolean', default: true, label: 'ポインタの風で舞う' },
  motion: { type: 'motion', default: 'current', label: 'ポインタの追従' },
});
export type HanafubukiProps = EffectProps<typeof hanafubukiParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    hanafubuki: HanafubukiProps;
  }
}

interface Petal {
  x: number;
  y: number;
  depth: number;
  len: number;
  /** In-plane rotation and its speed. */
  angle: number;
  spin: number;
  /** Flip around the long axis (3D tumble). */
  flip: number;
  flipRate: number;
  phase: number;
  vx: number;
  vy: number;
}

const AREA_PER_PETAL = 4200;
const MAX_PETALS = 320;
const GUST_PX = 140;

/** One sakura petal along +x, length 1: a rounded teardrop with a notch at the tip. */
function petalPath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0.25, -0.42, 0.78, -0.4, 0.94, -0.12);
  ctx.lineTo(0.84, 0);
  ctx.lineTo(0.94, 0.12);
  ctx.bezierCurveTo(0.78, 0.4, 0.25, 0.42, 0, 0);
  ctx.closePath();
}

/**
 * 花吹雪 (Hanafubuki): sakura petals tumble down on the wind; the pointer's wind lifts and swirls them.
 * particleField + pointerFollow. Decorative.
 */
export function Hanafubuki({ className, allowTouch, allowReducedMotion, demo, still, ...props }: HanafubukiProps) {
  const v = withDefaults(hanafubukiParams, props);
  const ref = useRef<HTMLDivElement>(null);

  const create = (f: FieldState, initial: boolean): Petal => {
    const depth = Math.random() ** 1.3;
    // enter along the top, reaching upwind as far as the wind carries them
    const upwind = Math.min(f.width, Math.abs(v.wind) * f.height * 1.2);
    return {
      x: initial ? Math.random() * f.width : Math.random() * (f.width + upwind) - (v.wind >= 0 ? upwind : 0),
      y: initial ? Math.random() * f.height : -20 - Math.random() * 40,
      depth,
      len: (9 + depth * 11) * v.size,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2.4,
      flip: Math.random() * Math.PI * 2,
      flipRate: 1.5 + Math.random() * 3,
      phase: Math.random() * Math.PI * 2,
      vx: 0,
      vy: 0,
    };
  };

  const [enabled] = useParticleField<Petal>(ref, {
    count: (f) => Math.min(MAX_PETALS, ((f.width * f.height) / AREA_PER_PETAL) * v.density),
    follow: v.interaction ? v.motion : false,
    allowTouch,
    allowReducedMotion,
    demo,
    still,
    create,
    before: (ctx, f) => {
      ctx.fillStyle = f.color(v.color);
    },
    update: (p, f) => {
      const { dt, pointer } = f;
      const fl = v.flutter;
      p.phase += dt * (0.8 + p.depth * 0.6);
      p.angle += p.spin * dt * (0.4 + fl);
      p.flip += p.flipRate * dt * (0.3 + fl);
      if (v.interaction && pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < GUST_PX) {
          const k = (1 - d / GUST_PX) ** 2;
          // carried by the pointer's wind, and swirled around it
          p.vx += (pointer.vx * 2.4 - (dy / d) * 220 + (dx / d) * 160) * k * dt;
          p.vy += (pointer.vy * 2.4 + (dx / d) * 220 + (dy / d) * 100 - 120) * k * dt;
          p.spin += (Math.random() - 0.5) * k * 6 * dt;
        }
      }
      const damp = Math.exp(-dt * 1.2);
      p.vx *= damp;
      p.vy *= damp;
      // a petal glides: it falls slower while it lies flat
      const flat = Math.abs(Math.cos(p.flip));
      const fall = (22 + p.depth * 34) * v.speed * (0.55 + 0.45 * (1 - flat));
      const wind = v.wind * 90 * (0.5 + p.depth) * v.speed;
      const sway = Math.sin(p.phase) * 18 * fl;
      p.x += (wind + sway + p.vx) * dt;
      p.y += (fall + p.vy) * dt;
      const m = 40;
      if (p.x < -f.width * 0.4 - m || p.x > f.width * 1.4 + m) return false;
      return p.y < f.height + m && p.y > -f.height;
    },
    draw: (ctx, p) => {
      const tumble = Math.cos(p.flip);
      // the back of a petal is a little lighter
      ctx.globalAlpha = (0.45 + p.depth * 0.55) * v.opacity * (tumble < 0 ? 0.75 : 1);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(p.len, p.len * Math.max(0.15, Math.abs(tumble)));
      petalPath(ctx);
      ctx.fill();
      ctx.restore();
    },
  });

  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-hanafubuki', className].filter(Boolean).join(' ')}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    />
  );
}

export const hanafubuki = defineEffect({
  name: 'hanafubuki',
  title: 'Hanafubuki',
  nameJa: '花吹雪',
  description: '風に舞う花びら。ポインタの風で巻き上がる。',
  component: Hanafubuki,
  params: hanafubukiParams,
  presets: [
    { id: 'chirisome', label: '散り初め', values: { density: 0.12, size: 1.2, speed: 0.5, wind: 0.2, flutter: 0.5 } },
    { id: 'hanafubuki', label: '花吹雪', values: {} },
    { id: 'hanaarashi', label: '花嵐', values: { density: 0.9, size: 0.9, speed: 1.6, wind: 0.95, flutter: 1 } },
  ],
  contrast: (v) => [{ role: v.color, alpha: v.opacity }],
  gallery: { theme: 'base', mode: 'dark' },
  primitives: ['particleField', 'pointerFollow'],
});
