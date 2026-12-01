import { useEffect, useRef, useState, type RefObject } from 'react';
import { particleField, type FieldState, type ParticleField } from './particleField';

export interface DisplacementFieldOptions {
  /**
   * Draws the source (unwarped) into `ctx`, in CSS px of the field. Called every frame before the warp,
   * so colors follow theme and mode. Only this drawing is warped: nothing else on the page.
   */
  source: (ctx: CanvasRenderingContext2D, field: FieldState) => void;
  /** Horizontal shift at its largest (px). Default 6. */
  amplitude?: number;
  /** Vertical shift at its largest (px), by column: horizontal lines turn wavy. Default amplitude × 0.4. */
  amplitudeY?: number;
  /** Wavelength of the warp down the field (px). Default 48. */
  wavelength?: number;
  /** Wavelength of the column (up / down) warp across the field (px). Default wavelength × 1.6. */
  wavelengthY?: number;
  /** Speed of the waves (1 = as designed). Default 1. */
  speed?: number;
  /** Rows / columns drawn per slice (px). Smaller = smoother, more draw calls. Default 2. */
  slice?: number;
  /** Strength of the sideways shift by height (0 = top, 1 = bottom) → 0–1. Default: 1 everywhere. */
  profile?: (y: number) => number;
  allowTouch?: boolean;
  allowReducedMotion?: boolean;
  /** One still frame (warped at t = 1.7 s), no motion. */
  still?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
}

export interface DisplacementField {
  /** Replaces source / amplitude / wavelength / speed / profile (flags that change the setup need a new field). */
  update: (options: Partial<DisplacementFieldOptions>) => void;
  destroy: () => void;
}

/** Smooth, non-repeating wave (−1…1) at y (px) and time t (s): three sines of unrelated periods. */
export const shimmer = (y: number, t: number, wavelength: number) => {
  const k = (Math.PI * 2) / wavelength;
  return Math.sin(y * k + t * 2.1) * 0.55 + Math.sin(y * k * 2.73 - t * 3.7 + 1.3) * 0.3 + Math.sin(y * k * 0.41 + t * 1.1 + 4.2) * 0.15;
};

/**
 * Warps a drawing on a canvas inside `element`: the source is drawn to an offscreen canvas, then copied
 * row slice by row slice, each shifted sideways by a moving wave, then column by column, each shifted up or down
 * by another wave — heat haze.
 * Lifecycle from particleField: canvas sized to the element (devicePixelRatio ≤ 2), frames only while enabled,
 * on screen and the tab is visible; off under reduced motion and on touch devices unless allowed, and while motion is paused.
 */
export function displacementField(element: HTMLElement, initial: DisplacementFieldOptions): DisplacementField {
  let opts = initial;
  if (typeof document === 'undefined') return { update: () => {}, destroy: () => {} };
  const off = document.createElement('canvas');
  const octx = off.getContext('2d');
  const mid = document.createElement('canvas');
  const mctx = mid.getContext('2d');
  let dpr = 1;

  const draw = (ctx: CanvasRenderingContext2D, f: FieldState) => {
    // not laid out yet: keep the frames coming (returning false would stop the field until something wakes it)
    if (!octx || !mctx || f.width <= 0 || f.height <= 0) return !!octx && !!mctx && !f.still;
    // the visible canvas' backing scale: same resolution offscreen
    dpr = ctx.getTransform().a || 1;
    const w = Math.round(f.width * dpr);
    const h = Math.round(f.height * dpr);
    for (const c of [off, mid])
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
    octx.setTransform(1, 0, 0, 1, 0, 0);
    octx.clearRect(0, 0, w, h);
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    opts.source(octx, f);

    // still: a frozen moment with the waves well bent (t = 1.7 s), not the rest position
    const t = f.still ? 1.7 : f.time * (opts.speed ?? 1);
    const ax = opts.amplitude ?? 6;
    const ay = opts.amplitudeY ?? ax * 0.4;
    const wl = Math.max(4, opts.wavelength ?? 48);
    const wly = Math.max(4, opts.wavelengthY ?? wl * 1.6);
    const slice = Math.max(1, opts.slice ?? 2);
    const profile = opts.profile ?? (() => 1);
    // 1: rows sideways (offscreen → mid)
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.clearRect(0, 0, w, h);
    const sl = Math.round(slice * dpr);
    for (let y = 0; y < f.height; y += slice) {
      const p = profile((y + slice / 2) / f.height);
      const dx = p > 0 ? shimmer(y, t, wl) * ax * p : 0;
      // a little wider than the field (by the amplitude each side): no gap at the edges when shifted
      mctx.drawImage(off, 0, Math.round(y * dpr), w, sl, Math.round((dx - ax) * dpr), Math.round(y * dpr), w + Math.round(2 * ax * dpr), sl);
    }
    // 2: columns up / down (mid → the visible canvas)
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    for (let x = 0; x < f.width; x += slice) {
      const dy = ay > 0 ? shimmer(x + wl * 0.5, t * 0.8 + 2, wly) * ay : 0;
      ctx.drawImage(mid, Math.round(x * dpr), 0, sl, h, Math.round(x * dpr), Math.round((dy - ay) * dpr), sl, h + Math.round(2 * ay * dpr));
    }
    ctx.restore();
    return !f.still;
  };

  const field: ParticleField<never> = particleField<never>(element, {
    count: 0,
    follow: false,
    create: () => undefined as never,
    update: () => false,
    draw: () => {},
    after: draw,
    allowTouch: opts.allowTouch,
    allowReducedMotion: opts.allowReducedMotion,
    still: opts.still,
    onEnabledChange: opts.onEnabledChange,
  });
  return {
    update(next) {
      opts = { ...opts, ...next };
      field.wake();
    },
    destroy() {
      field.destroy();
    },
  };
}

/**
 * React: runs displacementField on `ref.current`. source / amplitude / wavelength / speed / profile follow every
 * render; allowTouch / allowReducedMotion / still rebuild it. Returns whether it is enabled.
 */
export function useDisplacementField(ref: RefObject<HTMLElement | null>, options: Omit<DisplacementFieldOptions, 'onEnabledChange'>): boolean {
  const [enabled, setEnabled] = useState(false);
  const field = useRef<DisplacementField | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const { allowTouch, allowReducedMotion, still } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = displacementField(el, { ...latest.current, onEnabledChange: setEnabled });
    field.current = f;
    return () => {
      f.destroy();
      field.current = null;
    };
  }, [ref, allowTouch, allowReducedMotion, still]);
  useEffect(() => {
    field.current?.update(latest.current);
  });
  return enabled;
}
