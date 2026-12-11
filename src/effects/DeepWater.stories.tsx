import type { Meta, StoryObj } from '@storybook/react-vite';
import { NatureTheme } from '../themes';
import { DeepWater } from './DeepWater';
import waterPhoto from '../../site/src/assets/images/footer/water.webp';

const meta = {
  title: 'Effects/DeepWater',
  component: DeepWater,
  parameters: { layout: 'fullscreen' },
  args: { allowTouch: true },
  render: (args) => (
    <NatureTheme theme="ocean" scope="element">
      <div style={{ position: 'relative', height: '100vh' }}>
        <DeepWater {...args} />
      </div>
    </NatureTheme>
  ),
} satisfies Meta<typeof DeepWater>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Deep: Story = {};
export const Photo: Story = { args: { pattern: 'photo', src: waterPhoto } };
export const Still: Story = { args: { still: true } };
export const Dim: Story = { args: { rise: 0 } };
export const PausedAncestor: Story = {
  render: (args) => (
    <NatureTheme theme="ocean" scope="element">
      <div data-motion="paused" style={{ position: 'relative', height: '100vh' }}>
        <DeepWater {...args} />
      </div>
    </NatureTheme>
  ),
};
