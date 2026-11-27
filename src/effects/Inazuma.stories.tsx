import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Inazuma, inazuma } from './Inazuma';

const meta = {
  title: 'Effects/Inazuma',
  component: Inazuma,
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'ocean' },
  render: (args) => <Hero title="遠くで、空が鳴る。" lead="ポインタの近くに稲光が走る。押すとそこへ落ちる。" effect={<Inazuma {...args} />} />,
} satisfies Meta<typeof Inazuma>;
export default meta;

type Story = StoryObj<typeof meta>;
const preset = (id: string) => inazuma.presets.find((p) => p.id === id)!.values;
export const Default: Story = {};
export const Enrai: Story = { args: preset('enrai') };
export const Raiu: Story = { args: preset('raiu') };
export const Light: Story = { globals: { theme: 'base', mode: 'light' } };
