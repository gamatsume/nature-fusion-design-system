import { useEffect, type RefObject } from 'react';
import { POINTER_FOLLOW_OFF } from './pointerFollow';

/** A seeded point cloud as an SVG mask tile (irregular, unlike a CSS grid of dots). */
export function pointCloud(size: number, count: number, seed: number, radius: [number, number]): string {
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  let dots = '';
  for (let i = 0; i < count; i++) {
    const r = radius[0] + rand() * (radius[1] - radius[0]);
    const a = (0.35 + rand() * 0.65).toFixed(2);
    dots += `<circle cx='${(rand() * size).toFixed(1)}' cy='${(rand() * size).toFixed(1)}' r='${r.toFixed(2)}' fill-opacity='${a}'/>`;
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>${dots}</svg>`)}")`;
}

/**
 * Once, when the element first comes into view: the light sweeps across its right part, clear of the
 * text (Hero sets --nf-hero-text-end; no room or below pc = no sweep), then fades — shows that it reacts to the pointer. While it runs the element
 * has `data-intro` (CSS may light it brighter / wider). Skipped under reduced motion and on touch devices;
 * stops as soon as the pointer moves. Length = `--nf-motion-{motion}-duration` × `factor`.
 */
export function useIntroSweep(ref: RefObject<HTMLElement | null>, enabled: boolean, motion = 'swell', factor = 4) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || POINTER_FOLLOW_OFF.some((q) => window.matchMedia(q).matches)) return;
    let frame = 0;
    let stopped = false;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(frame);
      delete el.dataset.intro;
      window.removeEventListener('pointermove', stop);
    };
    const run = () => {
      const ms = (parseFloat(getComputedStyle(el).getPropertyValue(`--nf-motion-${motion}-duration`)) || 600) * factor;
      const { width: w, height: h } = el.getBoundingClientRect();
      // keep clear of the text (Hero: --nf-hero-text-end); no room on the right = no sweep
      const textEnd = parseFloat(getComputedStyle(el).getPropertyValue('--nf-hero-text-end')) || 0;
      const from = Math.max(w * 0.58, textEnd + w * 0.08);
      const to = w * 0.94;
      if (to - from < w * 0.1 || window.matchMedia('(max-width: 1023px)').matches) return stop();
      const t0 = performance.now();
      el.dataset.intro = '';
      const step = (now: number) => {
        if (stopped) return;
        const p = Math.min(1, (now - t0) / ms);
        const ease = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const x = from + (to - from) * ease;
        const y = h * (0.7 - 0.4 * Math.sin(ease * Math.PI));
        for (const k of ['x', 'trail-x']) el.style.setProperty(`--nf-pointer-${k}`, `${(k === 'x' ? x : x - w * 0.08).toFixed(1)}px`);
        for (const k of ['y', 'trail-y']) el.style.setProperty(`--nf-pointer-${k}`, `${y.toFixed(1)}px`);
        el.style.setProperty('--nf-pointer-active', p < 1 ? '1' : '0');
        if (p < 1) frame = requestAnimationFrame(step);
        else stop();
      };
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      window.addEventListener('pointermove', stop, { passive: true });
      run();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [ref, enabled, motion, factor]);
}
