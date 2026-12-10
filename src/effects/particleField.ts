import { useEffect, useRef, useState, type RefObject } from 'react';
import type { MotionName } from '../tokens';
import { effectColorRoles, readLight, type EffectColorRole, type EffectLight } from './params';
import { motionOffQueries, pointerFollow } from './pointerFollow';

export interface FieldState {
  /** CSS px. */
  width: number;
  height: number;
  /** Seconds since the last frame (max 0.05). */
  dt: number;
  /** Seconds since start. */
  time: number;
  /** Smoothed pointer (pointerFollow), px relative to the element; v = px / s. */
  pointer: { x: number; y: number; vx: number; vy: number; active: boolean };
  /** Resolved color of a semantic role (follows theme and mode). */
  color: (role: EffectColorRole) => string;
  /** Duration of a motion token (ms). */
  duration: (name: MotionName) => number;
  /** Light or dark, from the luminance of the surface color. */
  mode: 'light' | 'dark';
  /** The theme's light (--nf-light-angle / --nf-light-intensity): angle in rad (0 = from straight above, + = from the upper left), intensity 0–1. */
  light: EffectLight;
  /** One still frame (no motion). */
  still: boolean;
}

export interface ParticleFieldOptions<P> {
  /** Number of particles, or a function of the field (size). Changes add / remove. */
  count: number | ((field: FieldState) => number);
  /** New particle. `initial` = first fill (spread over the whole area). */
  create: (field: FieldState, initial: boolean) => P;
  /** Moves one particle. Return false to replace it with a new one. */
  update: (p: P, field: FieldState) => boolean;
  draw: (ctx: CanvasRenderingContext2D, p: P, field: FieldState) => void;
  /** Before the particles (e.g. a flash of the sky). */
  before?: (ctx: CanvasRenderingContext2D, field: FieldState) => void;
  /** After the particles (e.g. ripples). Return true while it still moves (keeps frames with count 0). */
  after?: (ctx: CanvasRenderingContext2D, field: FieldState) => boolean | void;
  /** Pointer smoothing (motion set). false = no pointer. Default: current. */
  follow?: MotionName | false;
  /** Cap of the canvas resolution. Default 2. */
  maxDpr?: number;
  allowTouch?: boolean;
  allowReducedMotion?: boolean;
  /** Virtual pointer on a slow path (pointerFollow demo). */
  demo?: boolean;
  /** Draws one still frame and stops (also under reduced motion / on touch). */
  still?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
}

export interface ParticleField<P> {
  /** Replaces callbacks / count (flags that change the setup need a new field). */
  update: (options: Partial<ParticleFieldOptions<P>>) => void;
  /** Requests frames again (after an event, when it was idle). */
  wake: () => void;
  destroy: () => void;
}

const COLOR_REFRESH_S = 0.5;
const FALLBACK_MS = 200;

/**
 * Canvas particle field on `element` (a <canvas> is added inside): creates, moves and draws particles,
 * resized to the element with devicePixelRatio capped by `maxDpr`.
 * Draws only while enabled, on screen and the tab is visible; with no particles and nothing moving, no frames.
 * Off under reduced motion and on touch devices (unless allowed), and while motion is paused. Returns a controller.
 */
