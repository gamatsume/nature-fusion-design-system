import { ReactNode } from 'react';
import { Mode, ThemeName } from '../tokens';
import { ThemeComponentName, ThemeComponentVariants, ThemeComponents, ThemeDefinition } from './defineTheme';
export interface NatureThemeValue {
    theme: ThemeDefinition;
    /** Requested mode. */
    mode: Mode | 'system';
    /** Applied mode; undefined = follows prefers-color-scheme. */
    resolvedMode: Mode | undefined;
}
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
/**
 * Applies a theme and mode to <html> (data-theme / data-mode) and provides them to components.
 * base and "system" remove the attribute.
 */
export declare function NatureTheme({ theme, mode, scope, className, children }: NatureThemeProps): import('react').JSX.Element;
/** Current theme, requested mode and applied mode. */
export declare function useNatureTheme(): NatureThemeValue;
/** Default component variants of the current theme. */
export declare function useThemeComponents(): ThemeComponents;
/** Variant for one component: explicit prop → theme default → component default. */
export declare function useThemeVariant<K extends ThemeComponentName>(component: K, variant: ThemeComponentVariants[K] | undefined, fallback: ThemeComponentVariants[K]): ThemeComponentVariants[K];
