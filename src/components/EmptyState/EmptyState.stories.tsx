import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from '../Button';

const meta = {
  title: 'Dashboard/EmptyState',
  component: EmptyState,
  globals: { theme: 'moss' },
  args: { children: '予定なし' },
} satisfies Meta<typeof EmptyState>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Inline: Story = {};
export const Block: Story = { args: { size: 'block', description: '今週の予定はまだない。', action: <Button variant="secondary">予定を見る</Button> } };
