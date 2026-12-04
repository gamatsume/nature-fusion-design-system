import type { Meta, StoryObj } from '@storybook/react-vite';
import { DashboardGrid } from './DashboardGrid';
import { Panel } from '../Panel';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';
import type { DashboardSpan } from './DashboardGrid';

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

/** 0 / 1 / 12 panels, long names; editing by arg. */
export const Stress = stressStory({
  args: { editing: false },
  argTypes: { editing: { name: '並べ替え中', control: 'boolean' } },
  cases: (a) => [
    ...countCases(
      (n) => (
        <DashboardGrid
          editing={Boolean(a.editing)}
          items={repeat(n, (i) => ({ id: `p${i}`, label: `パネル ${i + 1}`, span: (((i % 3) + 1) * 2) as DashboardSpan, node: panel(`パネル ${i + 1}`, 2) }))}
        />
      ),
      [0, 1, 12],
    ),
    {
      label: '長い名前',
      render: () => (
        <DashboardGrid
          editing={Boolean(a.editing)}
          items={[
            { id: 'a', label: S.ja, span: 6, node: panel(S.ja, 1) },
            { id: 'b', label: S.jaWord, span: 2, node: panel(S.jaWord, 1) },
            { id: 'c', label: S.url, span: 4, node: panel(S.url, 1) },
          ]}
        />
      ),
    },
  ],
});
