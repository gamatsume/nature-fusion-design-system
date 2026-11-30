import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateGrid, type DateLevel } from './DateGrid';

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
