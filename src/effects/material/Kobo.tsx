import { useRef } from 'react';
import { lightGain } from '../params';
import { useParticleField, type FieldState } from '../particleField';
import { seeded } from './noise';
import { useMotionStill } from './motion';
import './material.css';

export interface KoboProps {
  /** Brightness of the rays and the motes (× the theme's light, lightGain). Default 1. */
  strength?: number;
  /** Number of motes. Default 90. */
  motes?: number;
  /** Seed of the rays and motes. Default 5. */
  seed?: number;
  className?: string;
}

interface Mote {
  x: number;
  y: number;
  /** Depth: size and speed. */
  z: number;
  phase: number;
}
interface Ray {
  /** Offset from the light's direction (rad). */
  offset: number;
  /** Width (rad). */
  width: number;
  alpha: number;
  phase: number;
}

const RAY_COUNT = 7;
/** Time of the still frame (s): rays at a settled sway. */
const STILL_TIME = 14;

/**
 * 光芒 (Kobo): rays of light from `--nf-light-angle` sway slowly; dust glows only inside them.
 * Colors: rays `--nf-color-scene-light`, motes `--nf-color-scene-glint`; brightness × lightGain(`--nf-light-intensity`).
 * A canvas layer (particleField; absolute, fills its positioned parent). Decorative.
 * Reduced motion / the page's motion pause: one still frame. Runs on touch devices (no pointer).
 */
export function Kobo({ strength = 1, motes = 90, seed = 5, className }: KoboProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useMotionStill();
  const rays = useRef<Ray[]>([]);
  const lit = useRef<{ c: number; w: number; a: number }[]>([]);
  const source = useRef({ x: 0, y: 0 });
  if (!rays.current.length) {
    const r = seeded(seed);
    rays.current = Array.from({ length: RAY_COUNT }, () => ({ offset: (r() - 0.5) * 0.42, width: 0.012 + r() * 0.04, alpha: 0.1 + r() * 0.14, phase: r() * 6 }));
  }
  const rand = useRef(seeded(seed * 7 + 1));
  const t = (f: FieldState) => (f.still ? STILL_TIME : f.time);

  useParticleField<Mote>(ref, {
    count: motes,
    follow: false,
    allowTouch: true,
    still,
    create: () => {
      const r = rand.current;
      return { x: r(), y: r(), z: 0.4 + r() * 0.9, phase: r() * 6 };
    },
    update: () => true,
    before: (ctx, f) => {
      const { width: w, height: h } = f;
      const time = t(f);
      const dx = Math.sin(f.light.angle);
      const dy = Math.cos(f.light.angle);
      const reach = Math.hypot(w, h) * 0.95;
      const sx = w / 2 - dx * reach;
      const sy = h / 2 - dy * reach;
      source.current = { x: sx, y: sy };
      const base = Math.atan2(dy, dx);
      const gain = lightGain(f.light) * strength;
      lit.current = rays.current.map((q, i) => ({
        c: base + q.offset + 0.014 * Math.sin(time * 0.15 + q.phase),
        w: q.width,
        a: q.alpha * gain * (0.72 + 0.28 * Math.sin(time * 0.23 + i * 2.3)),
      }));
      const rgb = toRgb(ctx, f.color('scene-light'));
      const far = reach * 2.2;
      for (const q of lit.current) {
        // clear near the source, strongest mid-way, faint far away
        const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, reach * 2);
        g.addColorStop(0, `rgb(${rgb} / 0)`);
        g.addColorStop(0.3, `rgb(${rgb} / 0)`);
        g.addColorStop(0.55, `rgb(${rgb} / ${q.a})`);
        g.addColorStop(1, `rgb(${rgb} / ${q.a * 0.15})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + Math.cos(q.c - q.w / 2) * far, sy + Math.sin(q.c - q.w / 2) * far);
        ctx.lineTo(sx + Math.cos(q.c + q.w / 2) * far, sy + Math.sin(q.c + q.w / 2) * far);
        ctx.fill();
      }
    },
    draw: (ctx, m, f) => {
      const time = t(f);
      const x = ((((m.x + time * 0.004 * m.z + 0.01 * Math.sin(time * 0.3 + m.phase)) % 1) + 1) % 1) * f.width;
      const y = (((m.y + time * 0.006 * m.z) % 1) + 1) % 1 * f.height;
      const a = Math.atan2(y - source.current.y, x - source.current.x);
      let b = 0;
      for (const q of lit.current) {
        const d = (a - q.c) / (q.w * 0.6);
        b += Math.exp(-d * d) * q.a;
      }
      if (b < 0.01) return;
      ctx.globalAlpha = Math.min(1, b * 5);
      ctx.fillStyle = f.color('scene-glint');
      ctx.beginPath();
      ctx.arc(x, y, m.z * 1.3, 0, Math.PI * 2);
      ctx.fill();
    },
  });

  return <div ref={ref} className={['nf-material-layer', 'nf-kobo', className].filter(Boolean).join(' ')} aria-hidden="true" />;
}

/** "r g b" of any CSS color (normalized by the canvas: #rrggbb). */
export function toRgb(ctx: CanvasRenderingContext2D, color: string): string {
  ctx.fillStyle = '#fff';
  ctx.fillStyle = color;
  const hex = String(ctx.fillStyle);
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (m) {
    const n = parseInt(m[1], 16);
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
  }
  const v = hex.match(/[\d.]+/g);
  return v ? v.slice(0, 3).join(' ') : '255 255 255';
}
