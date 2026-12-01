import { themeModes, type Mode, type ThemeName } from '../tokens';

/**
 * Component name → variant type. Each component adds its entry by declaration merging:
 *
 *   declare module '../../themes/defineTheme' {
 *     interface ThemeComponentVariants { Header: HeaderVariant }
 *   }
 */
export interface ThemeComponentVariants {}

/** Effect name → effect options. Effects add their entry by declaration merging. */
export interface ThemeEffects {}

export type ThemeComponentName = keyof ThemeComponentVariants;
export type ThemeEffectName = keyof ThemeEffects;

/** Default variant per component. Components not listed use their own default. */
export type ThemeComponents = { [K in ThemeComponentName]?: ThemeComponentVariants[K] };

export interface ThemeInput<N extends ThemeName = ThemeName, E extends ThemeEffectName = ThemeEffectName> {
  name: N;
  label: string;
  /** Default component variants. */
  components?: ThemeComponents;
  /** Default effect. */
  effect?: E;
  /** Values of the default effect (its defaults when omitted). */
  effectProps?: ThemeEffects[E];
  /** Modes the default effect is drawn in (all modes of the theme when omitted). */
  effectModes?: readonly Mode[];
}

export interface ThemeDefinition<N extends ThemeName = ThemeName> {
  name: N;
  label: string;
  /** Modes from tokens/themes/<name>.json ($modes). One mode = the theme is fixed to it. */
  modes: readonly Mode[];
  components: ThemeComponents;
  effect?: ThemeEffectName;
  /** Values of the default effect. */
  effectProps?: ThemeEffects[ThemeEffectName];
  /** Modes the default effect is drawn in. */
  effectModes: readonly Mode[];
}

/** Theme metadata. Styles live in tokens/themes/<name>.json; this adds what CSS cannot hold. */
export function defineTheme<N extends ThemeName, E extends ThemeEffectName = ThemeEffectName>(input: ThemeInput<N, E>): ThemeDefinition<N> {
  return {
    name: input.name,
    label: input.label,
    modes: themeModes[input.name],
    components: input.components ?? {},
    effect: input.effect,
    effectProps: input.effectProps,
    effectModes: input.effectModes ?? themeModes[input.name],
  };
}

/** Mode actually applied: a theme with one mode is fixed to it; "system" = undefined. */
export function resolveMode(theme: ThemeDefinition, mode: Mode | 'system'): Mode | undefined {
  if (theme.modes.length === 1) return theme.modes[0];
  return mode !== 'system' && theme.modes.includes(mode) ? mode : undefined;
}
