// No React: the core of useRiseOnView. Also read by effects (getComputedStyle(el).getPropertyValue('--nf-rise')).
import { isMotionPaused, subscribeMotionPaused } from '../components/MotionPreference/motionPause';
import './rise.css';

/** Attribute on the root that drives --nf-rise (rise.css). No attribute = 1 (formed). */
export const RISE_ATTRIBUTE = 'data-nf-rise';
/** Attribute on the element whose appearance starts the rise (Utakata with drive="rise" sets it on itself). */
export const RISE_TARGET_ATTRIBUTE = 'data-nf-rise-target';

/** deep = melted (out of view), rising = forming, surface = formed. */
export type RiseState = 'deep' | 'rising' | 'surface';

export interface RiseOnViewOptions {
  /** Starts the rise when this much of it is in view. Default: the root's [data-nf-rise-target], else the root. */
  target?: Element | null;
  /** Share of the target in view that starts the rise. Default: 0.6. */
  threshold?: number;
  /** Called when the rise has finished (state surface). */
  onSettle?: () => void;
}

/** Used when the transition length cannot be read. */
const FALLBACK_MS = 15000;
/** Added to the transition length before the fallback switch to surface (transitionend never comes without @property). */
const FALLBACK_SLACK_MS = 1000;
/** While --nf-rise is still below 1 (a slow tab, slowed animations), the fallback waits again for the part left
 * (at the pace so far), at least FALLBACK_RETRY_MIN_MS, until the rise has taken FALLBACK_MAX_FACTOR × its length. */
const FALLBACK_RETRY_MIN_MS = 200;
const FALLBACK_MAX_FACTOR = 8;

/** The --nf-rise transition length on `el` in ms (rise.css: current × 12, or --nf-rise-duration). */
function riseDurationMs(el: Element): number {
  const cs = getComputedStyle(el);
  const props = cs.transitionProperty.split(',').map((p) => p.trim());
  const durations = cs.transitionDuration.split(',').map((d) => d.trim());
  const i = props.indexOf('--nf-rise');
  if (i < 0) return FALLBACK_MS;
  const d = durations[i % durations.length] ?? '';
  const n = parseFloat(d);
  if (!Number.isFinite(n)) return FALLBACK_MS;
  return d.endsWith('ms') ? n : n * 1000;
}

/**
 * Drives --nf-rise on `root`: melted (deep) while out of view, forms once (rising → surface) when `target` is in view.
 * prefers-reduced-motion, <html data-motion="paused"> or an ancestor's data-motion="paused": no attribute (= 1, formed).
 * Returns the cleanup.
 */
export function riseOnView(root: HTMLElement, options: RiseOnViewOptions = {}): () => void {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return () => {};
  const target = options.target ?? root.querySelector(`[${RISE_TARGET_ATTRIBUTE}]`) ?? root;
  const threshold = options.threshold ?? 0.6;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let state: RiseState | null = null;
  let visible = false;
  let timer = 0;
  let startedAt = 0;
  let durationMs = 0;

  const allowed = () => !reduce.matches && !isMotionPaused() && !root.closest('[data-motion="paused"]');
  const set = (next: RiseState | null) => {
    state = next;
    if (next) root.setAttribute(RISE_ATTRIBUTE, next);
    else root.removeAttribute(RISE_ATTRIBUTE);
  };
  /** formed and still */
  const still = () => {
    window.clearTimeout(timer);
    set(null);
  };
  /** back to melted, without a transition */
  const sink = () => {
    window.clearTimeout(timer);
    set('deep');
  };
  const settle = () => {
    if (state !== 'rising') return;
    window.clearTimeout(timer);
    set('surface');
    options.onSettle?.();
  };
  /** the fallback switch: only once --nf-rise has reached 1 (bounded) */
  const settleLate = () => {
    if (state !== 'rising') return;
    const v = parseFloat(getComputedStyle(root).getPropertyValue('--nf-rise'));
    const elapsed = performance.now() - startedAt;
    const limit = durationMs * FALLBACK_MAX_FACTOR + FALLBACK_SLACK_MS;
    if (Number.isFinite(v) && v < 0.999 && elapsed < limit) {
      const left = v > 0 ? (elapsed * (1 - v)) / v : durationMs;
      timer = window.setTimeout(settleLate, Math.min(Math.max(left, FALLBACK_RETRY_MIN_MS), limit - elapsed));
      return;
    }
    settle();
  };
  const rise = () => {
    window.clearTimeout(timer);
    set('deep');
    void root.offsetHeight; // start the transition from 0
    set('rising');
    startedAt = performance.now();
    durationMs = riseDurationMs(root);
    timer = window.setTimeout(settleLate, durationMs + FALLBACK_SLACK_MS);
  };
  const onTransitionEnd = (e: TransitionEvent) => {
    if (e.target === root && e.propertyName === '--nf-rise') settle();
  };

  const rootObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!allowed()) return still();
    if (!visible) sink();
  });
  const targetObserver = new IntersectionObserver(
    ([entry]) => {
      if (!allowed()) return still();
      if (entry.intersectionRatio >= threshold && state === 'deep') rise();
    },
    { threshold: [threshold] },
  );
  const onPreference = () => {
    if (!allowed()) still();
    else if (!visible) sink();
  };

  if (allowed()) sink();
  else still();
  root.addEventListener('transitionend', onTransitionEnd);
  rootObserver.observe(root);
  targetObserver.observe(target);
  reduce.addEventListener('change', onPreference);
  const unsubscribe = subscribeMotionPaused(onPreference);
  return () => {
    window.clearTimeout(timer);
    root.removeEventListener('transitionend', onTransitionEnd);
    rootObserver.disconnect();
    targetObserver.disconnect();
    reduce.removeEventListener('change', onPreference);
    unsubscribe();
    root.removeAttribute(RISE_ATTRIBUTE);
  };
}
