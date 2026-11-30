import type { Meta, StoryObj } from '@storybook/react-vite';
import { DashboardGrid } from './DashboardGrid';
import { Panel } from '../Panel';

const panel = (title: string, lines: number) => (
  <Panel title={title}>
    {Array.from({ length: lines }, (_, i) => (
      <p key={i} style={{ margin: 0 }}>行 {i + 1}</p>
    ))}
  </Panel>
);

const meta = {
  title: 'Dashboard/DashboardGrid',
  component: DashboardGrid,
  globals: { theme: 'moss' },
  parameters: { layout: 'fullscreen' },
  args: {
    items: [
      { id: 'must', label: '今日のマスト', span: 2, node: panel('今日のマスト', 3) },
      { id: 'week', label: '今週', span: 2, node: panel('今週', 6) },
      { id: 'quote', label: '格言', span: 2, node: panel('格言', 1) },
      { id: 'feed', label: 'フィード', span: 4, node: panel('フィード', 4) },
      { id: 'memo', label: 'メモ', span: 2, node: panel('メモ', 2) },
    ],
  },
  decorators: [(Story) => <div style={{ padding: 'var(--nf-grid-margin)' }}><Story /></div>],
} satisfies Meta<typeof DashboardGrid>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Saved: Story = { args: { storageKey: 'nf-story-grid' } };
export const NotReorderable: Story = { args: { reorderable: false } };
export const NotDense: Story = { args: { dense: false } };
export const Editing: Story = { args: { editing: true } };
export const FillColumns: Story = { args: { fillColumns: true } };
