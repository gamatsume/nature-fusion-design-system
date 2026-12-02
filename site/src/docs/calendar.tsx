import { useState } from 'react';
import { Badge } from '@nf/components/Badge';
import { Calendar, calendarDateKey, type CalendarEvent, type CalendarRange } from '@nf/components/Calendar';
import { Checklist, ChecklistItem } from '@nf/components/Checklist';
import { Pager } from '@nf/components/Pager';
import { Panel } from '@nf/components/Panel';
import { SampleHeader } from './dashboard';

/* Samples for the Calendar page (fictional data). Today = 2026-11-30. */

export const sampleToday = new Date(2026, 10, 30);

const ev = (label: string, tone?: CalendarEvent['tone']): CalendarEvent => ({ label, tone });
export const sampleEvents: Record<string, CalendarEvent[]> = {
  '2026-11-03': [ev('苔玉の植え替え')],
  '2026-11-09': [ev('見積もりの返事', 'error'), ev('道具の手入れ')],
  '2026-11-14': [ev('庭の下見')],
  '2026-11-18': [ev('打ち合わせ'), ev('石の手配', 'neutral'), ev('落ち葉拾い'), ev('請求書')],
  '2026-11-25': [ev('苔の観察会')],
  '2026-11-30': [ev('苔玉の水やり'), ev('見積もりの返事', 'error')],
  '2026-12-02': [ev('剪定')],
  '2026-12-04': [ev('打ち合わせ'), ev('石の手配', 'neutral')],
  '2026-12-10': [ev('苔の観察会')],
};

const status = { margin: 'var(--nf-space-component-s) 0 0', fontSize: 'var(--nf-typescale-body-sm-size)', color: 'var(--nf-color-on-surface-variant)' };
const md = (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日`;

export function CalendarSample() {
  const [day, setDay] = useState<Date | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Calendar aria-label="日付" today={sampleToday} value={day} onValueChange={setDay} />
      <p role="status" style={status}>{day ? `選んだ日：${md(day)}` : '日を選ぶ'}</p>
    </div>
  );
}

export function CalendarRangeSample() {
  const [range, setRange] = useState<CalendarRange | null>({ start: new Date(2026, 10, 16), end: new Date(2026, 10, 20) });
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Calendar aria-label="期間" mode="range" today={sampleToday} value={range} onValueChange={setRange} />
      <p role="status" style={status}>{range ? `期間：${md(range.start)}〜${md(range.end)}` : '開始日と終了日を選ぶ'}</p>
    </div>
  );
}

export function CalendarEventsSample({ display }: { display?: 'dots' | 'count' }) {
  // side by side: top-aligned (the dots sample is taller by its legend); stacked: room after the legend
  return (
    <div style={{ width: '100%', maxWidth: 320, alignSelf: 'flex-start', marginBottom: display === 'count' ? undefined : 'var(--nf-space-s)' }}>
      <Calendar
        aria-label="予定"
        today={sampleToday}
        events={sampleEvents}
        eventDisplay={display}
        legend={display === 'count' ? undefined : { primary: '予定', error: '期限', neutral: '小さな予定' }}
      />
    </div>
  );
}

/** min / max and disabled days (Sundays and a holiday). */
export function CalendarLimitsSample() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Calendar
        aria-label="予約日"
        today={sampleToday}
        weekStart={1}
        min={new Date(2026, 10, 10)}
        max={new Date(2026, 11, 20)}
        disabledDates={(d) => d.getDay() === 0 || calendarDateKey(d) === '2026-11-23'}
      />
    </div>
  );
}

export function CalendarLocaleSample() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Calendar
        aria-label="Date"
        locale="en"
        weekStart={1}
        today={sampleToday}
        labels={{
          previousMonth: 'Previous month',
          nextMonth: 'Next month',
          today: 'Today',
          todayMark: 'today',
          unavailable: 'unavailable',
          events: (n, l) => `${n} events: ${l.join(', ')}`,
        }}
      />
    </div>
  );
}

/** Moss dashboard: the month with events, the picked day's events beside it. */
export function CalendarMossSample() {
  const [day, setDay] = useState<Date>(sampleToday);
  const [month, setMonth] = useState<Date>(sampleToday);
  const list = sampleEvents[calendarDateKey(day)] ?? [];
  // the Pager in the Panel's actions moves the month (newest first: 2027-05 … 2026-06; today's month = index 6)
  const months = Array.from({ length: 12 }, (_, i) => new Date(2027, 4 - i, 1));
  const index = months.findIndex((m) => m.getFullYear() === month.getFullYear() && m.getMonth() === month.getMonth());
  return (
    <div className="doc-dash">
      <SampleHeader />
      <div className="doc-dash-row">
        <Panel
          title="予定"
          actions={
            <Pager
              labels={months.map((m) => `${m.getFullYear()}年${m.getMonth() + 1}月`)}
              index={index}
              onIndexChange={(i) => setMonth(months[i])}
              unit="月"
              resetTo={6}
              resetLabel="今日"
            />
          }
        >
          <Calendar
            aria-label="予定"
            header={false}
            today={sampleToday}
            weekStart={1}
            events={sampleEvents}
            month={month}
            onMonthChange={setMonth}
            min={months[11]}
            max={new Date(2027, 5, 0)}
            value={day}
            onValueChange={setDay}
          />
        </Panel>
        <Panel title={`${md(day)}の予定`} meta={list.length ? `${list.length}件` : undefined} empty="予定なし">
          {list.length ? (
            <Checklist>
              {list.map((e) => (
                <ChecklistItem key={e.label} meta={e.tone === 'error' ? <Badge tone="error">期限</Badge> : undefined}>
                  {e.label}
                </ChecklistItem>
              ))}
            </Checklist>
          ) : null}
        </Panel>
      </div>
    </div>
  );
}
