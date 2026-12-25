import { useEffect, useRef, useState, type RefObject } from 'react';
import { effectColorRoles, type EffectColorRole } from './params';
import { motionOffQueries } from './pointerFollow';

/**
 * WebGL2 field: a canvas the caller draws with WebGL2 (bubble-net, Shinkai).
 * Same on / off rules as particleField: draws only while enabled, on screen and the tab is visible;
 * off under reduced motion and on touch devices (unless allowed) and while motion is paused (<html data-motion="paused">).
 * Off: one still frame (field.still = true) instead of a blank canvas.
 */

export type Rgb = [number, number, number];

export interface WebglFieldState {
  /** CSS px. */
  width: number;
  height: number;
  /** Drawing buffer px (capped by maxPixels / maxDpr). */
  pixelWidth: number;
  pixelHeight: number;
  dpr: number;
  /** Seconds since the last frame (max 0.05); 0 for a still frame. */
  dt: number;
  /** Seconds since start. */
  time: number;
  /** A semantic role as sRGB 0–1 (follows theme and mode; read again every 0.5 s). */
  rgb: (role: EffectColorRole) => Rgb;
  /** This frame is the still one (reduced motion, paused, `still`). */
  still: boolean;
  /** Playing (not a still frame). */
  running: boolean;
  canvas: HTMLCanvasElement;
}

export type WebglFieldStatus = 'running' | 'still' | 'idle' | 'unsupported' | 'lost';

export interface WebglFieldOptions<R> {
  /** Makes the resources (again after a restored context). Throw = unsupported. */
  setup: (gl: WebGL2RenderingContext, field: WebglFieldState) => R;
  draw: (gl: WebGL2RenderingContext, res: R, field: WebglFieldState) => void;
  /** After a size change (screen-size layers). */
  resize?: (gl: WebGL2RenderingContext, res: R, field: WebglFieldState) => void;
  dispose?: (gl: WebGL2RenderingContext, res: R) => void;
  /** Extensions it needs; an inner array = any one of them. Missing = unsupported. */
  requires?: readonly (string | readonly string[])[];
  /** Cap of drawing buffer pixels. Default 1280 × 720. */
  maxPixels?: number;
  /** Default 2. */
  maxDpr?: number;
  /** Default 60. */
  maxFps?: 30 | 60;
  allowTouch?: boolean;
  allowReducedMotion?: boolean;
  /** One still frame, no motion. */
  still?: boolean;
  onStatusChange?: (status: WebglFieldStatus) => void;
}

export interface WebglField<R> {
  /** Replaces callbacks and `still` (the other flags need a new field). */
  update: (options: Partial<WebglFieldOptions<R>>) => void;
  /** Draws the still frame again (values changed while still / idle). */
  redraw: () => void;
  destroy: () => void;
}

const COLOR_REFRESH_S = 0.5;
const MAX_DT = 0.05;

/** #rgb / #rrggbb: what the color roles resolve to in every theme. */
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

let probe: CanvasRenderingContext2D | null | undefined;
/**
 * Any CSS color → sRGB 0–1. Opaque hex is read as numbers: the first draw and read of a 2D canvas can hold the main
 * thread for tens of ms (N-008). Anything else (alpha, functions, wide gamut, names, invalid) is normalized by a 1×1 canvas.
 */
