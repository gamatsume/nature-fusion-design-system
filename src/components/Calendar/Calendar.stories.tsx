import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar, type CalendarEvent, type CalendarProps, type CalendarRange, type CalendarSingleProps } from './Calendar';

/* CalendarProps is a union (single / range): stories take loose args and cast once. */
type Args = Partial<Record<keyof CalendarProps, unknown>> & { mode?: 'single' | 'range' };
type Base = Omit<CalendarSingleProps, 'mode' | 'value' | 'defaultValue' | 'onValueChange'>;

const today = new Date(2026, 10, 30);
const events: Record<string, CalendarEvent[]> = {
  '2026-11-03': [{ label: '苔玉の植え替え' }],
  '2026-11-09': [{ label: '見積もりの返事', tone: 'error' }, { label: '道具の手入れ' }],
  '2026-11-18': [{ label: '打ち合わせ' }, { label: '石の手配', tone: 'neutral' }, { label: '落ち葉拾い' }, { label: '請求書' }],
  '2026-11-30': [{ label: '苔玉の水やり' }],
};

const meta = {
  title: 'Components/Calendar',
  args: { today, 'aria-label': '日付' },
  render: (args) => <Calendar {...(args as CalendarProps)} />,
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: new Date(2026, 10, 18) } };
export const Controlled: Story = {
  render: function Render(args) {
    const [day, setDay] = useState<Date | null>(null);
    return (
      <>
        <Calendar {...(args as Base)} mode="single" value={day} onValueChange={setDay} />
        <p style={{ fontSize: 12 }}>{day ? day.toLocaleDateString('ja') : '日を選ぶ'}</p>
      </>
    );
  },
};
export const Range: Story = {
  render: function Render(args) {
    const [range, setRange] = useState<CalendarRange | null>({ start: new Date(2026, 10, 16), end: new Date(2026, 10, 20) });
    return (
      <>
        <Calendar {...(args as Base)} mode="range" value={range} onValueChange={setRange} />
        <p style={{ fontSize: 12 }}>{range ? `${range.start.toLocaleDateString('ja')} – ${range.end.toLocaleDateString('ja')}` : '期間を選ぶ'}</p>
      </>
    );
  },
};
export const RangeUncontrolled: Story = { args: { mode: 'range' } };
export const EventDots: Story = { args: { events, legend: { primary: '予定', error: '期限', neutral: '小さな予定' } } };
export const EventCount: Story = { args: { events, eventDisplay: 'count' } };
export const Limits: Story = {
  args: { min: new Date(2026, 10, 10), max: new Date(2026, 11, 20), disabledDates: (d: Date) => d.getDay() === 0 },
};
export const MondayStart: Story = { args: { weekStart: 1 } };
export const English: Story = {
  args: { locale: 'en', labels: { previousMonth: 'Previous month', nextMonth: 'Next month', today: 'Today', todayMark: 'today' } },
};
export const Moss: Story = { args: { events, weekStart: 1 }, globals: { theme: 'moss' } };
export const MossDark: Story = { args: { events, weekStart: 1 }, globals: { theme: 'moss', mode: 'dark' } };
export const Ocean: Story = { args: { events }, globals: { theme: 'ocean' } };
export const Dark: Story = { args: { events, defaultValue: new Date(2026, 10, 18) }, globals: { mode: 'dark' } };
