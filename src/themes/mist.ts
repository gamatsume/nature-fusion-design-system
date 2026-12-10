import { defineTheme } from './defineTheme';

/**
 * Mist — a garden in mist: shapes told by their grays alone. Styles: tokens/themes/mist.json (light / dark, grayscale, the widest spacing).
 * No background effect. Hero = mist (the material effects: haze, rays of light, the title clearing out of the fog).
 */
export const mistTheme = defineTheme({
  name: 'mist',
  label: 'Mist',
  components: {
    Hero: 'mist',
  },
});
