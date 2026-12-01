export interface MotionScriptOptions {
    /** Saved choice ("paused" = stopped). Default: nf-motion (same key as <MotionPreference> / <MotionPauseToggle>). */
    storageKey?: string;
}
/**
 * Inline script for <head> that sets <html data-motion="paused"> before first paint when the saved choice is "paused".
 * Same key as <MotionPreference> / <MotionPauseToggle>.
 */
export declare function buildMotionScript({ storageKey }?: MotionScriptOptions): string;
