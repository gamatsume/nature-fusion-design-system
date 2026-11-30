// No imports: also loaded by site/vite.config.ts.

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
export function buildModeScript(
  themeModes: Readonly<Record<string, readonly string[]>>,
  { storageKey = 'nf-mode', legacyStorageKey, resolveSystem = true, theme, themeStorageKey }: ModeScriptOptions = {},
) {
  const themeNames = Object.keys(themeModes);
  const fixed = Object.fromEntries(themeNames.filter((n) => themeModes[n].length === 1).map((n) => [n, themeModes[n][0]]));
  const q = (v: unknown) => JSON.stringify(v ?? null);
  return (
    `(function(){var d=document.documentElement,s=null,ok=function(m){return m==="light"||m==="dark"};` +
    `try{s=localStorage}catch(e){}` +
    `var g=function(k){try{return k&&s?s.getItem(k):null}catch(e){return null}};` +
    `var themes=${q(themeNames)},fixed=${q(fixed)},t=g(${q(themeStorageKey)})||${q(theme)};` +
    `if(themes.indexOf(t)<0)t="base";if(t!=="base")d.setAttribute("data-theme",t);` +
    `var m=g(${q(storageKey)});if(!ok(m))m=g(${q(legacyStorageKey)});` +
    `if(fixed[t])m=fixed[t];` +
    `if(!ok(m)&&${resolveSystem ? 'true' : 'false'})m=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";` +
    `if(ok(m))d.setAttribute("data-mode",m)})()`
  );
}
