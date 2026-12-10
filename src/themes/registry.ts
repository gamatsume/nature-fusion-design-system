import type { ThemeName } from '../tokens';
import type { ThemeDefinition } from './defineTheme';
import { baseTheme } from './base';
import { mossTheme } from './moss';
import { oceanTheme } from './ocean';
import { mistTheme } from './mist';

/** Every theme in tokens/themes/ needs an entry here. */
export const themeDefinitions = {
  base: baseTheme,
  moss: mossTheme,
  ocean: oceanTheme,
  mist: mistTheme,
} as const satisfies { [N in ThemeName]: ThemeDefinition<N> };
