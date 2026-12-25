import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RISE_ATTRIBUTE } from '../motion/riseOnView';
import { saturate, scaleRgb } from './color';
import { FRAG_DEEP, FRAG_MELT, FRAG_PHOTO, VERT } from './shinkai.shaders';
import { lightGain, readLight } from './params';
import { useWebglField, type Rgb, type WebglFieldOptions, type WebglFieldState } from './webglField';
import './shinkai.css';

export type ShinkaiPattern = 'melt' | 'photo' | 'deep';

export interface ShinkaiProps {
  /**
   * melt = the underwater photo's scene redrawn without a photo (the light melts and sways); photo = effects on an
   * underwater photo (`src`); deep = caustics and a fan of shafts, without a photo. Default melt.
   */
  pattern?: ShinkaiPattern;
  /** photo: URL of the photo. None = photo draws nothing (the fallback background shows). */
  src?: string;
  /** Fixes the amount of light (0–1). None = `--nf-rise` at the element (none = 1). */
  rise?: number;
  /** One still frame, no motion. Default false. */
  still?: boolean;
  /** Runs on touch devices too (`pointer: coarse`). Default false: one still frame there. */
  allowTouch?: boolean;
  /** Runs under prefers-reduced-motion. Default false. The page's motion pause still stops it. */
  allowReducedMotion?: boolean;
  /** melt: the small lights round the source (the melting balls, the two drops, the warm discs). false = without them; the shaft, glow and motes stay. Default true. */
  glints?: boolean;
  className?: string;
}

/** @deprecated The old class (DeepWater), kept on the host for styles that target it. Removed in V2. */
const DEPRECATED_CLASS = 'nf-deep-water';

/** Cap of drawing buffer pixels and DPR (keeps the grain, lighter). */
const MAX_PIXELS = 1600 * 1000;
const MAX_DPR = 1.5;
/** Time (s) of the still frame: the pattern has grown by then. Motion continues from it. */
const STILL_TIME = 42;
/** Longest redraw loop while a stopped field follows a rise (ms). */
const RISE_LOOP_MAX_MS = 20000;

type Colors = Record<'ink' | 'deep' | 'mid' | 'high' | 'white' | 'page' | 'warm', (f: WebglFieldState) => Rgb>;
/** Color of the shader's uniforms ← roles (rule: brightness × factor, saturation × up to 3). photo and deep. */
const COLORS: Colors = {
  ink: (f: WebglFieldState) => scaleRgb(f.rgb('surface'), 0.12),
  // the page's ground, brighter: deep navy (primary-container is the same lightness but greener)
  deep: (f: WebglFieldState) => scaleRgb(f.rgb('surface'), 2),
  mid: (f: WebglFieldState) => saturate(scaleRgb(f.rgb('inverse-primary'), 1.15), 2.6),
  high: (f: WebglFieldState) => saturate(f.rgb('primary'), 1.9),
  white: (f: WebglFieldState) => f.rgb('on-surface'),
  page: (f: WebglFieldState) => f.rgb('surface'),
  warm: (f: WebglFieldState) => f.rgb('effect-sunlight'),
};
/** melt: the photo's colors: the water navy near black, the shaft a dull blue, the core white, the glints yellower. */
const COLORS_MELT: Colors = {
  ink: (f) => saturate(scaleRgb(f.rgb('surface'), 0.5), 1.2),
  deep: (f) => saturate(scaleRgb(f.rgb('surface-container-low'), 0.45), 1.3),
  mid: (f) => saturate(f.rgb('secondary-container'), 1.3),
  high: (f) => saturate(scaleRgb(f.rgb('primary'), 0.8), 1.2),
  white: (f) => f.rgb('on-surface'),
  page: (f) => f.rgb('surface'),
  warm: (f) => saturate(f.rgb('effect-sunlight'), 3),
};
const UNIFORMS = ['uRes', 'uUnit', 'uDpr', 'uTime', 'uRise', 'uAngle', 'uGain', 'uGlints', 'uImg', 'uImgSize', ...Object.keys(COLORS).map((k) => 'u' + k[0].toUpperCase() + k.slice(1))] as const;

