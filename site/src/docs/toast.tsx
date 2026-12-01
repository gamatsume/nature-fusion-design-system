import { useState } from 'react';
import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Panel } from '@nf/components/Panel';
import { Table } from '@nf/components/Table';
import { ToastProvider, createToaster, useToast, type ToastOptions } from '@nf/components/Toast';
import { SampleHeader } from './dashboard';
import './toast.css';

/* Samples for the Toast page (fictional data). Each sample has its own queue. */

const notices: ToastOptions[] = [
  { tone: 'info', title: '新しいコメント 2件', description: '「スナゴケの増やし方」に。' },
  { tone: 'success', title: 'リンクをコピーした' },
  { tone: 'warning', title: '下書きは端末にだけある', description: '通信が戻ったら送る。' },
  { tone: 'error', title: '送れなかった', description: '通信が切れた。', live: 'alert', action: { label: '再試行', onClick: () => {} } },
];

function Notices() {
  const toast = useToast();
  return (
    <div className="doc-toast-buttons">
      {notices.map((n) => (
        <Button key={n.tone} variant="secondary" size="s" onClick={() => toast(n)}>
          {n.tone}
        </Button>
      ))}
      <Button variant="secondary" size="s" onClick={() => notices.forEach((n) => toast({ ...n, action: undefined, live: undefined }))}>
        4件続けて
      </Button>
    </div>
  );
}

const baseToaster = createToaster();

/** Base: the four tones, and four at once (limit 3: the oldest leaves). */
export function ToastBaseSample() {
  return (
    <ToastProvider toaster={baseToaster}>
      <Notices />
    </ToastProvider>
  );
}

interface Bed {
  name: string;
  last: string;
  /** The value before the latest record (undo target). */
  prev?: string;
}
const initial: Bed[] = [
  { name: 'スナゴケ', last: '昨日' },
  { name: 'ハイゴケ', last: '2日前' },
  { name: 'タマゴケ', last: '3日前' },
];

function MossBoard() {
  const toast = useToast();
  const [beds, setBeds] = useState(initial);
  const set = (name: string, f: (b: Bed) => Bed) => setBeds((bs) => bs.map((b) => (b.name === name ? f(b) : b)));
  // one toast per bed (id): a new record or an undo replaces it
  const undo = (name: string) => {
    set(name, (b) => (b.prev === undefined ? b : { ...b, last: b.prev, prev: undefined }));
    toast({ id: `water-${name}`, tone: 'info', title: `${name}の記録を取り消した`, action: undefined });
  };
  const water = (name: string) => {
    // a second record on the same day keeps the record before today
    set(name, (b) => ({ ...b, prev: b.last === '今日' && b.prev !== undefined ? b.prev : b.last, last: '今日' }));
    toast({
      id: `water-${name}`,
      tone: 'success',
      title: `${name}の水やりを記録した`,
      // close: false — undo() replaces this toast (same id) with the info one
      action: { label: '取り消す', onClick: () => undo(name), close: false },
    });
  };
  return (
    <div className="doc-dash">
      <SampleHeader />
      <div className="doc-dash-row doc-toast-dash-row">
        <Panel title="水やり" meta={`${beds.length}区画`}>
          <Table caption="水やり" hideCaption className="doc-toast-table">
            <thead>
              <tr>
                <th scope="col">名称</th>
                <th scope="col">前回</th>
                <th scope="col">
                  <span className="site-visually-hidden">操作</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {beds.map((b) => (
                <tr key={b.name}>
                  <th scope="row">{b.name}</th>
                  <td>{b.last === '3日前' ? <Badge tone="error">{b.last}</Badge> : b.last}</td>
                  <td className="doc-toast-cell">
                    <div className="doc-toast-ops">
                      <Button
                        size="s"
                        variant="secondary"
                        className="doc-toast-undo"
                        disabled={b.prev === undefined}
                        focusableWhenDisabled
                        onClick={() => undo(b.name)}
                        aria-label={`${b.name}の記録を取り消す`}
                      >
                        取り消す
                      </Button>
                      <Button size="s" variant="secondary" onClick={() => water(b.name)} aria-label={`${b.name}の水やりを記録`}>
                        記録
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>
      </div>
    </div>
  );
}

const mossToaster = createToaster();

/** Moss dashboard: 記録 → 記録した（取り消す）. One toast per bed; the row has its own 取り消す. */
export function ToastMossSample() {
  return (
    <ToastProvider toaster={mossToaster} label="苔庭の手帳の通知">
      <MossBoard />
    </ToastProvider>
  );
}
