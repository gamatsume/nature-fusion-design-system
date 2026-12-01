// No imports: also loaded by site/vite.config.ts.

export interface MotionScriptOptions {
  /** Saved choice ("paused" = stopped). Default: nf-motion (same key as <MotionPreference> / <MotionPauseToggle>). */
  storageKey?: string;
}

/**
 * Inline script for <head> that sets <html data-motion="paused"> before first paint when the saved choice is "paused".
 * Same key as <MotionPreference> / <MotionPauseToggle>.
 */
export function buildMotionScript({ storageKey = 'nf-motion' }: MotionScriptOptions = {}) {
  return `(function(){try{if(localStorage.getItem(${JSON.stringify(storageKey)})==="paused")document.documentElement.setAttribute("data-motion","paused")}catch(e){}})()`;
}
