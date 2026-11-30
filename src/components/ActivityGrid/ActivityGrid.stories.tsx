import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActivityGrid, activityDateKey } from './ActivityGrid';

// 17 weeks up to 2026-11-30: a fixed pseudo-random pattern (0–4 per day, some days without a record)
const values: Record<string, number> = {};
for (let i = 0; i < 17 * 7; i++) {
  const d = new Date(2026, 10, 30 - i);
  const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
  const x = Math.abs(r);
  if (x < 0.12) continue;
  values[activityDateKey(d)] = Math.floor(x * 5);
}

const meta = {
  title: 'Dashboard/ActivityGrid',
  component: ActivityGrid,
  globals: { theme: 'moss' },
  args: { end: '2026-11-30', today: '2026-11-30', values, max: 4, caption: '直近17週間の記録' },
} satisfies Meta<typeof ActivityGrid>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const MondayStart: Story = { args: { weekStart: 1, weekdayLabels: true } };
export const ThreeLevels: Story = { args: { levels: 3 } };
export const WithoutLabels: Story = { args: { monthLabels: false, legend: false } };
export const Dark: Story = { globals: { theme: 'moss', mode: 'dark' } };
export const Pickable: Story = {
  render: function Render(args) {
    const [day, setDay] = useState<string | undefined>();
    return (
      <>
        <ActivityGrid {...args} onPick={(d) => setDay(d)} selected={day} />
        <p style={{ fontSize: 12 }}>{day ? `${day} を選択` : '記録のある日を選ぶ'}</p>
      </>
    );
  },
};
