import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Tag } from './Badge';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const meta = {
  title: 'Dashboard/Badge',
  component: Badge,
  globals: { theme: 'moss' },
  args: { children: 'あと3日' },
} satisfies Meta<typeof Badge>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Neutral: Story = {};
export const Accent: Story = { args: { tone: 'accent', children: '完了' } };
export const Error: Story = { args: { tone: 'error', children: '2日超過' } };
export const Warning: Story = { args: { tone: 'warning', children: '明日' } };
export const Outline: Story = { args: { variant: 'outline', children: '12' } };
export const Tags: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 6 }}>
      <Tag label="状態">進行中</Tag>
      <Tag label="期限">12/5</Tag>
      <Tag>読書</Tag>
    </div>
  ),
};

/** Long text in Badge and Tag; a large number. */
export const Stress = stressStory({
  cases: () => [
    ...contentCases((t) => (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <Badge>{t}</Badge>
        <Badge tone="error" variant="outline">{t}</Badge>
        <Tag label={t}>{t}</Tag>
      </div>
    )),
    { label: '大きな数', render: () => <Badge variant="outline">{S.number}</Badge> },
  ],
});
