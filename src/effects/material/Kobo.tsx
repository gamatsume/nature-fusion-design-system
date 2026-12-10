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
/** Brightest ray (alpha of scene-light before lightGain and --nf-light-ray-strength). */
const RAY_ALPHA_MAX = 0.24;
/** The shade outside the rays (light mode) grows from none at the top to full at this share of the height. */
const SHADE_FULL = 0.6;
/** Color stops of the fan of rays (across ±0.42 rad). */
const FAN_STOPS = 96;
/** Time of the still frame (s): rays at a settled sway. */
const STILL_TIME = 14;

/**
 * 光芒 (Kobo): rays of light from `--nf-light-angle` sway slowly; dust glows only inside them.
 * Colors: rays `--nf-color-scene-light`, motes `--nf-color-scene-glint`; brightness × lightGain(`--nf-light-intensity`)
 * × `--nf-light-ray-strength` (per mode). `--nf-light-ray-shade` > 0 (light mode): a shade of on-surface outside the rays.
 * Rays have soft edges (a conic gradient of gaussians) and widen and fade with distance.
 * A canvas layer (particleField; absolute, fills its positioned parent). Decorative.
 * Reduced motion / the page's motion pause: one still frame. Runs on touch devices (no pointer).
 */
export function Kobo({ strength = 1, motes = 90, seed = 5, className }: KoboProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useMotionStill();
  const rays = useRef<Ray[]>([]);
  const lit = useRef<{ c: number; w: number; a: number }[]>([]);
  const source = useRef({ x: 0, y: 0 });
  const fanCanvas = useRef<HTMLCanvasElement | null>(null);
  const rayTokens = useRef({ mode: '', at: -10, strength: 1, shade: 0 });
  if (!rays.current.length) {
    const r = seeded(seed);
    rays.current = Array.from({ length: RAY_COUNT }, () => ({ offset: (r() - 0.5) * 0.42, width: 0.012 + r() * 0.04, alpha: 0.1 + r() * (RAY_ALPHA_MAX - 0.1), phase: r() * 6 }));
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
      if (!w || !h) return;
      const time = t(f);
      const dx = Math.sin(f.light.angle);
      const dy = Math.cos(f.light.angle);
      const reach = Math.hypot(w, h) * 0.95;
      const sx = w / 2 - dx * reach;
      const sy = h / 2 - dy * reach;
      source.current = { x: sx, y: sy };
      const base = Math.atan2(dy, dx);
      // the mode's strength of the rays and of the shade outside them (--nf-light-ray-strength / -shade)
      const tk = rayTokens.current;
      if (ref.current && (tk.mode !== f.mode || f.time - tk.at > 1)) {
        const css = getComputedStyle(ref.current);
        const num = (name: string, fallback: number) => {
          const v = parseFloat(css.getPropertyValue(name));
          return Number.isFinite(v) ? v : fallback;
        };
        rayTokens.current = { mode: f.mode, at: f.time, strength: num('--nf-light-ray-strength', 1), shade: num('--nf-light-ray-shade', 0) };
      }
      const { strength: rayStrength, shade } = rayTokens.current;
      const gain = lightGain(f.light) * strength;
      // relative strength of each ray (its own brightness, breathing)
      const rel = rays.current.map((q, i) => (q.alpha / RAY_ALPHA_MAX) * (0.72 + 0.28 * Math.sin(time * 0.23 + i * 2.3)));
      lit.current = rays.current.map((q, i) => ({
        c: base + q.offset + 0.014 * Math.sin(time * 0.15 + q.phase),
        w: q.width,
        a: RAY_ALPHA_MAX * rel[i] * gain * rayStrength,
      }));

      // the rays as one soft fan around the source: a conic gradient of gaussians (soft edges; wider far away),
      // then a radial fade (clear near the source, strongest mid-way, faint far away)
      const fan = (fanCanvas.current ??= document.createElement('canvas'));
      const scale = Math.min(1, 640 / Math.max(w, h));
      fan.width = Math.max(1, Math.round(w * scale));
      fan.height = Math.max(1, Math.round(h * scale));
      const fc = fan.getContext('2d');
      if (!fc) return;
      fc.setTransform(scale, 0, 0, scale, 0, 0);
      fc.clearRect(0, 0, w, h);
      const span = 0.42;
      const start = base - Math.PI;
      const cg = fc.createConicGradient(start, sx, sy);
      cg.addColorStop(0, 'rgb(255 255 255 / 0)');
      for (let k = 0; k <= FAN_STOPS; k++) {
        const ang = base - span + (2 * span * k) / FAN_STOPS;
        let v = 0;
        for (let i = 0; i < lit.current.length; i++) {
          const q = lit.current[i];
          const d = (ang - q.c) / (q.w * 0.8);
          v += Math.exp(-d * d) * rel[i];
        }
        cg.addColorStop((ang - start) / (2 * Math.PI), `rgb(255 255 255 / ${Math.min(1, v).toFixed(3)})`);
      }
      cg.addColorStop(1, 'rgb(255 255 255 / 0)');
      fc.fillStyle = cg;
      fc.fillRect(0, 0, w, h);
      fc.globalCompositeOperation = 'destination-in';
      const rg = fc.createRadialGradient(sx, sy, 0, sx, sy, reach * 2);
      rg.addColorStop(0, 'rgb(0 0 0 / 0)');
      rg.addColorStop(0.3, 'rgb(0 0 0 / 0)');
      rg.addColorStop(0.55, 'rgb(0 0 0 / 1)');
      rg.addColorStop(1, 'rgb(0 0 0 / 0.05)');
      fc.fillStyle = rg;
      fc.fillRect(0, 0, w, h);
      fc.globalCompositeOperation = 'source-in';
      fc.fillStyle = f.color('scene-light');
      fc.fillRect(0, 0, w, h);
      fc.globalCompositeOperation = 'source-over';

      // light mode: a shade outside the rays (the rays are cut out of it). None at the top (the sky stays bright),
      // full from SHADE_FULL of the height down, among the shapes below
      if (shade > 0) {
        ctx.globalAlpha = shade * strength;
        const sg = ctx.createLinearGradient(0, 0, 0, h * SHADE_FULL);
        sg.addColorStop(0, 'rgb(0 0 0 / 0)');
        sg.addColorStop(1, f.color('on-surface'));
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.drawImage(fan, 0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.globalAlpha = Math.min(1, RAY_ALPHA_MAX * gain * rayStrength);
      ctx.drawImage(fan, 0, 0, w, h);
      ctx.globalAlpha = 1;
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
      if (b < 0.005) return;
      ctx.globalAlpha = Math.min(1, b * 5);
      ctx.fillStyle = f.color('scene-glint');
      ctx.beginPath();
      ctx.arc(x, y, m.z * 1.3, 0, Math.PI * 2);
      ctx.fill();
    },
  });

  return <div ref={ref} className={['nf-material-layer', 'nf-kobo', className].filter(Boolean).join(' ')} aria-hidden="true" />;
}
