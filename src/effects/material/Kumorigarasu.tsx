import { useEffect, useRef } from 'react';
import { effectColorRoles } from '../params';
import { seeded } from './noise';
import { isMotionStill, subscribeStill } from './motion';
import { luminance } from '../particleField';
import './material.css';

export interface KumorigarasuProps {
  /** Image to fog. Default: the first <img> in the parent (e.g. Media's frame). Without one: veil and drops only, no blur. */
  src?: string;
  /** Wipes one stroke when it first comes into view. Default true. */
  hint?: boolean;
  className?: string;
}

/** Share of the veil over the blurred image. */
const VEIL = 0.5;
/** Blur: the image drawn at 1 / this size, then stretched back. */
const SHRINK = 16;
const DROPS = 220;
/** Dark mode: fewer, dimmer drops (bright dots on a dark veil read as snow or stars). */
const DROPS_DARK = 70;
const DROP_ALPHA = { light: [0.08, 0.3], dark: [0.04, 0.12] } as const;
/** The trail stays clear this long after the last stroke (ms). */
const REFOG_HOLD_MS = 1800;
/** Then every step (ms) it fogs again by this alpha: half fogged about 5.5 s after the stroke (1.8 s + 37 steps). */
const REFOG_STEP_MS = 100;
const REFOG_ALPHA = 0.0186;
/** Steps until the trail is gone (then no more frames): about 14 s after the stroke. By then 8-bit alpha stops shrinking
 * (about 10% left), so the last step clears the rest. */
const REFOG_STEPS = 120;
/** The first stroke (ms). */
const HINT_MS = 1400;

/**
 * 曇り硝子 (Kumorigarasu): a window fogged by breath over an image. The trail of the pointer (or a finger) clears,
 * stays clear 1.8 s, then fogs again slowly (about half 5.5 s after the stroke). Canvas: the image shrunk and stretched back (blur) + `--nf-color-effect-veil` 50%
 * + drops (`--nf-color-scene-glint`). Decorative images only: it is cleared by a pointer alone (not by keyboard).
 * The canvas takes no pointer events; the trail is read on the closest `.nf-media` (else the positioned parent),
 * so links and controls under it stay reachable. Reduced motion / the page's motion pause: no fog (the clear image).
 * A layer (absolute, fills its positioned parent). The image under it keeps its alternative text.
 */