interface Res {
  prog: WebGLProgram;
  buf: WebGLBuffer | null;
  tex: WebGLTexture | null;
  u: Record<string, WebGLUniformLocation | null>;
  /** photo: the texture is loaded. melt, deep: always. */
  ready: boolean;
  disposed: boolean;
}

/** A number from a CSS custom property at `el`; undefined when not a number. */
function cssNumber(el: Element, name: string) {
  const v = parseFloat(getComputedStyle(el).getPropertyValue(name));
  return Number.isFinite(v) ? v : undefined;
}

/**
 * Deep sea (Shinkai): looking up from deep water at the far surface. WebGL2 on webglField.
 * melt = the photo's scene without a photo: a shaft from a source on the surface, metaball glints that melt
 * together, breathing light, a slow warp, bokeh and motes; photo = an underwater photo with ripples, glow, the
 * breathing beam and warm motes; deep = caustics, a fan of light shafts (tilted by --nf-light-angle) and marine snow.
 * Light = --nf-rise (0 = dim, 1 = full). Length unit = --nf-scene-unit (px), else its own height.
 * Off (reduced motion, touch, paused, `still`, data-motion="paused" on an ancestor): one still frame.
 * Made for Ocean (its roles and `current`); other themes are not tuned. Decorative.
 */
export function Shinkai(props: ShinkaiProps) {
  const { pattern = 'melt', src } = props;
  // pattern and src change the setup: a new field
  return <ShinkaiField key={`${pattern} ${src ?? ''}`} {...props} pattern={pattern} />;
}

