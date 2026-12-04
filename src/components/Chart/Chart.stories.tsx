import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from './BarChart';
import { Sparkline } from './Sparkline';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const daily = Array.from({ length: 14 }, (_, i) => ({ label: `11/${i + 17}`, value: [3, 2, 3, 1, 0, 3, 2, 3, 3, 1, 2, 3, 2, 3][i], secondary: 3 }));
const monthly = [
  { label: '9月', value: 18, secondary: 24 },
  { label: '10月', value: 22, secondary: 27 },
  { label: '11月', value: 25, secondary: 28 },
];

const meta = {
  title: 'Dashboard/BarChart',
  component: BarChart,
  globals: { theme: 'moss' },
  args: { data: daily, label: '日ごとの達成（直近14日）', showLabel: true, max: 3 },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof BarChart>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Vertical: Story = {};
export const Horizontal: Story = { args: { data: monthly, orientation: 'horizontal', label: '月ごとの達成日数', max: 30, format: (v) => `${v}日` } };
export const Spark: Story = {
  render: () => <Sparkline values={[62.4, 62.1, 61.9, 62.3, 61.8, 61.5, 61.6]} label="体重（7日）" area />,
};

/** 0 / 1 / 100 values, long labels, a large value; empty = no data. */
export const Stress = stressStory({
  states: ['default', 'empty'],
  cases: (a) => {
    const data = (n: number, first: string) =>
      a.__state === 'empty' ? [] : repeat(n, (i) => ({ label: i === 0 ? first : `11/${(i % 30) + 1}`, value: (i * 7) % 4, secondary: 3 }));
    return [
      ...[0, 1, 100].map((n) => ({
        label: `縦 ${n}件`,
        widths: n === 100 ? (['narrow', 'box'] as const).slice() : undefined,
        render: () => <BarChart data={data(n, S.ja)} label={S.ja} showLabel max={3} />,
      })),
      ...[1, 100].map((n) => ({
        label: `横 ${n}件`,
        widths: n === 100 ? (['box'] as const).slice() : undefined,
        render: () => <BarChart orientation="horizontal" data={data(n, S.jaWord)} label="月ごと" max={3} format={() => `${S.number}日`} />,
      })),
      {
        label: '大きな値',
        render: () => (
          <BarChart orientation="horizontal" data={[{ label: S.url, value: 1234567890 }, { label: '小', value: 1 }]} label="大きな値" format={(v) => v.toLocaleString('ja')} />
        ),
      },
      ...[0, 1, 100].map((n) => ({
        label: `Sparkline ${n}件`,
        render: () => <Sparkline values={a.__state === 'empty' ? [] : repeat(n, (i) => Math.round(Math.sin(i) * 10 + 60))} label="体重" area />,
      })),
    ];
  },
});
