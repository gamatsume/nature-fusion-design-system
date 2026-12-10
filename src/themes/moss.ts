import { defineTheme } from './defineTheme';

/** Moss — low, small and dense. Styles: tokens/themes/moss.json (light / dark, compact). */
export const mossTheme = defineTheme({
  name: 'moss',
  label: 'Moss',
  components: {
    Button: 's',
    Header: 'moss',
    Footer: 'moss',
  },
  /** Fireflies close to the moss at dusk and night: few, small, slow, moss-green and dim. Dark only (no fireflies in the morning garden). */
  effect: 'hotaru',
  effectProps: { color: 'primary', opacity: 0.4, size: 0.8, count: 12, speed: 0.4 },
  effectModes: ['dark'],
});
