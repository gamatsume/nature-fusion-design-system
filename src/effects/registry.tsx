import { useSyncExternalStore, type ComponentType } from 'react';
import { useNatureTheme } from '../themes/NatureTheme';
import type { ThemeEffectName, ThemeEffects } from '../themes/defineTheme';
import type { Mode } from '../tokens';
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

const darkQuery = '(prefers-color-scheme: dark)';
const subscribeMode = (onChange: () => void) => {
  const mq = window.matchMedia(darkQuery);
  mq.addEventListener('change', onChange);
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
  return () => {
    mq.removeEventListener('change', onChange);
    mo.disconnect();
  };
};
/** Mode of the page when the theme leaves it open: <html data-mode>, else prefers-color-scheme. Server: undefined. */
const pageMode = (): Mode => {
  const m = document.documentElement.dataset.mode;
  if (m === 'light' || m === 'dark') return m;
  return window.matchMedia(darkQuery).matches ? 'dark' : 'light';
};

/** Default effect of the current theme (from defineTheme({ effect, effectProps, effectModes })), or undefined (none, or not in this mode). */
export function useThemeEffect(): { name: ThemeEffectName; Component: ComponentType; props: object } | undefined {
  const { theme, resolvedMode } = useNatureTheme();
  const page = useSyncExternalStore(subscribeMode, pageMode, () => undefined);
  const mode = resolvedMode ?? page;
  if (!theme.effect) return undefined;
  // drawn in some modes only: needs the mode (none on the server)
  if (theme.effectModes.length < theme.modes.length && !(mode && theme.effectModes.includes(mode))) return undefined;
  return { name: theme.effect, Component: effects[theme.effect] as ComponentType, props: theme.effectProps ?? {} };
}

/** Renders the current theme's default effect (nothing when the theme has none, or not in this mode). */
export function ThemeEffect() {
  const effect = useThemeEffect();
  return effect ? <effect.Component {...effect.props} /> : null;
}
