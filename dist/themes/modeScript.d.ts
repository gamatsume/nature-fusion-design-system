import { ThemeName } from '../tokens';
import { ModeScriptOptions as Options } from './modeScriptCore';
export type ModeScriptOptions = Options<ThemeName>;
/**
 * Inline script for <head> that sets data-mode (and data-theme) before first paint.
 * Themes with one mode (themeModes) are fixed to it. Same keys as <ModeToggle>.
 */
export declare const modeScript: (options?: ModeScriptOptions) => string;
