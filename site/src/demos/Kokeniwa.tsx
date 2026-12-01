import { Fragment, useEffect, useMemo, useState } from 'react';
import { AppHeader, AppHeaderLink } from '@nf/components/AppHeader';
import { Badge, Tag } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Sparkline } from '@nf/components/Chart';
import { Checklist, ChecklistItem } from '@nf/components/Checklist';
import { DashboardGrid, type DashboardGridItem } from '@nf/components/DashboardGrid';
import { DateGrid, type DateLevel } from '@nf/components/DateGrid';
import { ActivityGrid, activityDateKey, activityRange } from '@nf/components/ActivityGrid';
import { Link } from '@nf/components/Link';
import { MetaLine } from '@nf/components/MetaLine';
import { ModeToggle } from '@nf/components/ModeToggle';
import { Pager } from '@nf/components/Pager';
import { Panel } from '@nf/components/Panel';
import { Prose } from '@nf/components/Prose';
import { Stat, StatGroup } from '@nf/components/Stat';
import { Table } from '@nf/components/Table';
import { Tabs } from '@nf/components/Tabs';
import { ToastProvider, createToaster } from '@nf/components/Toast';
import { storage } from '@nf/components/_shared/storage';
import { SortIcon } from '@nf/icons';
import type { Mode } from '@nf/tokens';
import { DemoShell, useSectionSpy } from './DemoShell';
import { DEMO_MODE_KEYS, demoStartMode } from './DemoLoading';
import './kokeniwa.css';

/** 並び替え: up and down arrows. */

/* Kokeniwa (苔庭の手帳): a fictional personal dashboard. Theme: moss. All data is made up. */

