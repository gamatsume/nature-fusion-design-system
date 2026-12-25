// For scripts/check-calendar-day-id.mjs only (not a site page): a stay form (Ocean dark, fictional data, no request)
// whose ErrorSummary links lead to a day of a range Calendar (dayId), across months (N-007).
// Today = 2026-12-20. Full nights: 2026-12-31 and 2027-01-01. Closed: 2027-01-05 (disabledDates).
// Two Calendars have a dayId, each with its own prefix (stay-, other-): no id twice in the page. A third has none.
// A room (Button, aria-pressed) and 空室を確認 make the whole way possible with the keyboard; the room is kept.
// window.__check() checks the picked range; window.__set(y, m, d, y2, m2, d2) picks one without the keyboard.
import { StrictMode, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/tokens/tokens.css';
import { Calendar, calendarDateKey, type CalendarRange } from '../../src/components/Calendar';
import { ErrorSummary, type ErrorSummaryItem } from '../../src/components/Alert';
import { Button } from '../../src/components/Button';

const FULL = ['2026-12-31', '2027-01-01'];
const CLOSED = [new Date(2027, 0, 5)];
const dayId = (d: Date) => `stay-${calendarDateKey(d)}`;
const ROOMS = ['月の間', '潮の間'];
const md = (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日`;

function Page() {
  const [room, setRoom] = useState(0);
  const [range, setRangeState] = useState<CalendarRange | null>(null);
  const [free, setFree] = useState('');
  const result = useRef<HTMLParagraphElement>(null);
  const [month, setMonth] = useState(new Date(2026, 11, 1));
  const [errors, setErrors] = useState<ErrorSummaryItem[]>([]);
  const [count, setCount] = useState(0);
  // a new range or room: the old answer goes
  const clear = () => {
    setErrors([]);
    setFree('');
  };
  const setRange = (next: CalendarRange) => {
    setRangeState(next);
    clear();
  };
  useLayoutEffect(() => {
    if (free) result.current?.focus();
  }, [free, count]);
  const w = window as unknown as { __check: () => void; __set: (...n: number[]) => void };
  w.__set = (y, m, d, y2, m2, d2) => setRange({ start: new Date(y, m - 1, d), end: new Date(y2, m2 - 1, d2) });
  w.__check = () => {
    const e: ErrorSummaryItem[] = [];
    if (range) {
      for (let d = range.start; d < range.end; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
        const closed = CLOSED.some((c) => calendarDateKey(c) === calendarDateKey(d));
        if (FULL.includes(calendarDateKey(d)) || closed) {
          e.push({ id: dayId(d), message: `${md(d)}は${closed ? '休館日' : '満室'}です。` });
          // the link leads to a button of the shown month only
          setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
          break;
        }
      }
    }
    setErrors(e);
    setFree(range && e.length === 0 ? `${ROOMS[room]}　${md(range.start)}〜${md(range.end)}は空室です。` : '');
    setCount((n) => n + 1);
  };
  return (
    <main style={{ maxWidth: 480, margin: 'auto', padding: '1rem' }}>
      <h1>宿泊日（検査用）</h1>
      <ErrorSummary errors={errors} focusKey={count} />
      <div role="group" aria-label="客室">
        {ROOMS.map((name, i) => (
          <Button key={name} aria-pressed={room === i} variant={room === i ? 'primary' : 'secondary'} onClick={() => { setRoom(i); clear(); }}>
            {name}
          </Button>
        ))}
      </div>
      <div className="nf-field">
        <Calendar
          className="stay"
          mode="range"
          aria-label="宿泊日"
          today={new Date(2026, 11, 20)}
          min={new Date(2026, 11, 20)}
          disabledDates={CLOSED}
          month={month}
          onMonthChange={setMonth}
          value={range}
          onValueChange={setRange}
          dayId={dayId}
        />
      </div>
      <Button className="confirm" onClick={() => w.__check()}>空室を確認</Button>
      {free && <p ref={result} tabIndex={-1} className="free">{free}</p>}
      <Calendar aria-label="2 台目" className="other" today={new Date(2026, 11, 20)} dayId={(d) => `other-${calendarDateKey(d)}`} />
      <Calendar aria-label="比較（dayId なし）" className="plain" today={new Date(2026, 11, 20)} />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Page /></StrictMode>);
