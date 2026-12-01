import { buildMotionScript, type MotionScriptOptions } from './motionScriptCore';

/**
 * Inline script for <head> that sets <html data-motion="paused"> before first paint when the saved choice is "paused".
 * Same key as <MotionPreference> / <MotionPauseToggle>.
 */
export const motionScript = (options: MotionScriptOptions = {}) => buildMotionScript(options);
