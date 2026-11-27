import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Yuki, yuki } from './Yuki';

const meta = {
  title: 'Effects/Yuki',
  component: Yuki,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Hero title="しんしんと、白い朝。" lead="ポインタの周りで雪が流れる。" effect={<Yuki {...args} />} />,
} satisfies Meta<typeof Yuki>;
export default meta;

type Story = StoryObj<typeof meta>;
const preset = (id: string) => yuki.presets.find((p) => p.id === id)!.values;
export const Default: Story = {};
export const Konayuki: Story = { args: preset('konayuki') };
export const BotanYuki: Story = { args: preset('botan-yuki') };
export const Fubuki: Story = { args: preset('fubuki') };
export const Dark: Story = { globals: { mode: 'dark' } };
