import type { ComponentType } from 'react';
import { useNatureTheme } from '../themes/NatureTheme';
import type { ThemeEffectName, ThemeEffects } from '../themes/defineTheme';
import { Komorebi } from './Komorebi';
import { Noctiluca } from './Noctiluca';

/** Named effects. Every name in ThemeEffects needs an entry here. */
export const effects = {
  noctiluca: Noctiluca,
  komorebi: Komorebi,
} as const satisfies { [K in ThemeEffectName]: ComponentType<ThemeEffects[K]> };

/** Default effect of the current theme (from defineTheme({ effect })), or undefined. */
export function useThemeEffect(): { name: ThemeEffectName; Component: ComponentType } | undefined {
  const { theme } = useNatureTheme();
  if (!theme.effect) return undefined;
  return { name: theme.effect, Component: effects[theme.effect] as ComponentType };
}

/** Renders the current theme's default effect (nothing when the theme has none). */
export function ThemeEffect() {
  const effect = useThemeEffect();
  return effect ? <effect.Component /> : null;
}
