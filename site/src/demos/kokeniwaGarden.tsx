import { useId, useRef, useState } from 'react';
import { Badge, Tag } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { ConfirmDialog } from '@nf/components/Dialog';
import { Link } from '@nf/components/Link';
import { Panel } from '@nf/components/Panel';
import { Sheet, SheetClose } from '@nf/components/Sheet';
import { Stat, StatGroup } from '@nf/components/Stat';
import { Switch } from '@nf/components/Switch';
import { Table } from '@nf/components/Table';
import { Textarea } from '@nf/components/Textarea';
import type { Toaster } from '@nf/components/Toast';
import { DemoImage } from './DemoImage';

/* Kokeniwa: the garden beds and the memos. Each opens its detail in a Sheet (bottom on sp, right from tablet). */

export interface Bed {
  id: string;
  name: string;
  place: string;
  /** Days since the last watering (0 = today). */
  last: number;
  humidity: number;
  streak: number;
  /** In 今日のマスト (the Switch in the sheet). */
  must: boolean;
}

export const initialBeds: Bed[] = [
  { id: 'suna', name: 'スナゴケ', place: '屋上の鉢', last: 0, humidity: 72, streak: 12, must: false },
  { id: 'hai', name: 'ハイゴケ', place: '北の石組み', last: 1, humidity: 64, streak: 4, must: false },
  { id: 'tama', name: 'タマゴケ', place: '蹲踞の脇', last: 3, humidity: 41, streak: 0, must: false },
  { id: 'sugi', name: 'スギゴケ', place: '南の区画', last: 0, humidity: 80, streak: 21, must: false },
];

/** The close-up drawn at the head of the detail sheet (DemoImage mossBed seed). */
const bedScene: Record<string, number> = { suna: 1, hai: 2, tama: 3, sugi: 4 };

/** Dry: 2 days or more without water. */
export const isDry = (b: Bed) => b.last >= 2;
export const lastLabel = (days: number) => (days === 0 ? '今日' : days === 1 ? '昨日' : `${days}日前`);

