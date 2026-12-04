import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateGrid, type DateLevel } from './DateGrid';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

const values: Partial<Record<number, DateLevel>> = {};
for (let d = 1; d <= 29; d++) values[d] = d % 5 === 0 ? 'zero' : d % 3 === 0 ? 'part' : 'full';

const meta = {
  title: 'Dashboard/DateGrid',
  component: DateGrid,
  globals: { theme: 'moss' },
  args: { year: 2026, month: 11, values, caption: '11月の記録', today: 30 },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}><Story /></div>],
} satisfies Meta<typeof DateGrid>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const MondayStart: Story = { args: { weekStart: 1 } };
export const WithoutLegend: Story = { args: { legend: false } };
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
export const Pickable: Story = {
  render: function Render(args) {
    const [day, setDay] = useState<number | null>(null);
    return (
      <>
        <DateGrid {...args} onPickDay={setDay} selectedDay={day ?? undefined} />
        <p style={{ fontSize: 12 }}>{day ? `11月${day}日を選択` : '印のある日を選ぶ'}</p>
      </>
    );
  },
};

/** Long caption and level names; February from Monday; empty = no record. */
export const Stress = stressStory({
  states: ['default', 'empty'],
  cases: (a) => {
    const v = a.__state === 'empty' ? {} : values;
    return [
      { label: '通常', render: () => <DateGrid year={2026} month={11} values={v} caption="11月の記録" today={30} /> },
      { label: '長い見出し・凡例', render: () => <DateGrid year={2026} month={11} values={v} caption={S.ja} levelLabels={{ full: S.jaWord, part: S.ja, zero: S.id }} /> },
      { label: '2月・月曜始まり', render: () => <DateGrid year={2026} month={2} weekStart={1} values={v} caption="2月の記録" /> },
    ];
  },
});
