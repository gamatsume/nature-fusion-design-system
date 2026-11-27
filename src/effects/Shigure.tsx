import { useEffect, useRef } from 'react';
import { ambientTimer } from './ambientTimer';
import { defineEffect, defineParams, withDefaults, type EffectProps } from './params';
import { useParticleField, type FieldState } from './particleField';
import { pointerRipple } from './pointerRipple';
import './effects.css';

export const shigureParams = defineParams({
  density: { type: 'range', min: 0.05, max: 1, step: 0.05, default: 0.45, label: '量' },
  speed: { type: 'range', min: 0.3, max: 2, step: 0.1, default: 1, label: '速さ' },
  length: { type: 'range', min: 0.3, max: 2, step: 0.1, default: 1, label: '雨筋の長さ' },
  angle: { type: 'range', min: -30, max: 30, step: 1, default: 8, label: '傾き', unit: '°' },
  opacity: { type: 'range', min: 0.1, max: 0.8, step: 0.05, default: 0.35, label: '濃さ' },
  puddle: { type: 'range', min: 0, max: 1, step: 0.05, default: 0.4, label: '水面の波紋' },
  color: { type: 'role', options: ['secondary', 'primary', 'tertiary', 'on-surface-variant', 'outline'], default: 'secondary', label: '色' },
  intermittent: { type: 'boolean', default: true, label: '降ったりやんだり' },
  ripple: { type: 'boolean', default: true, label: '押した場所に波紋' },
  motion: { type: 'motion', default: 'swell', label: '波紋の速さ' },
});
export type ShigureProps = EffectProps<typeof shigureParams>;

declare module '../themes/defineTheme' {
  interface ThemeEffects {
    shigure: ShigureProps;
  }
}

interface Streak {
  x: number;
  y: number;
  depth: number;
  /** 0–1: streaks below the current intensity are shown. */
  k: number;
}
interface Ripple {
  x: number;
  y: number;
  t0: number;
  scale: number;
}

const AREA_PER_STREAK = 2200;
const MAX_STREAKS = 500;
/** Ripple life = motion duration × this. */
const RIPPLE_FACTOR = 10;
const RINGS = [0, 0.16, 0.32];
/** Ripple ring strength × opacity. */
const RING = 1.6;
/** light: thin dark lines read fainter than light lines on dark. */
const gain = (mode: 'light' | 'dark') => (mode === 'light' ? 1.4 : 1);

/** Slow on-and-off of a passing shower: 0.2–1 over ~15 s. */
const showers = (t: number) => {
  const n = Math.sin(t * 0.41) * 0.5 + Math.sin(t * 0.17 + 1.3) * 0.35 + Math.sin(t * 0.07 + 4) * 0.15;
  return 0.2 + 0.8 * Math.min(1, Math.max(0, n * 0.5 + 0.55));
};

/**
 * 時雨 (Shigure): fine streaks of a passing shower; ripples spread where you press (and where drops land).
 * particleField + pointerRipple + ambientTimer. Decorative.
 */
