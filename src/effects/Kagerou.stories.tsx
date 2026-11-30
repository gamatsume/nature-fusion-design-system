import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Kagerou, kagerou } from './Kagerou';

const meta = {
  title: 'Effects/Kagerou',
  component: Kagerou,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Hero title="遠くの道が、揺れている。" lead="地平の上の空気だけがゆがむ。" effect={<Kagerou {...args} />} />,
} satisfies Meta<typeof Kagerou>;
export default meta;

type Story = StoryObj<typeof meta>;
const preset = (id: string) => kagerou.presets.find((p) => p.id === id)!.values;
export const Default: Story = {};
export const Nigemizu: Story = { args: preset('nigemizu') };
export const TooiMichi: Story = { args: preset('tooi-michi') };
export const Still: Story = { args: { still: true } };
export const Dark: Story = { globals: { mode: 'dark' } };
