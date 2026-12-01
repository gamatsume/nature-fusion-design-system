import { MotionScriptOptions } from './motionScriptCore';
/**
 * Inline script for <head> that sets <html data-motion="paused"> before first paint when the saved choice is "paused".
 * Same key as <MotionPreference> / <MotionPauseToggle>.
 */
export declare const motionScript: (options?: MotionScriptOptions) => string;
