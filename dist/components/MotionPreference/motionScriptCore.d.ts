export interface MotionScriptOptions {
    /** Saved choice ("paused" = stopped). Default: nf-motion (same key as <MotionPreference> / <MotionPauseToggle>). */
    storageKey?: string;
}
/**
 * Inline script for <head> that sets <html data-motion="paused"> before first paint when the saved choice is "paused".
 * Same key as <MotionPreference> / <MotionPauseToggle>.
 * A page restored by back / forward (bfcache) does not run it again: on that pageshow it reads the saved choice, both
 * ways, unless the choice on the page could not be saved (data-motion-unsaved, motionPause.ts).
 */
export declare function buildMotionScript({ storageKey }?: MotionScriptOptions): string;
