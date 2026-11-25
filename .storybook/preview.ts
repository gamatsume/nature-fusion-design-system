import type { Preview } from '@storybook/react-vite';
import '../src/tokens/tokens.css';

const preview: Preview = {
  parameters: {
    viewport: {
      options: {
        sp: { name: 'SP (375)', styles: { width: '375px', height: '812px' } },
        tablet: { name: 'tablet (768)', styles: { width: '768px', height: '1024px' } },
        pc: { name: 'pc (1440)', styles: { width: '1440px', height: '900px' } },
      },
    },
    backgrounds: { disable: true },
    a11y: { test: 'error' },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'system', title: 'System', icon: 'browser' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => {
      const root = document.documentElement;
      if (globals.theme === 'light' || globals.theme === 'dark') root.dataset.theme = globals.theme;
      else delete root.dataset.theme; // system: prefers-color-scheme
      document.body.style.background = 'var(--nf-color-surface-fill)';
      document.body.style.color = 'var(--nf-color-surface-on-fill)';
      return Story();
    },
  ],
};
export default preview;
