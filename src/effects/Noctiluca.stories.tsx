import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Noctiluca } from './Noctiluca';

const meta = {
  title: 'Effects/Noctiluca',
  component: Noctiluca,
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'ocean' },
  render: (args) => <Hero title="大きく、静かな海へ" lead="ポインタを動かすと夜光虫が光る。" effect={<Noctiluca {...args} />} />,
} satisfies Meta<typeof Noctiluca>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Swell: Story = { args: { follow: 'swell' } };
