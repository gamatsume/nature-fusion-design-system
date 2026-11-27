import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Hanafubuki, hanafubuki } from './Hanafubuki';

const meta = {
  title: 'Effects/Hanafubuki',
  component: Hanafubuki,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Hero title="風に、花がほどける。" lead="ポインタの風で花びらが舞い上がる。" effect={<Hanafubuki {...args} />} />,
} satisfies Meta<typeof Hanafubuki>;
export default meta;

type Story = StoryObj<typeof meta>;
const preset = (id: string) => hanafubuki.presets.find((p) => p.id === id)!.values;
export const Default: Story = {};
export const Chirisome: Story = { args: preset('chirisome') };
export const Hanaarashi: Story = { args: preset('hanaarashi') };
export const Dark: Story = { globals: { mode: 'dark' } };
