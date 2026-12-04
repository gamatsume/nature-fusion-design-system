import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsList, TabsPanel, TabsRoot } from './Tabs';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: {
    'aria-label': '商品情報',
    items: [
      { value: 'overview', label: '概要', content: '商品の概要。' },
      { value: 'spec', label: '仕様', content: 'サイズ・重量。' },
      { value: 'review', label: 'レビュー', content: 'レビュー一覧。' },
      { value: 'faq', label: 'FAQ', content: '', disabled: true },
    ],
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};

const views = [
  { value: 'today', label: '今日' },
  { value: 'week', label: '週' },
  { value: 'month', label: '月' },
];
const body: Record<string, string> = { today: '今日の記録。', week: '直近7日の記録。', month: '今月の記録。' };

/** TabsList alone, controlled: the content outside follows value. */
export const ListOnly: Story = {
  render: () => {
    const [view, setView] = useState('today');
    return (
      <div>
        <TabsList aria-label="表示の期間" items={views} value={view} onValueChange={setView} controls="story-view" />
        <p id="story-view" style={{ padding: 'var(--nf-space-component-l)' }}>{body[view]}</p>
      </div>
    );
  },
};

/** TabsRoot + TabsList + TabsPanel: the list and the panels apart. */
export const Composed: Story = {
  render: () => (
    <TabsRoot defaultValue="week">
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--nf-space-component-l)' }}>
        <strong>記録</strong>
        <TabsList aria-label="表示の期間" items={views} />
      </header>
      {views.map((v) => (
        <TabsPanel key={v.value} value={v.value}>{body[v.value]}</TabsPanel>
      ))}
    </TabsRoot>
  ),
};

/** Long labels and panels; tab count (1 / 3 / 12) and value by arg. */
export const Stress = stressStory({
  args: { value: 'b', tabs: 3 },
  argTypes: {
    value: { name: '選んだタブ', control: 'inline-radio', options: ['a', 'b'] },
    tabs: { name: 'タブの数', control: 'inline-radio', options: [1, 3, 12] },
  },
  cases: (a) => [
    ...contentCases((t) => (
      <Tabs
        key={String(a.value)}
        aria-label="商品情報"
        defaultValue={String(a.value)}
        items={[
          { value: 'a', label: t, content: t },
          { value: 'b', label: '仕様', content: t },
          { value: 'c', label: t, content: '', disabled: true },
        ]}
      />
    )),
    {
      label: `${a.tabs}タブ`,
      render: () => <Tabs aria-label="多い" items={repeat(Number(a.tabs), (i) => ({ value: `t${i}`, label: `タブ ${i + 1}`, content: `内容 ${i + 1}` }))} />,
    },
  ],
});
