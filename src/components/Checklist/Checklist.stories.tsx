import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checklist, ChecklistItem } from './Checklist';
import { Badge } from '../Badge';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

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

/** Long items and meta; 0 / 1 / 100 items; done by arg. */
export const Stress = stressStory({
  args: { done: 'some' },
  argTypes: { done: { name: '完了', control: 'inline-radio', options: ['none', 'some', 'all'] } },
  cases: (a) => [
    ...contentCases((t) => (
      <Checklist>
        <ChecklistItem done={a.done !== 'none'}>{t}</ChecklistItem>
        <ChecklistItem done={a.done === 'all'} meta={<Badge tone="error">{orShort(t, '1日超過')}</Badge>}>{t}</ChecklistItem>
      </Checklist>
    )),
    ...countCases((n) => (
      <Checklist>{repeat(n, (i) => <ChecklistItem key={i} done={a.done === 'all' || (a.done === 'some' && i % 2 === 0)}>やること {i + 1}</ChecklistItem>)}</Checklist>
    )),
  ],
});
