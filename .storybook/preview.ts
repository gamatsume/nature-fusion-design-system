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
    a11y: { test: 'error' },
  },
};
export default preview;
