import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pager } from './Pager';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const labels = ['11月30日', '11月29日', '11月27日', '11月26日'];

const meta = {
  title: 'Dashboard/Pager',
  component: Pager,
  globals: { theme: 'moss' },
  args: { labels, index: 0, onIndexChange: () => {}, unit: '日', resetLabel: '今日' },
  render: function Render(args) {
    const [index, setIndex] = useState(args.index);
    return <Pager {...args} index={index} onIndexChange={setIndex} />;
  },
} satisfies Meta<typeof Pager>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Newest: Story = {};
export const Older: Story = { args: { index: 2 } };
export const WithExtra: Story = { args: { children: '3 / 4 達成' } };
export const SinglePage: Story = { args: { labels: ['11月30日'], children: '1件' } };
export const List: Story = { args: { order: 'list', labels: ['朝の散歩', '苔の観察ノート', '読書'], unit: '習慣', resetLabel: undefined } };

function StressPager({ n, start, order, text }: { n: number; start: number; order: 'timeline' | 'list'; text?: string }) {
  const [index, setIndex] = useState(Math.min(start, n - 1));
  const labels = repeat(n, (i) => (i === 0 && text ? text : `11月${30 - (i % 30)}日`));
  return <Pager labels={labels} index={index} onIndexChange={setIndex} order={order} unit={text ?? '日'} resetLabel={text ?? '今日'}>{text}</Pager>;
}
/** pages (1 / 4 / 100), index and order by arg; long label / unit / extra. */
export const Stress = stressStory({
  args: { pages: 4, index: 0, order: 'timeline' },
  argTypes: {
    pages: { name: 'ページ数', control: 'inline-radio', options: [1, 4, 100] },
    index: { name: '位置', control: 'number' },
    order: { name: 'order', control: 'inline-radio', options: ['timeline', 'list'] },
  },
  cases: (a) => {
    const order = a.order as 'timeline';
    return [
      { label: `${a.pages}ページ`, render: () => <StressPager key={`${a.pages}-${a.index}-${order}`} n={Number(a.pages)} start={Number(a.index) || 0} order={order} /> },
      ...contentCases((t) => <StressPager n={3} start={1} order={order} text={t} />, ['ja', 'jaWord', 'id']),
    ];
  },
});