/** 苔の区画: a table; the name opens the detail sheet (record a watering, put it in 今日のマスト). */
export function BedsPanel({ beds, onChange, toaster }: { beds: Bed[]; onChange: (beds: Bed[]) => void; toaster: Toaster }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const bed = beds.find((b) => b.id === openId);
  const dry = beds.filter(isDry).length;
  const update = (id: string, patch: Partial<Bed>) => onChange(beds.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  const record = (b: Bed) => {
    const before = beds;
    onChange(beds.map((x) => (x.id === b.id ? { ...x, last: 0, streak: x.last <= 1 ? x.streak + 1 : 1 } : x)));
    toaster({
      id: 'kk-water',
      tone: 'success',
      title: `${b.name}の水やりを記録した`,
      action: {
        label: '取り消す',
        onClick: () => {
          onChange(before);
          toaster({ id: 'kk-water', tone: 'info', title: `${b.name}の記録を取り消した` });
        },
        close: false,
      },
    });
  };
  return (
    <Panel title="苔の区画" emphasis="primary" meta={dry ? `${beds.length}区画・乾き ${dry}` : `${beds.length}区画`} id="beds">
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
            <tr key={b.id} className="kk-open-row">
              <th scope="row">
                <Link
                  render={<button type="button" />}
                  className="kk-open"
                  aria-haspopup="dialog"
                  onClick={() => {
                    // a toast left from before would sit over the sheet (SP)
                    toaster.close();
                    setOpenId(b.id);
                    setOpen(true);
                  }}
                >
                  {b.name}
                </Link>
              </th>
              <td>{isDry(b) ? <Badge tone="error">{lastLabel(b.last)}</Badge> : lastLabel(b.last)}</td>
              <td data-numeric>{b.humidity}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title={bed?.name ?? ''}
        description={bed ? `${bed.place}・最後の水やり ${lastLabel(bed.last)}` : undefined}
        footer={
          bed && (
            <>
              <SheetClose render={<Button variant="secondary" />}>閉じる</SheetClose>
              <SheetClose render={<Button />} onClick={() => record(bed)}>
                水やりを記録
              </SheetClose>
            </>
          )
        }
      >
        {bed && (
          <div className="kk-detail">
            <DemoImage scene="mossBed" seed={bedScene[bed.id]} ratio="5 / 2" caption={`仮の図：${bed.name}の葉の近景（${bed.place}）`} className="kk-detail__image" />
            <StatGroup>
              <Stat label="湿度" value={bed.humidity} unit="%" meter={bed.humidity / 100} />
              <Stat label="水やりの連続" value={bed.streak} unit="日" />
            </StatGroup>
            <p>{isDry(bed) ? '表面が白く乾いている。霧吹きを2回、日が高くなる前に。' : '葉が開いている。水やりは様子を見て。'}</p>
            <Switch
              placement="end"
              checked={bed.must}
              onCheckedChange={(must) => update(bed.id, { must })}
              description="「今日のマスト」に水やりを足す"
            >
              今日のマストに入れる
            </Switch>
          </div>
        )}
      </Sheet>
    </Panel>
  );
}

export interface Memo {
  id: string;
  text: string;
  tags: string[];
}

export const initialMemos: Memo[] = [
  { id: 'm1', text: 'ハイゴケは半日陰がよい', tags: ['苔'] },
  { id: 'm2', text: '石灯籠の脇に羊歯を足す案', tags: ['庭', '案'] },
  { id: 'm3', text: '飛び石のまわりの苔は踏まない', tags: ['庭'] },
];

const MEMO_MAX = 120;

/** 気になるメモ: a memo opens in a Sheet to edit (Textarea) or delete (ConfirmDialog); 書く opens an empty one. */
export function MemoPanel({ memos, onChange, toaster }: { memos: Memo[]; onChange: (memos: Memo[]) => void; toaster: Toaster }) {
  // the memo in the sheet: an id, 'new', or none
  const [target, setTarget] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [confirm, setConfirm] = useState(false);
  // after a delete the memo's button is gone: focus goes to 書く when the sheet has closed
  const writeButton = useRef<HTMLButtonElement>(null);
  const focusWrite = useRef(false);
  const memo = memos.find((m) => m.id === target);
  const fieldId = useId();
  const isNew = target === 'new';

  const show = (id: string) => {
    // a toast left from before would sit over the sheet (SP)
    toaster.close();
    setTarget(id);
    setDraft(memos.find((m) => m.id === id)?.text ?? '');
    setError(undefined);
    setOpen(true);
  };
  const undoable = (title: string, before: Memo[]) =>
    toaster({
      id: 'kk-memo',
      tone: 'success',
      title,
      action: {
        label: '取り消す',
        onClick: () => {
          onChange(before);
          toaster({ id: 'kk-memo', tone: 'info', title: 'メモを元に戻した' });
        },
        close: false,
      },
    });
  const save = () => {
    const text = draft.trim();
    if (!text) {
      setError('本文が空');
      document.getElementById(fieldId)?.focus();
      return;
    }
    const before = memos;
    if (isNew) {
      onChange([{ id: `m${Date.now()}`, text, tags: [] }, ...memos]);
      undoable('メモを足した', before);
    } else if (memo && text !== memo.text) {
      onChange(memos.map((m) => (m.id === memo.id ? { ...m, text } : m)));
      undoable('メモを保存した', before);
    }
    setOpen(false);
  };
  const remove = () => {
    if (!memo) return;
    onChange(memos.filter((m) => m.id !== memo.id));
    focusWrite.current = true;
    setOpen(false);
    toaster({ id: 'kk-memo', tone: 'success', title: 'メモを削除した' });
  };

  return (
    <Panel
      title="気になるメモ"
      id="memo"
      meta={`${memos.length}件`}
      actions={
        <Button ref={writeButton} variant="secondary" size="s" aria-haspopup="dialog" onClick={() => show('new')}>
          書く
        </Button>
      }
      empty="メモなし"
    >
      {memos.length > 0 && (
        <ul className="kk-memo">
          {memos.map((m) => (
            <li key={m.id}>
              <Link render={<button type="button" />} className="kk-open" aria-haspopup="dialog" onClick={() => show(m.id)}>
                {m.text}
              </Link>
              {m.tags.length > 0 && (
                <span className="kk-memo__tags">
                  {m.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      <Sheet
        open={open}
        onOpenChange={setOpen}
        onOpenChangeComplete={(o) => {
          if (o || !focusWrite.current) return;
          focusWrite.current = false;
          writeButton.current?.focus();
        }}
        title={isNew ? '新しいメモ' : 'メモを直す'}
        footer={
          <>
            {!isNew && (
              <Button variant="secondary" className="kk-sheet-delete" onClick={() => {
                  toaster.close();
                  setConfirm(true);
                }}>
                削除
              </Button>
            )}
            <SheetClose render={<Button variant="secondary" />}>キャンセル</SheetClose>
            <Button onClick={save}>保存</Button>
          </>
        }
      >
        <div className="kk-detail">
          <Textarea
            label="本文"
            id={fieldId}
            value={draft}
            onChange={(e) => {
              setDraft(e.currentTarget.value);
              if (error) setError(undefined);
            }}
            error={error}
            rows={3}
            autoResize
            maxRows={8}
            maxLength={MEMO_MAX}
            showCount
          />
          {memo && memo.tags.length > 0 && (
            <span className="kk-memo__tags">
              {memo.tags.map((t) => (
                <Tag key={t} label="タグ">
                  {t}
                </Tag>
              ))}
            </span>
          )}
          {/* inside the sheet's tree: the dialog nests over it (focus returns to 削除 on cancel) */}
          <ConfirmDialog
            open={confirm}
            onOpenChange={setConfirm}
            title="このメモを削除しますか？"
            description="削除したメモは元に戻せない。"
            confirmLabel="削除する"
            onConfirm={remove}
          />
        </div>
      </Sheet>
    </Panel>
  );
}
