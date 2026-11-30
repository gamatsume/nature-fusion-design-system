import type { Meta, StoryObj } from '@storybook/react-vite';
import { Panel } from './Panel';
import { Badge } from '../Badge';
import { Checklist, ChecklistItem } from '../Checklist';

const meta = {
  title: 'Dashboard/Panel',
  component: Panel,
  globals: { theme: 'moss' },
  args: {
    title: '今日のマスト',
    meta: '3件',
    children: (
      <Checklist>
        <ChecklistItem done>朝の散歩</ChecklistItem>
        <ChecklistItem>請求書を送る</ChecklistItem>
        <ChecklistItem meta={<Badge tone="warning">あと1日</Badge>}>苔玉に水</ChecklistItem>
      </Checklist>
    ),
    footer: '更新 7:42',
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Panel>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Primary: Story = { args: { emphasis: 'primary' } };
export const Quiet: Story = { args: { emphasis: 'quiet', title: '今日の格言', meta: undefined, footer: undefined, children: <p>急がば回れ。</p> } };
export const EmptyInline: Story = { args: { title: '予定', meta: undefined, footer: undefined, children: [], empty: '予定なし' } };
export const EmptyBlock: Story = { args: { title: '予定', meta: undefined, footer: undefined, children: null, empty: '予定なし', emptyLayout: 'block' } };
export const Dark: Story = { args: { emphasis: 'primary' }, globals: { theme: 'moss', mode: 'dark' } };
