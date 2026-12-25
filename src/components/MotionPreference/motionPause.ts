// No React: also used by the effect primitives (@nature-fusion/design-system/effects).

/** Attribute on <html> while motion is paused: data-motion="paused". */
export const MOTION_ATTRIBUTE = 'data-motion';
export const MOTION_PAUSED = 'paused';
/** On <html> while the choice on this page could not be saved: a page restored by back / forward keeps it (also in motionScriptCore.ts). */
export const MOTION_UNSAVED_ATTRIBUTE = 'data-motion-unsaved';

/** Motion is paused on this page (<html data-motion="paused">). */
export function isMotionPaused(): boolean {
  return typeof document !== 'undefined' && document.documentElement.getAttribute(MOTION_ATTRIBUTE) === MOTION_PAUSED;
}

const listeners = new Set<() => void>();
let observer: MutationObserver | undefined;
let last = false;

/** Calls `listener` when <html data-motion> changes. Returns the unsubscribe. */
export function subscribeMotionPaused(listener: () => void): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return () => {};
  listeners.add(listener);
  if (!observer) {
    last = isMotionPaused();
    observer = new MutationObserver(() => {
      const now = isMotionPaused();
      if (now === last) return;
      last = now;
      listeners.forEach((l) => l());
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: [MOTION_ATTRIBUTE] });
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };
}

/** Sets or removes <html data-motion="paused">; saves the choice under `storageKey` (null = not saved). */
export function setMotionPaused(paused: boolean, storageKey: string | null = 'nf-motion') {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (paused) root.setAttribute(MOTION_ATTRIBUTE, MOTION_PAUSED);
  else root.removeAttribute(MOTION_ATTRIBUTE);
  root.removeAttribute(MOTION_UNSAVED_ATTRIBUTE);
  if (storageKey === null) return;
  try {
    if (paused) localStorage.setItem(storageKey, MOTION_PAUSED);
    else localStorage.removeItem(storageKey);
  } catch {
    // storage unavailable: this page only
    root.setAttribute(MOTION_UNSAVED_ATTRIBUTE, '');
  }
}

/** The pause as a MediaQueryList-like object (matches + change events), next to the media queries that turn effects off. */
export interface MotionOffQuery {
  readonly matches: boolean;
  addEventListener(type: 'change', listener: () => void): void;
  removeEventListener(type: 'change', listener: () => void): void;
}

export function motionPausedQuery(): MotionOffQuery {
  const off = new Map<() => void, () => void>();
  return {
    get matches() {
      return isMotionPaused();
    },
    addEventListener(_type, listener) {
      if (!off.has(listener)) off.set(listener, subscribeMotionPaused(listener));
    },
    removeEventListener(_type, listener) {
      off.get(listener)?.();
      off.delete(listener);
    },
  };
}
