import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pager } from './Pager';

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
