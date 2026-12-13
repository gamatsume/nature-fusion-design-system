import { defineTheme } from './defineTheme';

/** Ocean — a vast, cold sea where whales swim. Styles: tokens/themes/ocean.json (dark; light on part of a page only: $scopeModes). */
export const oceanTheme = defineTheme({
  name: 'ocean',
  label: 'Ocean',
  components: {
    Header: 'ocean',
    Footer: 'ocean',
    Hero: 'ocean',
  },
  effect: 'noctiluca',
});
