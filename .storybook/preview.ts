import type { Preview } from '@storybook/react-vite';
import { createElement } from 'react';
import '../src/tokens/tokens.css';
import { NatureTheme } from '../src/themes';
import type { Mode, ThemeName } from '../src/tokens';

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
    mode: {
      description: 'Mode',
      toolbar: {
        title: 'Mode',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'system', title: 'System', icon: 'browser' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'base', title: 'Base' },
          { value: 'moss', title: 'Moss' },
          { value: 'ocean', title: 'Ocean (dark)' },
          { value: 'stone', title: 'Stone' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light', theme: 'base' },
  decorators: [
    (Story, { globals }) => {
      document.body.style.background = 'var(--nf-color-surface-fill)';
      document.body.style.color = 'var(--nf-color-surface-on-fill)';
      return createElement(
        NatureTheme,
        { theme: (globals.theme ?? 'base') as ThemeName, mode: (globals.mode ?? 'light') as Mode | 'system' },
        createElement(Story),
      );
    },
  ],
};
export default preview;
