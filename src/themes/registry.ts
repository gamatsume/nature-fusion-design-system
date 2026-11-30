import type { ThemeName } from '../tokens';
import type { ThemeDefinition } from './defineTheme';
import { baseTheme } from './base';
import { mossTheme } from './moss';
import { oceanTheme } from './ocean';

/** Every theme in tokens/themes/ needs an entry here. */
export const themeDefinitions = {
  base: baseTheme,
  moss: mossTheme,
  ocean: oceanTheme,
} as const satisfies { [N in ThemeName]: ThemeDefinition<N> };
