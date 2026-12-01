import { createContext, useContext, useLayoutEffect, useMemo, type ReactNode } from 'react';
import type { Mode, ThemeName } from '../tokens';
import { resolveMode, type ThemeComponentName, type ThemeComponentVariants, type ThemeComponents, type ThemeDefinition } from './defineTheme';
import { themeDefinitions } from './registry';

export interface NatureThemeValue {
  theme: ThemeDefinition;
  /** Requested mode. */
  mode: Mode | 'system';
  /** Applied mode; undefined = follows prefers-color-scheme. */
  resolvedMode: Mode | undefined;
}

const ThemeContext = createContext<NatureThemeValue>({
  theme: themeDefinitions.base,
  mode: 'system',
  resolvedMode: undefined,
});

export interface NatureThemeProps {
  /** Default: base. */
  theme?: ThemeName;
  /** Default: system (prefers-color-scheme). Ignored when the theme has one mode. */
  mode?: Mode | 'system';
  /**
   * document (default): sets data-theme / data-mode on <html>.
   * element: wraps children in a <div> with the attributes instead (previews). base is set explicitly
   * (data-theme="base" resets another theme's tokens). Portals of Tooltip / Dialog / ConfirmDialog / Select copy the
   * nearest data-theme / data-mode of where they are rendered.
   */
  scope?: 'document' | 'element';
  /** Class of the wrapper <div> (scope="element"). */
  className?: string;
  children?: ReactNode;
}

const useIsoLayoutEffect = typeof document === 'undefined' ? () => {} : useLayoutEffect;

/**
 * Applies a theme and mode to <html> (data-theme / data-mode) and provides them to components.
 * base and "system" remove the attribute.
 */
export function NatureTheme({ theme = 'base', mode = 'system', scope = 'document', className, children }: NatureThemeProps) {
  const definition = themeDefinitions[theme];
  const resolvedMode = resolveMode(definition, mode);

  useIsoLayoutEffect(() => {
    if (scope !== 'document') return;
    const root = document.documentElement;
    const prev = { theme: root.dataset.theme, mode: root.dataset.mode };
    const set = (key: 'theme' | 'mode', value: string | undefined) => {
      if (value === undefined) delete root.dataset[key];
      else root.dataset[key] = value;
    };
    set('theme', theme === 'base' ? undefined : theme);
    set('mode', resolvedMode);
    return () => {
      set('theme', prev.theme);
      set('mode', prev.mode);
    };
  }, [theme, resolvedMode, scope]);

  const value = useMemo(() => ({ theme: definition, mode, resolvedMode }), [definition, mode, resolvedMode]);
  return (
    <ThemeContext.Provider value={value}>
      {scope === 'element' ? (
        <div className={className} data-theme={theme} data-mode={resolvedMode}>
          {children}
        </div>
      ) : (
        children
      )}
    </ThemeContext.Provider>
  );
}

/** Current theme, requested mode and applied mode. */
export function useNatureTheme(): NatureThemeValue {
  return useContext(ThemeContext);
}

/** Default component variants of the current theme. */
export function useThemeComponents(): ThemeComponents {
  return useContext(ThemeContext).theme.components;
}

/** Variant for one component: explicit prop → theme default → component default. */
export function useThemeVariant<K extends ThemeComponentName>(
  component: K,
  variant: ThemeComponentVariants[K] | undefined,
  fallback: ThemeComponentVariants[K],
): ThemeComponentVariants[K] {
  const defaults = useThemeComponents();
  return variant ?? defaults[component] ?? fallback;
}
