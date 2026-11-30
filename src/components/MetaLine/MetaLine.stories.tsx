import type { Meta, StoryObj } from '@storybook/react-vite';
import { MetaLine } from './MetaLine';

const meta = {
  title: 'Dashboard/MetaLine',
  component: MetaLine,
  globals: { theme: 'moss' },
  args: { children: ['苔の便り', '11月30日', '3分'] },
} satisfies Meta<typeof MetaLine>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Slash: Story = { args: { separator: '/' } };
