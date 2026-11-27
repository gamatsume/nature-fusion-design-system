import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Hotaru, hotaru } from './Hotaru';

const meta = {
  title: 'Effects/Hotaru',
  component: Hotaru,
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'ocean' },
  render: (args) => <Hero title="夏の夜の川辺で。" lead="蛍がポインタに寄ってくる。" effect={<Hotaru {...args} />} />,
} satisfies Meta<typeof Hotaru>;
export default meta;

type Story = StoryObj<typeof meta>;
const preset = (id: string) => hotaru.presets.find((p) => p.id === id)!.values;
export const Default: Story = {};
export const Genji: Story = { args: preset('genji') };
export const Heike: Story = { args: preset('heike') };
export const Light: Story = { globals: { theme: 'base', mode: 'light' } };
