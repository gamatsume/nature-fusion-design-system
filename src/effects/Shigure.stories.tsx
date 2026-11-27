import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Shigure, shigure } from './Shigure';

const meta = {
  title: 'Effects/Shigure',
  component: Shigure,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Hero title="通り雨のあとで。" lead="押した場所に波紋が広がる。" effect={<Shigure {...args} />} />,
} satisfies Meta<typeof Shigure>;
export default meta;

type Story = StoryObj<typeof meta>;
const preset = (id: string) => shigure.presets.find((p) => p.id === id)!.values;
export const Default: Story = {};
export const Kirisame: Story = { args: preset('kirisame') };
export const Yudachi: Story = { args: preset('yudachi') };
export const Dark: Story = { globals: { mode: 'dark' } };
