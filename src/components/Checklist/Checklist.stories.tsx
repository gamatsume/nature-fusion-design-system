import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checklist, ChecklistItem } from './Checklist';
import { Badge } from '../Badge';

const meta = {
  title: 'Dashboard/Checklist',
  component: Checklist,
  globals: { theme: 'moss' },
  args: {
    children: (
      <>
        <ChecklistItem done>朝の散歩</ChecklistItem>
        <ChecklistItem>請求書を送る</ChecklistItem>
        <ChecklistItem meta={<Badge tone="error">1日超過</Badge>}>図書館の本を返す</ChecklistItem>
      </>
    ),
  },
} satisfies Meta<typeof Checklist>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