export function particleField<P>(element: HTMLElement, initial: ParticleFieldOptions<P>): ParticleField<P> {
  let opts = initial;
  const noop: ParticleField<P> = { update: () => {}, wake: () => {}, destroy: () => {} };
  if (typeof window === 'undefined' || !window.matchMedia) return noop;
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  element.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return noop;
  }

  const offQueries = opts.still ? [] : motionOffQueries(opts);
  const colors = new Map<string, string>();
  const durations = new Map<string, number>();
  let colorsAt = -Infinity;
  const css = () => getComputedStyle(element);
  const field: FieldState = {
    width: 0,
    height: 0,
    dt: 0,
    time: 0,
    pointer: { x: 0, y: 0, vx: 0, vy: 0, active: false },
    color: (role) => {
      let c = colors.get(role);
      if (c === undefined) {
        c = css().getPropertyValue(effectColorRoles[role]).trim() || 'currentColor';
        colors.set(role, c);
      }
      return c;
    },
    mode: 'light',
    light: readLight(element),
    still: !!opts.still,
    duration: (name) => {
      let d = durations.get(name);
      if (d === undefined) {
        const ms = parseFloat(css().getPropertyValue(`--nf-motion-${name}-duration`));
        d = Number.isFinite(ms) && ms > 0 ? ms : FALLBACK_MS;
        durations.set(name, d);
      }
      return d;
    },
  };
  let particles: P[] = [];
  let raw = { x: 0, y: 0 };
  let prev = { x: 0, y: 0 };
  let frame = 0;
  let last = 0;
  let enabled = false;
  let visible = true;
  let filled = false;

  const resize = () => {
    const r = element.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, opts.maxDpr ?? 2);
    field.width = r.width;
    field.height = r.height;
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!filled && r.width > 0 && r.height > 0) {
      filled = true;
      particles = Array.from({ length: countOf() }, () => opts.create(field, true));
    }
  };

  const countOf = () => Math.max(0, Math.round(typeof opts.count === 'function' ? opts.count(field) : opts.count));
  const running = () => enabled && visible && !document.hidden;

  const tick = (now: number) => {
    frame = 0;
    if (!running()) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    field.dt = dt;
    field.time += dt;
    if (field.time - colorsAt > COLOR_REFRESH_S || colorsAt < 0) {
      colors.clear();
      durations.clear();
      colorsAt = field.time;
      field.mode = luminance(css().getPropertyValue('--nf-color-surface-fill')) < 0.4 ? 'dark' : 'light';
      field.light = readLight(element);
    }
    // pointer velocity from the smoothed position
    const p = field.pointer;
    p.x = raw.x;
    p.y = raw.y;
    p.vx += ((p.x - prev.x) / dt - p.vx) * 0.25;
    p.vy += ((p.y - prev.y) / dt - p.vy) * 0.25;
    prev = { x: p.x, y: p.y };

    // count changes: only the difference; new ones spread over the area (seen at once), extra ones drop out
    const n = countOf();
    if (particles.length > n) particles.length = n;
    while (particles.length < n) particles.push(opts.create(field, true));

    ctx.clearRect(0, 0, field.width, field.height);
    opts.before?.(ctx, field);
    for (let i = 0; i < particles.length; i++) {
      if (!opts.update(particles[i], field)) particles[i] = opts.create(field, false);
      opts.draw(ctx, particles[i], field);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    const moving = opts.after?.(ctx, field) === true;
    if (opts.still) return;
    if (particles.length > 0 || moving || Math.abs(p.vx) + Math.abs(p.vy) > 1) frame = requestAnimationFrame(tick);
    else last = 0;
  };

  const wake = () => {
    if (frame || !running()) return;
    frame = requestAnimationFrame(tick);
  };
  const halt = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };

  const sync = () => {
    const next = !offQueries.some((q) => q.matches);
    if (next !== enabled) {
      enabled = next;
      opts.onEnabledChange?.(enabled);
      if (!enabled) ctx.clearRect(0, 0, field.width, field.height);
    }
    if (running()) wake();
    else halt();
  };

  const ro =
    typeof ResizeObserver === 'undefined'
      ? undefined
      : new ResizeObserver(() => {
          resize();
          if (opts.still) wake();
        });
  ro?.observe(element);
  resize();
  const io =
    typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        });
  io?.observe(element);
  document.addEventListener('visibilitychange', sync);
  offQueries.forEach((q) => q.addEventListener('change', sync));

  // the pointer restarts on its own (follow / demo changes keep the particles)
  let stopPointer: (() => void) | undefined;
  const startPointer = () => {
    stopPointer?.();
    field.pointer.active = false;
    stopPointer =
      opts.follow === false
        ? undefined
        : pointerFollow(element, {
            follow: opts.follow ?? 'current',
            allowTouch: opts.allowTouch,
            allowReducedMotion: opts.allowReducedMotion,
            demo: opts.demo,
            still: opts.still,
            onPointer: (s) => {
              raw = { x: s.x, y: s.y };
              field.pointer.active = s.active;
              wake();
            },
          });
  };
  startPointer();
  raw = prev = { x: field.width / 2, y: field.height / 2 };
  sync();

  return {
    update(next) {
      const restart = ('follow' in next && next.follow !== opts.follow) || ('demo' in next && next.demo !== opts.demo);
      opts = { ...opts, ...next };
      if (restart) startPointer();
      wake();
    },
    wake,
    destroy() {
      halt();
      ro?.disconnect();
      io?.disconnect();
      stopPointer?.();
      document.removeEventListener('visibilitychange', sync);
      offQueries.forEach((q) => q.removeEventListener('change', sync));
      canvas.remove();
    },
  };
}

/**
 * React: runs particleField on `ref.current`. Callbacks and count follow every render;
 * follow / demo restart only the pointer; maxDpr / allowTouch / allowReducedMotion / still rebuild the field.
 * Returns [enabled, controller ref].
 */
export function useParticleField<P>(
  ref: RefObject<HTMLElement | null>,
  options: Omit<ParticleFieldOptions<P>, 'onEnabledChange'>,
): [boolean, RefObject<ParticleField<P> | null>] {
  const [enabled, setEnabled] = useState(false);
  const field = useRef<ParticleField<P> | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const { maxDpr, allowTouch, allowReducedMotion, still } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = particleField(el, { ...latest.current, onEnabledChange: setEnabled });
    field.current = f;
    return () => {
      f.destroy();
      field.current = null;
    };
  }, [ref, maxDpr, allowTouch, allowReducedMotion, still]);
  useEffect(() => {
    field.current?.update(latest.current);
  });
  return [enabled, field];
}

let probe: CanvasRenderingContext2D | null | undefined;
/** Relative luminance (0–1) of any CSS color (normalized by a 1×1 canvas). */
export function luminance(color: string): number {
  probe ??= document.createElement('canvas').getContext('2d');
  if (!probe) return 1;
  probe.fillStyle = '#fff';
  probe.fillStyle = color.trim() || '#fff';
  const hex = String(probe.fillStyle);
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return 1;
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

const sprites = new Map<string, HTMLCanvasElement>();
/**
 * A soft round sprite of `color` (cached): `core` = share of the radius at full strength (0–1).
 * Draw with drawImage(sprite, x - r, y - r, 2r, 2r) and globalAlpha.
 */
export function glowSprite(color: string, core = 0.2): HTMLCanvasElement {
  const key = `${color}|${core}`;
  let s = sprites.get(key);
  if (s) return s;
  s = document.createElement('canvas');
  s.width = s.height = 64;
  const g = s.getContext('2d')!;
  // solid color, then an alpha falloff (no grey fringe)
  g.fillStyle = color;
  g.fillRect(0, 0, 64, 64);
  g.globalCompositeOperation = 'destination-in';
  const fade = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, '#000');
  fade.addColorStop(core, '#000');
  fade.addColorStop(1, 'rgb(0 0 0 / 0)');
  g.fillStyle = fade;
  g.fillRect(0, 0, 64, 64);
  if (sprites.size > 64) sprites.clear();
  sprites.set(key, s);
  return s;
}
