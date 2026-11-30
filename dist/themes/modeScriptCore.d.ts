export interface ModeScriptOptions<T extends string = string> {
    /** Saved mode ("light" | "dark"). Default: nf-mode. */
    storageKey?: string;
    /** Older key read when storageKey is empty (e.g. "theme"). */
    legacyStorageKey?: string;
    /** No saved mode: true (default) = set data-mode from prefers-color-scheme; false = leave it unset. */
    resolveSystem?: boolean;
    /** Theme set on <html data-theme> (base = none). */
    theme?: T;
    /** Saved theme name, read instead of `theme`. */
    themeStorageKey?: string;
}
/**
 * Inline script for <head> that sets data-mode (and data-theme) before first paint.
 * Themes with one mode (themeModes) are fixed to it. Same keys as <ModeToggle>.
 */
export declare function buildModeScript(themeModes: Readonly<Record<string, readonly string[]>>, { storageKey, legacyStorageKey, resolveSystem, theme, themeStorageKey }?: ModeScriptOptions): string;
