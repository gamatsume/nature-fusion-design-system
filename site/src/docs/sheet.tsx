import { useState, type MouseEvent } from 'react';
import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Panel } from '@nf/components/Panel';
import { Sheet, SheetClose } from '@nf/components/Sheet';
import { Stat, StatGroup } from '@nf/components/Stat';
import { Table } from '@nf/components/Table';
import { SampleHeader } from './dashboard';
import './sheet.css';

/* Samples for the Sheet page (fictional data). */

interface Bed {
  name: string;
  place: string;
  last: string;
  humidity: number;
  streak: number;
  state?: 'dry';
  week: number[];
}

const beds: Bed[] = [
  { name: 'スナゴケ', place: '屋上の鉢', last: '今日', humidity: 72, streak: 12, week: [1, 1, 0, 1, 1, 1, 1] },
  { name: 'ハイゴケ', place: '北の石組み', last: '昨日', humidity: 64, streak: 4, week: [1, 0, 1, 1, 0, 1, 1] },
  { name: 'タマゴケ', place: '苔玉', last: '3日前', humidity: 41, streak: 0, state: 'dry', week: [1, 1, 0, 0, 0, 0, 0] },
  { name: 'ヒノキゴケ', place: '蹲踞の脇', last: '今日', humidity: 80, streak: 21, week: [1, 1, 1, 1, 1, 1, 1] },
];
const days = ['月', '火', '水', '木', '金', '土', '日'];

function BedDetail({ bed }: { bed: Bed }) {
  return (
    <div className="doc-sheet-detail">
      <StatGroup>
        <Stat label="湿度" value={bed.humidity} unit="%" meter={bed.humidity / 100} />
        <Stat label="連続" value={bed.streak} unit="日" />
      </StatGroup>
      <div>
        <p className="doc-sheet-week__label" id={`week-${bed.name}`}>水やり（直近7日）</p>
        <ul className="doc-sheet-week" aria-labelledby={`week-${bed.name}`}>
          {bed.week.map((done, i) => (
            <li key={i} data-done={done ? '' : undefined}>
              <span className="doc-sheet-week__dot" aria-hidden="true" />
              <span className="doc-sheet-week__day" aria-hidden="true">{days[i]}</span>
              <span className="nf-visually-hidden">{days[i]}：{done ? 'あり' : 'なし'}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>最後の水やり：{bed.last}。{bed.state === 'dry' ? '表面が白く乾いている。霧吹きを2回。' : '葉が開いている。'}</p>
    </div>
  );
}

/** Moss dashboard: a table row opens its detail in a Sheet; the table stays in view. */
export function SheetMossSample() {
  const [bed, setBed] = useState<Bed | null>(null);
  const [open, setOpen] = useState(false);
  const show = (b: Bed) => {
    setBed(b);
    setOpen(true);
  };
  // a press anywhere on the row = its name button (focus returns there on close)
  const onRow = (b: Bed) => (e: MouseEvent<HTMLTableRowElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.querySelector('button')?.focus();
    show(b);
  };
  return (
    <div className="doc-dash">
      <SampleHeader />
      {/* narrow enough that the side sheet (400px at 1280) leaves the table readable */}
      <div className="doc-dash-row doc-sheet-dash-row">
        <Panel title="苔の区画" meta={`${beds.length}件`}>
          <Table caption="苔の区画" hideCaption>
            <thead>
              <tr>
                <th scope="col">名称</th>
                <th scope="col">最後の水やり</th>
                <th scope="col" data-numeric>湿度（%）</th>
              </tr>
            </thead>
            <tbody>
              {beds.map((b) => (
                <tr key={b.name} className="doc-sheet-row" onClick={onRow(b)}>
                  <th scope="row">
                    <button type="button" className="doc-sheet-row__button" aria-haspopup="dialog" onClick={() => show(b)}>
                      {b.name}
                    </button>
                  </th>
                  <td>{b.state === 'dry' ? <Badge tone="error">{b.last}</Badge> : b.last}</td>
                  <td data-numeric>{b.humidity}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>
      </div>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title={bed?.name ?? ''}
        description={bed ? `${bed.place}・最後の水やり ${bed.last}` : undefined}
        footer={
          <>
            <SheetClose render={<Button variant="secondary" />}>閉じる</SheetClose>
            <SheetClose render={<Button />}>水やりを記録</SheetClose>
          </>
        }
      >
        {bed && <BedDetail bed={bed} />}
      </Sheet>
    </div>
  );
}
