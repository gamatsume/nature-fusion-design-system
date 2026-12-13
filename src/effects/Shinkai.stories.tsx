import type { Meta, StoryObj } from '@storybook/react-vite';
import { NatureTheme } from '../themes';
import { Shinkai } from './Shinkai';
import waterPhoto from '../../site/src/assets/images/footer/water.webp';

const meta = {
  title: 'Effects/Shinkai',
  component: Shinkai,
  parameters: { layout: 'fullscreen' },
  args: { allowTouch: true },
  argTypes: { pattern: { control: 'inline-radio', options: ['melt', 'photo', 'deep'] } },
  render: (args) => (
    <NatureTheme theme="ocean" scope="element">
      <div style={{ position: 'relative', height: '100vh' }}>
        <Shinkai {...args} />
      </div>
    </NatureTheme>
  ),
} satisfies Meta<typeof Shinkai>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Melt: Story = {};
/** melt without the small lights round the source (the melting balls, the two drops, the warm discs). */
export const NoGlints: Story = { args: { glints: false } };
export const Deep: Story = { args: { pattern: 'deep' } };
export const Photo: Story = { args: { pattern: 'photo', src: waterPhoto } };
export const Still: Story = { args: { still: true } };
export const Dim: Story = { args: { rise: 0 } };
export const PausedAncestor: Story = {
  render: (args) => (
    <NatureTheme theme="ocean" scope="element">
      <div data-motion="paused" style={{ position: 'relative', height: '100vh' }}>
        <Shinkai {...args} />
      </div>
    </NatureTheme>
  ),
};