const MODE_KEY = DEMO_MODE_KEYS.kokeniwa!;
const ORDER_KEY = 'nf-demo-kokeniwa-order';
/** This demo's own toasts (完了 → 取り消す). */
const kkToaster = createToaster();
/** Base date of the demo (fixed: dates, rates and the streak agree on every visit). */
const TODAY = new Date(2026, 10, 26);
const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];
const md = (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Repeatable pseudo-random 0–1 per seed (same data on server and client). */
const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- panels ---------- */

function MustPanel({ onMail }: { onMail: () => void }) {
  const tasks = [
    { text: '苔玉の水やり（朝のうちに）', key: 'water', done: true },
    { text: <>庭師さんへ見積もりの返事（<Link href="#feed" className="kk-nowrap" onClick={onMail}>メール</Link>）</>, key: 'reply', done: false, meta: <Badge tone="error">今日まで</Badge> },
    { text: '杉苔の区画の落ち葉拾い', key: 'leaves', done: false },
  ];
  const done = tasks.filter((t) => t.done).length;
  return (
    <Panel title="今日のマスト" emphasis="primary" meta={`${done} / ${tasks.length}`}>
      <Checklist>
        {tasks.map((t) => (
          <ChecklistItem key={t.key} done={t.done} meta={t.meta}>
            {t.text}
          </ChecklistItem>
        ))}
      </Checklist>
    </Panel>
  );
}

const weeks = [
  { label: '第48週（11/23〜）', goals: ['北側の石の下に砂苔を植える', '道具小屋の棚を一段ふやす'], note: '雨が多い週。水やりは控えめに。' },
  { label: '第47週（11/17〜）', goals: ['苔の図鑑を3種ぶん読む', '飛び石の目地を掃除'], note: '霜が降りた朝が一度あった。' },
  { label: '第46週（11/10〜）', goals: ['落ち葉用の熊手を買う', '苔玉を二つ植え替える'], note: '晴れが続き、朝夕だけ水やり。' },
];
function WeekPanel() {
  const [i, setI] = useState(0);
  const w = weeks[i];
  return (
    <Panel title="今週" actions={<Pager labels={weeks.map((x) => x.label)} index={i} onIndexChange={setI} unit="週" resetLabel="今週" />}>
      <Prose>
        <ul>
          {w.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p>{w.note}</p>
      </Prose>
    </Panel>
  );
}

function SchedulePanel({ today }: { today: Date }) {
  const items = [
    { in: 2, title: '苔むす寺の特別公開', where: '北山' },
    { in: 5, title: '盆栽教室（第3回）', where: '公民館' },
    { in: 12, title: '庭の剪定', where: '自宅' },
  ];
  return (
    <Panel title="予定" meta="今後2週間" id="schedule">
      <ul className="kk-rows">
        {items.map((it) => {
          const d = addDays(today, it.in);
          return (
            <li key={it.title}>
              <span className="kk-rows__date">
                {md(d)}（{WEEKDAYS[d.getDay()]}）
              </span>
              <span className="kk-rows__main">
                {it.title}
                <MetaLine>{it.where}</MetaLine>
              </span>
              <Badge variant={it.in <= 2 ? 'soft' : 'outline'} tone={it.in <= 2 ? 'warning' : 'neutral'}>
                あと{it.in}日
              </Badge>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function QuotePanel() {
  return (
    <Panel title="今日の格言" emphasis="quiet">
      <figure className="kk-quote">
        <blockquote>
          <p>小さなものは、ゆっくり育つ。急がせないことが手入れの半分。</p>
        </blockquote>
        <figcaption>
          <MetaLine>庭師の覚え書き</MetaLine>
        </figcaption>
      </figure>
    </Panel>
  );
}

const feeds = {
  sns: [
    { title: '朝露の杉苔、今朝がいちばんきれいだった', source: '@moss_walker_demo', time: '6:52', summary: '日の出から30分だけ、葉先の露が光る。撮るなら東側から低い角度で。' },
    { title: '苔テラリウムの蓋は少しだけ開ける', source: '@kokedama_lab_demo', time: '昨日', summary: '閉めきるとカビやすい。指一本ぶんの隙間で湿度はじゅうぶん保てる。' },
  ],
  news: [
    { title: '冬の庭、苔を守る3つの手入れ', source: '庭と暮らし', time: '8:10', summary: '霜柱で根が浮かないよう、落ち葉は全部どけずに薄く残す。踏み固めない。' },
    { title: '都市の屋上緑化に苔が選ばれる理由', source: 'まちの緑新聞', time: '昨日', summary: '水やりが少なく、重さも土の数分の一。夏の照り返しを和らげる。' },
  ],
  mail: [
    { title: '見積もりのご確認（庭の剪定）', source: '山野庭園', time: '昨日', summary: '剪定と苔の張り替えで2案。今日中にご返信いただければ12月第2週に伺える。' },
  ],
};
function FeedList({ items }: { items: (typeof feeds)['sns'] }) {
  return (
    <ul className="kk-feed">
      {items.map((f) => (
        <li key={f.title}>
          <p className="kk-feed__title">{f.title}</p>
          <p className="kk-feed__summary">{f.summary}</p>
          <MetaLine>
            {f.source}
            {f.time}
          </MetaLine>
        </li>
      ))}
    </ul>
  );
}
function FeedPanel({ tab, onTab }: { tab: string; onTab: (tab: string) => void }) {
  return (
    <Panel title="フィード" meta="要約" id="feed">
      <Tabs
        value={tab}
        onValueChange={onTab}
        aria-label="フィードの種類"
        items={[
          { value: 'sns', label: 'SNS', content: <FeedList items={feeds.sns} /> },
          { value: 'news', label: 'ニュース', content: <FeedList items={feeds.news} /> },
          { value: 'mail', label: 'メール', content: <FeedList items={feeds.mail} /> },
        ]}
      />
    </Panel>
  );
}

const habits = ['朝の散歩', '苔の観察ノート'];
/** One record per day (deterministic): the calendar, the bars and the streak all read it. Today is not recorded yet. */
const levelOn = (d: Date, habit: number): DateLevel | undefined => {
  const r = rand(d.getFullYear() * 400 + (d.getMonth() + 1) * 31 + d.getDate() + habit * 977);
  return r < 0.62 ? 'full' : r < 0.82 ? 'part' : r < 0.95 ? 'zero' : undefined;
};
const LEVEL_VALUE: Record<DateLevel, number> = { full: 2, part: 1, zero: 0 };

/** Records of one habit for the panels below (this month up to yesterday, the last 17 weeks, the streak). */
function useHabit(today: Date, h: number) {
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  return useMemo(() => {
    // this month, up to yesterday
    const values: Partial<Record<number, DateLevel>> = {};
    let full = 0;
    for (let d = 1; d < today.getDate(); d++) {
      const level = levelOn(new Date(year, month - 1, d), h);
      if (level) values[d] = level;
      if (level === 'full') full++;
    }
    // the last 17 weeks up to yesterday: 2 = できた, 1 = 少し, 0 = できなかった
    const weeks: Record<string, number> = {};
    // exactly the days the grid shows (Monday start, 17 weeks, up to yesterday): the summary counts the same days
    const { days } = activityRange(addDays(today, -1), 17, 1);
    for (const d of days) {
      const level = levelOn(d, h);
      if (level) weeks[activityDateKey(d)] = LEVEL_VALUE[level];
    }
    // summary of the 17 weeks: days with a record, the longest run of できた, できた this week (Monday to yesterday)
    let recorded = 0;
    let longest = 0;
    let run = 0;
    for (const d of days) {
      const level = levelOn(d, h);
      if (level) recorded++;
      run = level === 'full' ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
    const sinceMonday = (today.getDay() + 6) % 7;
    let thisWeek = 0;
    for (let i = 1; i <= sinceMonday; i++) if (levelOn(addDays(today, -i), h) === 'full') thisWeek++;
    // consecutive "full" days back from yesterday
    let streak = 0;
    while (levelOn(addDays(today, -1 - streak), h) === 'full') streak++;
    return { year, month, values, weeks, recorded, longest, thisWeek, sinceMonday, streak, rate: today.getDate() > 1 ? full / (today.getDate() - 1) : 0 };
  }, [today, h, year, month]);
}

function HabitPanel({ today, habit, onHabit }: { today: Date; habit: number; onHabit: (h: number) => void }) {
  // the day picked on the calendar (its record is shown under it)
  const [picked, setPicked] = useState<number | null>(null);
  // the focused day (arrow keys) previews its record; Enter / click picks it
  const [focused, setFocused] = useState<number | null>(null);
  const shown = focused ?? picked;
  const { year, month, values, rate, streak } = useHabit(today, habit);
  return (
    <Panel title="習慣" actions={<Pager order="list" labels={habits} index={habit} onIndexChange={(i) => { onHabit(i); setPicked(null); setFocused(null); }} unit="習慣" />}>
      <div className="kk-habit">
        <StatGroup>
          <Stat label="今月の達成率（できた日）" value={Math.round(rate * 100)} unit="%" meter={rate} />
          <Stat label="連続（昨日まで）" value={streak} unit="日" />
        </StatGroup>
        <div className="kk-habit__month">
          <DateGrid
            year={year}
            month={month}
            values={values}
            caption={`${month}月の${habits[habit]}`}
            today={today.getDate()}
            levelLabels={{ full: 'できた', part: '少し', zero: 'できなかった' }}
            onPickDay={setPicked}
            onFocusDay={setFocused}
            selectedDay={picked ?? undefined}
          />
          <p className="kk-habit__picked" role="status">
            {shown !== null && values[shown]
              ? `${month}月${shown}日の記録：${{ full: 'できた', part: '少し', zero: 'できなかった' }[values[shown]!]}（${habits[habit]}）${shown !== picked ? '　Enter で選ぶ' : ''}`
              : '印のある日を選ぶと、その日の記録'}
          </p>
        </div>
      </div>
    </Panel>
  );
}

/** The same habit over 17 weeks (ActivityGrid). */
function StreakPanel({ today, habit }: { today: Date; habit: number }) {
  const { weeks, recorded, longest, thisWeek, sinceMonday } = useHabit(today, habit);
  return (
    <Panel title="続き具合" meta={habits[habit]}>
      <div className="kk-streak-wrap"><div className="kk-streak">
      <ActivityGrid
        end={addDays(today, -1)}
        weekStart={1}
        values={weeks}
        max={2}
        levels={2}
        caption={`直近17週間の${habits[habit]}（昨日まで）`}
        formatValue={(v) => (v === null ? '記録なし' : ['できなかった', '少し', 'できた'][v])}
        legendLabels={{ less: 'できなかった', more: 'できた' }}
      />
      <StatGroup className="kk-streak__stats">
        <Stat size="s" label="記録した日" value={recorded} unit="日" />
        <Stat size="s" label="最長の連続" value={longest} unit="日" />
        <Stat size="s" label="今週できた" value={thisWeek} unit={`/ ${sinceMonday}日`} />
      </StatGroup>
      </div></div>
    </Panel>
  );
}

function BodyPanel() {
  const steps = [6200, 8100, 7400, 9800, 5300, 8800, 10400];
  return (
    <Panel title="からだ" meta="直近7日">
      <ul className="kk-rows">
        <li>
          <StatGroup className="kk-rows__main">
            <Stat size="s" label="歩数" value={steps.at(-1)!.toLocaleString('ja-JP')} unit="歩" />
          </StatGroup>
          <Sparkline values={steps} label="歩数（7日）" />
        </li>
        <li>
          <StatGroup className="kk-rows__main">
            <Stat size="s" label="睡眠" value="7.2" unit="時間" />
          </StatGroup>
          <Sparkline values={[6.1, 6.8, 7.4, 7.0, 6.5, 7.8, 7.2]} label="睡眠（7日）" />
        </li>
        <li>
          <StatGroup className="kk-rows__main">
            <Stat size="s" label="水分" value="1.6" unit="L" />
          </StatGroup>
          <Sparkline values={[1.2, 1.5, 1.4, 1.8, 1.3, 1.7, 1.6]} label="水分（7日）" />
        </li>
      </ul>
    </Panel>
  );
}

const subs = [
  // name = phrases: <wbr> between them where word-break: auto-phrase is not supported
  { name: ['音楽の', '配信'], cycle: '月', price: 980, next: 3 },
  { name: ['植物', '図鑑', 'アプリ'], cycle: '年', price: 2400, next: 41 },
  { name: ['クラウド', '保存'], cycle: '月', price: 250, next: 9 },
  { name: ['庭の', '雑誌', '（電子版）'], cycle: '月', price: 880, next: 18 },
].sort((a, b) => a.next - b.next); // next bill first
function SubsPanel() {
  const perMonth = (x: (typeof subs)[number]) => (x.cycle === '年' ? x.price / 12 : x.price);
  const monthly = subs.reduce((sum, x) => sum + perMonth(x), 0);
  const yen = (n: number) => Math.round(n).toLocaleString('ja-JP');
  return (
    <Panel title="サブスク" meta={`${subs.length}件・年払いは ÷12 で合計`} id="subs">
      <Table caption="サブスクの一覧" hideCaption zebra>
        <thead>
          <tr>
            <th scope="col">名称</th>
            <th scope="col" data-numeric>金額（円）</th>
            <th scope="col" data-width="fit">次の請求</th>
          </tr>
        </thead>
        <tbody>
          {subs.map((s) => (
            <tr key={s.name.join('')}>
              <th scope="row">
                {s.name.map((p, i) => (
                  <Fragment key={i}>
                    {i > 0 && <wbr />}
                    {p}
                  </Fragment>
                ))}
              </th>
              <td data-numeric>
                {s.cycle === '年' ? (
                  <>
                    {yen(s.price)}/年<span className="kk-sub-per">月 {yen(perMonth(s))}</span>
                  </>
                ) : (
                  <>{yen(s.price)}/月</>
                )}
              </td>
              <td data-width="fit">
                <Badge tone={s.next <= 3 ? 'warning' : 'neutral'} variant={s.next <= 3 ? 'soft' : 'outline'}>
                  あと{s.next}日
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">合計（月あたり）</th>
            <td data-numeric>{yen(monthly)}</td>
            <td />
          </tr>
        </tfoot>
      </Table>
    </Panel>
  );
}

function MemoPanel() {
  const memos = [
    { text: 'ハイゴケは半日陰がよい', tags: ['苔'] },
    { text: '石灯籠の脇に羊歯を足す案', tags: ['庭', '案'] },
    { text: '飛び石のまわりの苔は踏まない', tags: ['庭'] },
  ];
  return (
    <Panel title="気になるメモ" id="memo">
      <ul className="kk-memo">
        {memos.map((m) => (
          <li key={m.text}>
            <span>{m.text}</span>
            <span className="kk-memo__tags">
              {m.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/* ---------- page ---------- */

export default function Kokeniwa() {
  // saved choice of this demo wins over the docs site's mode (same rule as the loading screen)
  const [mode, setMode] = useState<Mode>(() => demoStartMode('moss', 'kokeniwa'));
  const [editing, setEditing] = useState(false);
  // order when 並び替え started: 完了 with a different order → a toast with 取り消す (back to this order)
  const [orderBefore, setOrderBefore] = useState<string | null>(null);
  const toggleEditing = () => {
    if (!editing) {
      setOrderBefore(storage.get(ORDER_KEY));
      setEditing(true);
      return;
    }
    setEditing(false);
    const before = orderBefore;
    if (storage.get(ORDER_KEY) === before) return;
    kkToaster({
      id: 'kk-order',
      tone: 'success',
      title: '並び順を保存した',
      action: {
        label: '取り消す',
        onClick: () => {
          storage.set(ORDER_KEY, before);
          kkToaster({ id: 'kk-order', tone: 'info', title: '並び順を元に戻した' });
        },
        close: false,
      },
    });
  };
  // the nav marks the part of the page in view (subs / memo; above them = ホーム)
  const section = useSectionSpy(['subs', 'memo']) ?? 'top';
  // the "メール" link in 今日のマスト opens the mail tab of フィード
  const [feedTab, setFeedTab] = useState('sns');
  // fixed base date of the demo (late in the month: the calendar and the streak have records)
  const today = TODAY;
  const [habit, setHabit] = useState(0);

  // span 2 everywhere: three lanes that pack like masonry (dense fills the shortest lane). Primary first.
  const items = useMemo<DashboardGridItem[]>(() => [
    { id: 'must', label: '今日のマスト', span: 2, node: <MustPanel onMail={() => setFeedTab('mail')} /> },
    { id: 'schedule', label: '予定', span: 2, node: <SchedulePanel today={today} /> },
    { id: 'week', label: '今週', span: 2, node: <WeekPanel /> },
    { id: 'tasks', label: '予定タスク', span: 2, node: <Panel title="予定タスク" empty="今日の予定タスクなし" actions={<Link href="#schedule">予定を見る</Link>}>{[]}</Panel> },
    { id: 'feed', label: 'フィード', span: 2, node: <FeedPanel tab={feedTab} onTab={setFeedTab} /> },
    { id: 'habit', label: '習慣', span: 2, node: <HabitPanel today={today} habit={habit} onHabit={setHabit} /> },
    { id: 'streak', label: '続き具合', span: 2, node: <StreakPanel today={today} habit={habit} /> },
    { id: 'subs', label: 'サブスク', span: 2, node: <SubsPanel /> },
    { id: 'memo', label: '気になるメモ', span: 2, node: <MemoPanel /> },
    { id: 'body', label: 'からだ', span: 2, node: <BodyPanel /> },
    // closing line: quiet, full width, under three lanes that end together
    { id: 'quote', label: '今日の格言', span: 6, node: <QuotePanel /> },
  ], [today, feedTab, habit]);

  return (
    <DemoShell theme="moss" mode={mode} title="苔庭の手帳 — Moss のダッシュボード">
      <ToastProvider toaster={kkToaster} label="苔庭の手帳の通知">
      <div className="kokeniwa">
        <AppHeader
          sticky
          title="苔庭の手帳"
          subtitle={`${today.getFullYear()}年${md(today)}（${WEEKDAYS[today.getDay()]}）`}
          nav={
            <>
              <AppHeaderLink href="#top" current={section === 'top' && 'location'}>
                ホーム
              </AppHeaderLink>
              <AppHeaderLink href="#subs" current={section === 'subs' && 'location'}>サブスク</AppHeaderLink>
              <AppHeaderLink href="#memo" current={section === 'memo' && 'location'}>ノート</AppHeaderLink>
            </>
          }
          tools={
            <>
              {/* the label says what a press does (並び替え ⇄ 完了); no aria-pressed */}
              <Button variant="secondary" className="kk-sort" data-on={editing || undefined} onClick={toggleEditing}>
                <SortIcon />
                <span className="nf-tool-label">{editing ? '完了' : '並び替え'}</span>
              </Button>
              <ModeToggle storageKey={MODE_KEY} onModeChange={setMode} />
            </>
          }
        />
        <main className="kokeniwa__main" id="top">
          <DashboardGrid items={items} storageKey={ORDER_KEY} editing={editing} fillColumns />
          <p className="kokeniwa__note">表示しているのは架空のデータで、団体・人物の名前はすべて架空です。並び順はこのブラウザに保存。Nature Fusion Design System のデモ。</p>
        </main>
      </div>
      </ToastProvider>
    </DemoShell>
  );
}
