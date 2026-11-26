import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hero } from '../components/Hero';
import { Komorebi } from './Komorebi';

const meta = {
  title: 'Effects/Komorebi',
  component: Komorebi,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Hero title="手のひらに、紺桔梗の静けさを。" lead="ポインタを動かすと木漏れ日が追う。" effect={<Komorebi {...args} />} />,
} satisfies Meta<typeof Komorebi>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
