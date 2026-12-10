import { defineTheme } from './defineTheme';

/** Mist — a garden in mist: shapes told by their grays alone. Styles: tokens/themes/mist.json (light / dark, grayscale, the widest spacing). Header / Footer / Hero: mist. No default effect. */
export const mistTheme = defineTheme({
  name: 'mist',
  label: 'Mist',
  components: {
    Header: 'mist',
    Footer: 'mist',
    Hero: 'mist',
  },
});
