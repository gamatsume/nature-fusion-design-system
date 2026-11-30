import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../Link';
import { SectionHeading } from './SectionHeading';

const meta = {
  title: 'Components/SectionHeading',
  component: SectionHeading,
  args: { eyebrow: 'Journal', title: '季節のたより' },
} satisfies Meta<typeof SectionHeading>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithLead: Story = { args: { lead: '工房と海辺の、月に一度の記録。' } };
export const WithActions: Story = { args: { lead: '工房と海辺の、月に一度の記録。', actions: <Link href="#">すべて見る</Link> } };
export const Level3: Story = { args: { level: 3, eyebrow: undefined } };
export const Dark: Story = { args: { actions: <Link href="#">すべて見る</Link> }, globals: { mode: 'dark' } };