export function Kumorigarasu({ src, hint = true, className }: KumorigarasuProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !box || !ctx) return;
    const fog = document.createElement('canvas');
    const wipes = document.createElement('canvas');
    const fc = fog.getContext('2d')!;
    const wc = wipes.getContext('2d')!;
    let img: HTMLImageElement | null = null;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;
    let visible = false;
    let refogLeft = 0;
    let refogAt = 0;
    let wipedAt = 0;
    let hintStart = -1;
    let hintDone = !hint;
    let last: [number, number] | null = null;
    let hintLast: [number, number] | null = null;

    const color = (role: keyof typeof effectColorRoles) => getComputedStyle(canvas).getPropertyValue(effectColorRoles[role]).trim() || '#fff';
    const findImage = () => {
      if (src) {
        if (img?.getAttribute('src') !== src) {
          img = new Image();
          img.addEventListener('load', build);
          img.src = src;
        }
        return img;
      }
      const found = box.querySelector('img');
      if (found !== img) {
        img?.removeEventListener('load', build);
        img = found;
        img?.addEventListener('load', build);
      }
      return img;
    };

    function build() {
      const r = box!.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      for (const c of [canvas!, fog]) if (c.width !== pw || c.height !== ph) ((c.width = pw), (c.height = ph));
      if (wipes.width !== pw || wipes.height !== ph) ((wipes.width = pw), (wipes.height = ph));
      fc.clearRect(0, 0, pw, ph);
      const im = findImage();
      if (im?.complete && im.naturalWidth) {
        const t = document.createElement('canvas');
        t.width = Math.max(2, Math.round(w / SHRINK));
        t.height = Math.max(2, Math.round(h / SHRINK));
        const s = Math.max(t.width / im.naturalWidth, t.height / im.naturalHeight);
        const dw = im.naturalWidth * s;
        const dh = im.naturalHeight * s;
        t.getContext('2d')!.drawImage(im, (t.width - dw) / 2, (t.height - dh) / 2, dw, dh);
        fc.imageSmoothingEnabled = true;
        fc.imageSmoothingQuality = 'high';
        fc.drawImage(t, 0, 0, pw, ph);
      }
      fc.fillStyle = color('effect-veil');
      fc.globalAlpha = im?.complete && im.naturalWidth ? VEIL : 1 - (1 - VEIL) / 2;
      fc.fillRect(0, 0, pw, ph);
      const r2 = seeded(31);
      fc.fillStyle = color('scene-glint');
      const dark = luminance(color('surface')) < 0.4;
      const [a0, a1] = DROP_ALPHA[dark ? 'dark' : 'light'];
      for (let i = 0; i < (dark ? DROPS_DARK : DROPS); i++) {
        fc.globalAlpha = a0 + r2() * (a1 - a0);
        fc.beginPath();
        fc.arc(r2() * pw, r2() * ph, (0.6 + r2() * 2.2) * dpr, 0, Math.PI * 2);
        fc.fill();
      }
      fc.globalAlpha = 1;
      render();
    }

    const render = () => {
      if (!fog.width) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // motion stopped: no fog at all (the clear image)
      if (isMotionStill()) return;
      ctx.drawImage(fog, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(wipes, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    };

    const wipe = (x0: number, y0: number, x1: number, y1: number) => {
      // the soft edge (shadow) is for the stroke only: left on, it would also fall on every refog step and double it
      wc.save();
      wc.lineCap = 'round';
      wc.strokeStyle = '#000';
      wc.shadowColor = '#000';
      wc.shadowBlur = 22 * dpr;
      wc.lineWidth = Math.max(44, w * 0.07) * dpr;
      wc.beginPath();
      wc.moveTo(x0 * dpr, y0 * dpr);
      wc.lineTo(x1 * dpr, y1 * dpr);
      wc.stroke();
      wc.restore();
      refogLeft = REFOG_STEPS;
      wipedAt = performance.now();
    };

    // the first stroke: a slow arc across the lower middle
    const hintAt = (u: number): [number, number] => [w * (0.18 + 0.5 * u), h * (0.58 - 0.14 * Math.sin(u * Math.PI))];
    const runHint = (now: number) => {
      if (hintDone || isMotionStill()) return;
      if (hintStart < 0) hintStart = now;
      const u = Math.min(1, (now - hintStart) / HINT_MS);
      const q = hintAt(u);
      if (hintLast) wipe(hintLast[0], hintLast[1], q[0], q[1]);
      hintLast = q;
      if (u >= 1) hintDone = true;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      runHint(now);
      // fogs again, unless motion is stopped
      if (refogLeft > 0 && !isMotionStill() && now - wipedAt >= REFOG_HOLD_MS && now - refogAt >= REFOG_STEP_MS) {
        refogAt = now;
        refogLeft--;
        wc.globalCompositeOperation = 'destination-out';
        wc.fillStyle = refogLeft === 0 ? '#000' : `rgb(0 0 0 / ${REFOG_ALPHA})`;
        wc.fillRect(0, 0, wipes.width, wipes.height);
        wc.globalCompositeOperation = 'source-over';
      }
      render();
      if (!isMotionStill() && (!hintDone || refogLeft > 0)) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    // the pointer is read on the Media root (or the parent): the canvas itself takes no pointer events
    const target: HTMLElement = canvas.closest<HTMLElement>('.nf-media') ?? box;
    const onMove = (e: PointerEvent) => {
      if (isMotionStill()) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      hintDone = true;
      wipe(last ? last[0] : x, last ? last[1] : y, x, y);
      last = [x, y];
      render();
      wake();
    };
    const onEnd = () => (last = null);
    target.addEventListener('pointermove', onMove);
    target.addEventListener('pointerleave', onEnd);
    target.addEventListener('pointerup', onEnd);
    target.addEventListener('pointercancel', onEnd);

    const ro = new ResizeObserver(() => build());
    ro.observe(box);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(box);
    // theme / mode: the veil and drops change color
    const mo = new MutationObserver(() => build());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme'] });
    // the image is put in (or changes) after the layer
    const images = new MutationObserver(() => build());
    images.observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', build);
    const offStill = subscribeStill(() => {
      render();
      wake();
    });
    document.addEventListener('visibilitychange', wake);
    build();
    wake();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      images.disconnect();
      scheme.removeEventListener('change', build);
      offStill();
      document.removeEventListener('visibilitychange', wake);
      img?.removeEventListener('load', build);
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerleave', onEnd);
      target.removeEventListener('pointerup', onEnd);
      target.removeEventListener('pointercancel', onEnd);
    };
  }, [src, hint]);
  return <canvas ref={ref} className={['nf-material-layer', 'nf-kumorigarasu', className].filter(Boolean).join(' ')} aria-hidden="true" />;
}