export function Shigure({ className, allowTouch, allowReducedMotion, demo, still, ...props }: ShigureProps) {
  const v = withDefaults(shigureParams, props);
  const ref = useRef<HTMLDivElement>(null);
  const ripples = useRef<Ripple[]>([]);
  const a = (v.angle * Math.PI) / 180;
  const dir = { x: Math.sin(a), y: Math.cos(a) };

  const create = (f: FieldState, initial: boolean): Streak => {
    const depth = Math.random();
    // spawn upwind so slanted rain still covers the whole width
    const spread = f.height * Math.abs(dir.x / dir.y);
    return {
      x: Math.random() * (f.width + spread) - (dir.x > 0 ? spread : 0),
      y: initial ? Math.random() * f.height : -Math.random() * f.height * 0.3 - 40,
      depth,
      k: Math.random(),
    };
  };

  const [enabled, field] = useParticleField<Streak>(ref, {
    count: (f) => Math.min(MAX_STREAKS, ((f.width * f.height) / AREA_PER_STREAK) * v.density),
    follow: false,
    allowTouch,
    allowReducedMotion,
    still,
    create,
    before: (ctx, f) => {
      ctx.strokeStyle = f.color(v.color);
      ctx.lineCap = 'round';
    },
    update: (p, f) => {
      const fall = (560 + p.depth * 720) * v.speed * f.dt;
      p.x += dir.x * fall;
      p.y += dir.y * fall;
      return p.y < f.height + 60;
    },
    draw: (ctx, p, f) => {
      const level = v.intermittent ? showers(f.time) : 1;
      const show = Math.min(1, (level - p.k) * 6);
      if (show <= 0) return;
      const len = (10 + p.depth * 24) * v.length;
      ctx.globalAlpha = Math.min(1, (0.3 + p.depth * 0.7) * v.opacity * show * gain(f.mode));
      ctx.lineWidth = 0.6 + p.depth * 0.8;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - dir.x * len, p.y - dir.y * len);
      ctx.stroke();
    },
    after: (ctx, f) => {
      const now = performance.now();
      const life = f.duration(v.motion) * RIPPLE_FACTOR;
      const list = (ripples.current = ripples.current.filter((r) => now - r.t0 < life * 1.4));
      ctx.strokeStyle = f.color(v.color);
      ctx.lineWidth = 1;
      for (const r of list) {
        for (const delay of RINGS) {
          const t = (now - r.t0) / life - delay;
          if (t <= 0 || t >= 1) continue;
          const ease = 1 - (1 - t) ** 3;
          const rx = (6 + ease * 90) * r.scale;
          ctx.globalAlpha = (1 - t) ** 2 * Math.min(1, v.opacity * RING * gain(f.mode)) * (1 - delay);
          ctx.beginPath();
          // a flat ellipse: water seen at an angle
          ctx.ellipse(r.x, r.y, rx, rx * 0.4, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      return list.length > 0;
    },
  });

  // press = a ripple; drops on the water now and then
  const puddle = v.puddle;
  const rippleOn = v.ripple;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || still) return;
    const add = (x: number, y: number, scale: number) => {
      ripples.current.push({ x, y, t0: performance.now(), scale });
      field.current?.wake();
    };
    const offPress = rippleOn ? pointerRipple(el, { allowTouch, allowReducedMotion, onRipple: ({ x, y }) => add(x, y, 1) }) : undefined;
    const timer =
      puddle > 0
        ? ambientTimer({
            mean: (demo ? 900 : 2600) / puddle,
            min: 280,
            onEvent: () => {
              const { width: w, height: h } = el.getBoundingClientRect();
              add(Math.random() * w, h * (0.45 + Math.random() * 0.5), 0.35 + Math.random() * 0.35);
            },
          })
        : undefined;
    timer?.start();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? timer?.start() : timer?.stop()));
    io.observe(el);
    return () => {
      offPress?.();
      timer?.stop();
      io.disconnect();
    };
  }, [enabled, still, demo, puddle, rippleOn, allowTouch, allowReducedMotion, field]);

  return (
    <div
      ref={ref}
      className={['nf-effect', 'nf-shigure', className].filter(Boolean).join(' ')}
      data-enabled={enabled || undefined}
      aria-hidden="true"
    />
  );
}

export const shigure = defineEffect({
  name: 'shigure',
  title: 'Shigure',
  nameJa: '時雨',
  description: '細い雨筋と、押した場所に広がる波紋。',
  component: Shigure,
  params: shigureParams,
  presets: [
    { id: 'shigure', label: '時雨', values: {} },
    { id: 'kirisame', label: '霧雨', values: { density: 1, speed: 0.5, length: 0.4, angle: 4, opacity: 0.3, puddle: 0.1, intermittent: false } },
    { id: 'yudachi', label: '夕立', values: { density: 0.9, speed: 1.8, length: 1.6, angle: 16, opacity: 0.4, puddle: 0.9, intermittent: false } },
  ],
  // the ripple ring is the strongest line
  contrast: (v, mode) => [{ role: v.color, alpha: Math.min(1, v.opacity * RING * gain(mode)) }],
  gallery: { theme: 'ocean', mode: 'dark' },
  primitives: ['particleField', 'pointerRipple', 'ambientTimer'],
});
