import type { ComponentType } from 'react';
import { useNatureTheme } from '../themes/NatureTheme';
import type { ThemeEffectName, ThemeEffects } from '../themes/defineTheme';
import type { EffectDefinition, ParamSchema } from './params';
import { Hanafubuki, hanafubuki } from './Hanafubuki';
import { Hotaru, hotaru } from './Hotaru';
import { Inazuma, inazuma } from './Inazuma';
import { Kagerou, kagerou } from './Kagerou';
import { Komorebi, komorebi } from './Komorebi';
import { Noctiluca, noctiluca } from './Noctiluca';
import { Shigure, shigure } from './Shigure';
import { Yuki, yuki } from './Yuki';

/** Named effects. Every name in ThemeEffects needs an entry here. */
export const effects = {
  noctiluca: Noctiluca,
  komorebi: Komorebi,
  inazuma: Inazuma,
  yuki: Yuki,
  shigure: Shigure,
  hotaru: Hotaru,
  hanafubuki: Hanafubuki,
  kagerou: Kagerou,
} as const satisfies { [K in ThemeEffectName]: ComponentType<ThemeEffects[K]> };

/** Metadata of every named effect (params, presets), in display order. The playground lists these. */
export const effectCatalog = [noctiluca, komorebi, inazuma, yuki, shigure, hotaru, hanafubuki, kagerou] as const;

/** Catalog entry by name, with a loose schema type (for generic UIs). */
export function getEffectDefinition(name: string): EffectDefinition<ParamSchema> | undefined {
  // compares names (no key lookup): "constructor" / "__proto__" never match
  return (effectCatalog as readonly unknown[] as EffectDefinition<ParamSchema>[]).find((d) => d.name === name);
}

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
