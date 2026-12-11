import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar, type CalendarEvent, type CalendarProps, type CalendarRange, type CalendarSingleProps } from './Calendar';
import { contentCases, countCases, orShort, repeat, stressStory, stressText as S, type StressArgs, type StressContent } from '../../stories/stress';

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
/** A legend that names only error: the 9th has a primary and an error event, so it is read as 予定2件 (no event drops out of the count). */
export const LegendPartial: Story = { args: { events, legend: { error: '期限' } } };
/** labels.legend names the legend list (default 凡例). */
export const LegendLabel: Story = { args: { events, legend: { primary: 'Events', error: 'Deadlines' }, labels: { legend: 'Legend' } } };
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

/** mode (single / range) and events per day (0 / 1 / 100) by arg; long legend; English; disabled = no day can be picked. */
export const Stress = stressStory({
  states: ['default', 'disabled'],
  args: { mode: 'single', events: 1 },
  argTypes: {
    mode: { name: '選び方', control: 'inline-radio', options: ['single', 'range'] },
    events: { name: '1日の予定の数', control: 'inline-radio', options: [0, 1, 100] },
  },
  cases: (a) => {
    const n = Number(a.events);
    const tones = ['primary', 'error', 'neutral'] as const;
    const ev = n ? { '2026-11-18': repeat(n, (i) => ({ label: i === 0 ? S.ja : `予定 ${i + 1}`, tone: tones[i % 3] })) } : undefined;
    const cal = (extra: Record<string, unknown>) => {
      const props = {
        today: new Date(2026, 10, 30),
        'aria-label': '日付',
        events: ev,
        disabledDates: a.__state === 'disabled' ? () => true : undefined,
        ...(a.mode === 'range'
          ? { mode: 'range', defaultValue: { start: new Date(2026, 10, 16), end: new Date(2026, 10, 20) } }
          : { defaultValue: new Date(2026, 10, 18) }),
        ...extra,
      };
      return <Calendar key={`${a.mode}-${n}`} {...(props as CalendarProps)} />;
    };
    return [
      { label: '点', render: () => cal({}) },
      { label: '件数', render: () => cal({ eventDisplay: 'count' }) },
      { label: '凡例が長い', render: () => cal({ legend: { primary: S.ja, error: S.jaWord, neutral: S.url } }) },
      { label: '英語', render: () => cal({ locale: 'en', labels: { previousMonth: 'Previous month', nextMonth: 'Next month', today: 'Today', todayMark: 'today' } }) },
    ];
  },
});