function ShinkaiField({ pattern, src, rise, still, allowTouch, allowReducedMotion, glints = true, className }: ShinkaiProps & { pattern: ShinkaiPattern }) {
  const ref = useRef<HTMLDivElement>(null);
  // data-motion="paused" on an ancestor (the docs' "paused" samples) = still. Not on <html>: that is the page's own
  // pause, which webglField follows (it can be resumed)
  const [pausedAbove, setPausedAbove] = useState(false);
  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    const read = () => {
      // from the nearest up: <html> is last, so a sample inside a paused page is found first
      const above = parent?.closest('[data-motion="paused"]');
      setPausedAbove(!!above && above !== document.documentElement);
    };
    read();
    // an ancestor may be paused or resumed later: watch the ancestors only, not the rest of the page
    if (typeof MutationObserver === 'undefined') return;
    const mo = new MutationObserver(read);
    for (let el = parent; el && el !== document.documentElement; el = el.parentElement) mo.observe(el, { attributes: true, attributeFilter: ['data-motion'] });
    return () => mo.disconnect();
  }, []);
  const riseRef = useRef(rise);
  riseRef.current = rise;
  const glintsRef = useRef(glints);
  glintsRef.current = glints;

  const options: Omit<WebglFieldOptions<Res>, 'onStatusChange'> = {
    maxPixels: MAX_PIXELS,
    maxDpr: MAX_DPR,
    maxFps: 30,
    allowTouch,
    allowReducedMotion,
    still: still || pausedAbove,
    setup: (gl) => {
      const host = ref.current!;
      const compile = (type: number, text: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, text);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, { melt: FRAG_MELT, photo: FRAG_PHOTO, deep: FRAG_DEEP }[pattern]));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(prog, n)]));
      const res: Res = { prog, buf, tex: null, u, ready: pattern !== 'photo', disposed: false };
      host.toggleAttribute('data-ready', res.ready);
      if (pattern === 'photo' && src) {
        const img = new Image();
        img.decoding = 'async';
        if (new URL(src, location.href).origin !== location.origin) img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (res.disposed || gl.isContextLost()) return;
          const tex = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.uniform1i(u.uImg, 0);
          gl.uniform2f(u.uImgSize, img.naturalWidth, img.naturalHeight);
          res.tex = tex;
          res.ready = true;
          host.setAttribute('data-ready', '');
          controller.current?.redraw();
        };
        img.src = src;
      }
      return res;
    },
    draw: (gl, res, f) => {
      if (!res.ready) return;
      const host = ref.current;
      if (!host) return;
      const u = res.u;
      const fixed = riseRef.current;
      const r = fixed ?? cssNumber(host, '--nf-rise') ?? 1;
      const unit = cssNumber(host, '--nf-scene-unit') ?? f.height;
      const light = readLight(host);
      gl.viewport(0, 0, f.pixelWidth, f.pixelHeight);
      gl.uniform2f(u.uRes, f.pixelWidth, f.pixelHeight);
      gl.uniform1f(u.uUnit, Math.max(unit, 1) * f.dpr);
      gl.uniform1f(u.uDpr, f.dpr);
      gl.uniform1f(u.uTime, STILL_TIME + (f.still ? 0 : f.time));
      gl.uniform1f(u.uRise, Math.min(1, Math.max(0, r)));
      gl.uniform1f(u.uGlints, glintsRef.current ? 1 : 0);
      gl.uniform1f(u.uAngle, light.angle);
      gl.uniform1f(u.uGain, lightGain(light));
      for (const [k, color] of Object.entries(pattern === 'melt' ? COLORS_MELT : COLORS)) gl.uniform3fv(u['u' + k[0].toUpperCase() + k.slice(1)], color(f));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose: (gl, res) => {
      res.disposed = true;
      gl.deleteTexture(res.tex);
      gl.deleteBuffer(res.buf);
      gl.deleteProgram(res.prog);
    },
  };
  const [status, controller] = useWebglField(ref, options);

  // off: draw the still frame again on the next frame (so it reaches the screen)
  useEffect(() => {
    if (status !== 'still' && status !== 'idle') return;
    const id = requestAnimationFrame(() => controller.current?.redraw());
    return () => cancelAnimationFrame(id);
  }, [status, rise, glints, controller]);

  // still (touch without allowTouch, `still`): follow an ancestor's [data-nf-rise] (riseOnView) —
  // redraw every frame while rising, once when it settles or goes back to deep
  useEffect(() => {
    const host = ref.current;
    if (status !== 'still' || rise !== undefined || !host || typeof MutationObserver === 'undefined') return;
    let frame = 0;
    let last = 0;
    let started = 0;
    let root: Element | null = null;
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const once = () => {
      stop();
      frame = requestAnimationFrame(() => {
        frame = 0;
        controller.current?.redraw();
      });
    };
    const loop = (now: number) => {
      frame = 0;
      const state = root?.getAttribute(RISE_ATTRIBUTE);
      // surface before the transition reached 1 (riseOnView's fallback): keep going, up to RISE_LOOP_MAX_MS
      const forming = state === 'rising' || (state === 'surface' && (cssNumber(host, '--nf-rise') ?? 1) < 0.999);
      if (!forming || now - started > RISE_LOOP_MAX_MS) {
        controller.current?.redraw();
        return;
      }
      if (now - last >= 1000 / 30 - 4) {
        last = now;
        controller.current?.redraw();
      }
      frame = requestAnimationFrame(loop);
    };
    const follow = (el: Element) => {
      root = el;
      if (el.getAttribute(RISE_ATTRIBUTE) === 'rising') {
        if (!frame) {
          started = performance.now();
          frame = requestAnimationFrame(loop);
        }
      } else if (!frame || el.getAttribute(RISE_ATTRIBUTE) !== 'surface') once();
    };
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName === '--nf-rise' && e.target instanceof Element && e.target.contains(host)) once();
    };
    // the root may get the attribute after this effect runs (riseOnView runs in the parent's effect)
    const mo = new MutationObserver((records) => {
      for (const r of records) if (r.target instanceof Element && r.target.contains(host)) follow(r.target);
    });
    mo.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: [RISE_ATTRIBUTE] });
    const current = host.closest(`[${RISE_ATTRIBUTE}]`);
    if (current) follow(current);
    document.addEventListener('transitionend', onTransitionEnd, true);
    return () => {
      stop();
      mo.disconnect();
      document.removeEventListener('transitionend', onTransitionEnd, true);
    };
  }, [status, rise, controller]);

  return <div ref={ref} className={['nf-shinkai', DEPRECATED_CLASS, className].filter(Boolean).join(' ')} data-pattern={pattern} aria-hidden="true" />;
}