function toRgb(color: string): Rgb {
  if (HEX.test(color)) {
    const n = parseInt(color.length === 4 ? color.slice(1).replace(/./g, '$&$&') : color.slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  if (probe === undefined) {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    probe = c.getContext('2d', { willReadFrequently: true });
  }
  if (!probe) return [0, 0, 0];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = '#000';
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export function webglField<R>(element: HTMLElement, initial: WebglFieldOptions<R>): WebglField<R> {
  let opts = initial;
  const noop: WebglField<R> = { update: () => {}, redraw: () => {}, destroy: () => {} };
  if (typeof window === 'undefined' || !window.matchMedia) return noop;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  element.appendChild(canvas);

  let status: WebglFieldStatus | undefined;
  const setStatus = (s: WebglFieldStatus) => {
    if (s === status) return;
    status = s;
    opts.onStatusChange?.(s);
  };

  const colors = new Map<string, Rgb>();
  let colorsAt = -Infinity;
  const field: WebglFieldState = {
    width: 0,
    height: 0,
    pixelWidth: 1,
    pixelHeight: 1,
    dpr: 1,
    dt: 0,
    time: 0,
    still: !!opts.still,
    running: false,
    canvas,
    rgb: (role) => {
      let c = colors.get(role);
      if (!c) {
        c = toRgb(getComputedStyle(element).getPropertyValue(effectColorRoles[role]).trim() || '#000');
        colors.set(role, c);
      }
      return c;
    },
  };

  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  let res: R | undefined;
  const build = () => {
    res = undefined;
    if (!gl) return false;
    for (const ext of opts.requires ?? []) {
      const any = typeof ext === 'string' ? [ext] : ext;
      if (!any.some((e) => gl.getExtension(e))) return false;
    }
    try {
      res = opts.setup(gl, field);
      return true;
    } catch {
      return false;
    }
  };

  const offQueries = motionOffQueries(opts);
  let enabled = !offQueries.some((q) => q.matches);
  let visible = true;
  let frame = 0;
  let last = 0;
  let lost = false;
  let drawn = false;

  const resize = () => {
    const r = element.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, opts.maxDpr ?? 2, Math.sqrt((opts.maxPixels ?? 1280 * 720) / (w * h)));
    field.width = w;
    field.height = h;
    field.dpr = dpr;
    field.pixelWidth = canvas.width = Math.max(1, Math.round(w * dpr));
    field.pixelHeight = canvas.height = Math.max(1, Math.round(h * dpr));
    if (gl && res !== undefined && !lost) opts.resize?.(gl, res, field);
  };

  const refreshColors = () => {
    if (field.time - colorsAt > COLOR_REFRESH_S || colorsAt < 0 || field.still) {
      colors.clear();
      colorsAt = field.time;
    }
  };
  const paint = (dt: number, still: boolean) => {
    if (!gl || res === undefined || lost) return;
    field.dt = dt;
    field.time += dt;
    field.still = still;
    field.running = !still;
    refreshColors();
    opts.draw(gl, res, field);
    drawn = true;
  };

  const running = () => enabled && !opts.still && visible && !document.hidden && res !== undefined && !lost;
  const tick = (now: number) => {
    frame = 0;
    if (!running()) return;
    const step = (opts.maxFps ?? 60) === 30 ? 1 / 30 : 0;
    // first frame: paint now (at 30 fps, 1 / 60 alone never reached the step and `last` stayed 0)
    const gap = last ? (now - last) / 1000 : step || 1 / 60;
    if (gap + 0.004 < step) {
      frame = requestAnimationFrame(tick);
      return;
    }
    last = now;
    paint(Math.min(MAX_DT, gap), false);
    frame = requestAnimationFrame(tick);
  };
  const halt = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    field.running = false;
  };
  const drawStill = () => {
    halt();
    paint(0, true);
  };
  const sync = () => {
    enabled = !offQueries.some((q) => q.matches);
    if (res === undefined || lost) return;
    if (!enabled || opts.still) {
      drawStill();
      setStatus('still');
    } else if (running()) {
      if (!frame) frame = requestAnimationFrame(tick);
      setStatus('running');
    } else {
      halt();
      // first time off screen: one frame, so it is not blank when it comes into view
      if (!drawn) paint(0, true);
      setStatus('idle');
    }
  };

  // a lost canvas is painted white (with a broken mark) at its next repaint, e.g. a resize: hide it, so the host's
  // background shows. The caller's inline visibility is kept and put back.
  let visibility: [value: string, priority: string] | undefined;
  const hide = () => {
    visibility ??= [canvas.style.getPropertyValue('visibility'), canvas.style.getPropertyPriority('visibility')];
    canvas.style.setProperty('visibility', 'hidden');
  };
  const show = () => {
    if (visibility) canvas.style.setProperty('visibility', ...visibility);
    visibility = undefined;
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    halt();
    hide();
    setStatus('lost');
  };
  const onRestored = () => {
    lost = false;
    drawn = false;
    show();
    if (build()) {
      resize();
      sync();
    } else {
      hide();
      setStatus('unsupported');
    }
  };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  if (!build()) {
    setStatus('unsupported');
    return {
      ...noop,
      destroy() {
        canvas.removeEventListener('webglcontextlost', onLost);
        canvas.removeEventListener('webglcontextrestored', onRestored);
        canvas.remove();
      },
    };
  }

  resize();
  const ro =
    typeof ResizeObserver === 'undefined'
      ? undefined
      : new ResizeObserver(() => {
          resize();
          // a resize clears the canvas
          if (!running()) paint(0, true);
        });
  ro?.observe(element);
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
  sync();

  return {
    update(next) {
      const was = !!opts.still;
      opts = { ...opts, ...next };
      // still changes in place: the canvas, the context and the textures stay
      if (!!opts.still !== was) sync();
    },
    redraw() {
      if (!running()) paint(0, true);
    },
    destroy() {
      halt();
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      offQueries.forEach((q) => q.removeEventListener('change', sync));
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (gl && res !== undefined && !lost) opts.dispose?.(gl, res);
      // give the context back (browsers keep only a few)
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    },
  };
}

/**
 * React: runs webglField on `ref.current`. Callbacks follow every render;
 * maxPixels / maxDpr / maxFps / allowTouch / allowReducedMotion rebuild the field; `still` changes in place.
 * Returns [status, controller ref].
 */
export function useWebglField<R>(
  ref: RefObject<HTMLElement | null>,
  options: Omit<WebglFieldOptions<R>, 'onStatusChange'>,
): [WebglFieldStatus | undefined, RefObject<WebglField<R> | null>] {
  const [status, setStatus] = useState<WebglFieldStatus>();
  const field = useRef<WebglField<R> | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const { maxPixels, maxDpr, maxFps, allowTouch, allowReducedMotion } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = webglField(el, { ...latest.current, onStatusChange: setStatus });
    field.current = f;
    return () => {
      f.destroy();
      field.current = null;
    };
  }, [ref, maxPixels, maxDpr, maxFps, allowTouch, allowReducedMotion]);
  useEffect(() => {
    field.current?.update(latest.current);
  });
  return [status, field];
}
