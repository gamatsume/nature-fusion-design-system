import { Link as RouterLink } from 'react-router';
import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Alert, ToneAction } from '@nf/components/Alert';
import { AppHeader } from '@nf/components/AppHeader';
import { AppShell } from '@nf/components/AppShell';
import { Badge, Tag } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Calendar, calendarDateKey, type CalendarEvent } from '@nf/components/Calendar';
import { Sparkline } from '@nf/components/Chart';
import { Checklist, ChecklistItem } from '@nf/components/Checklist';
import { DashboardGrid, type DashboardGridItem } from '@nf/components/DashboardGrid';
import { DateGrid, type DateLevel } from '@nf/components/DateGrid';
import { ActivityGrid, activityDateKey, activityRange } from '@nf/components/ActivityGrid';
import { Link } from '@nf/components/Link';
import { MetaLine } from '@nf/components/MetaLine';
import { ModeToggle } from '@nf/components/ModeToggle';
import { NavRail } from '@nf/components/NavRail';
import { Pager } from '@nf/components/Pager';
import { Panel } from '@nf/components/Panel';
import { Prose } from '@nf/components/Prose';
import { Stat, StatGroup } from '@nf/components/Stat';
import { StatusBar, StatusItem } from '@nf/components/StatusBar';
import { Table } from '@nf/components/Table';
import { Tabs, TabsList } from '@nf/components/Tabs';
import { ToastProvider, createToaster } from '@nf/components/Toast';
import { Tooltip } from '@nf/components/Tooltip';
import { storage } from '@nf/components/_shared/storage';
import { ThemeEffect } from '@nf/effects';
import { CalendarIcon, CheckIcon, EditIcon, HomeIcon, RefreshIcon, SortIcon } from '@nf/icons';
import type { Mode } from '@nf/tokens';
import { DemoPauseToggle, DemoShell, useMediaQuery } from './DemoShell';
import { DEMO_MODE_KEYS, demoStartMode } from './DemoLoading';
import { DemoImage } from './DemoImage';
import { BedsPanel, MemoPanel, initialBeds, initialMemos, isDry, type Bed, type Memo } from './kokeniwaGarden';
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

/** 今日のマスト: the fixed tasks and the beds put in from 苔の区画. */
function mustTasks(beds: Bed[], onMail?: () => void) {
  return [
    { text: '苔玉の水やり（朝のうちに）', key: 'water', done: true, meta: undefined },
    { text: <>庭師さんへ見積もりの返事（<Link href="#feed" className="kk-nowrap" onClick={onMail}>メール</Link>）</>, key: 'reply', done: false, meta: <Badge tone="error">今日まで</Badge> },
    { text: 'スギゴケの区画の落ち葉拾い', key: 'leaves', done: false, meta: undefined },
    // beds put in by the Switch of 苔の区画: done once today's watering is recorded
    ...beds.filter((b) => b.must).map((b) => ({ text: `${b.name}（${b.place}）の水やり`, key: `bed-${b.id}`, done: b.last === 0, meta: undefined })),
  ];
}

function MustPanel({ onMail, beds }: { onMail: () => void; beds: Bed[] }) {
  const tasks = mustTasks(beds, onMail);
  const done = tasks.filter((t) => t.done).length;
  return (
    <Panel title="今日のマスト" emphasis="primary" id="must" meta={`${done} / ${tasks.length}`}>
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
  { label: '第48週', from: '11/23〜', goals: ['北側の石の下に砂苔を植える', '道具小屋の棚を一段ふやす'], note: '雨が多い週。水やりは控えめに。' },
  { label: '第47週', from: '11/17〜', goals: ['苔の図鑑を3種ぶん読む', '飛び石の目地を掃除'], note: '霜が降りた朝が一度あった。' },
  { label: '第46週', from: '11/10〜', goals: ['落ち葉用の熊手を買う', '苔玉を二つ植え替える'], note: '晴れが続き、朝夕だけ水やり。' },
];
function WeekPanel() {
  const [i, setI] = useState(0);
  const w = weeks[i];
  return (
    <Panel title="今週" meta={w.from} id="week" emphasis="quiet" actions={<Pager labels={weeks.map((x) => x.label)} index={i} onIndexChange={setI} unit="週" resetLabel="今週" />}>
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

/** Plans: shown on the calendar and in the list; their tasks fill 予定タスク for the picked day. */
const plans: { in: number; title: string; where: string; tone?: CalendarEvent['tone']; tasks: { text: string; done?: boolean }[] }[] = [
  { in: -4, title: '苔の観察会', where: '植物園', tone: 'neutral', tasks: [{ text: 'ルーペを持っていく', done: true }, { text: '観察ノートに3種を書く', done: true }] },
  { in: 0, title: '見積もりの返事の期限', where: '山野庭園', tone: 'error', tasks: [{ text: '剪定の2案のどちらにするか決める' }, { text: '山野庭園へ返信する' }] },
  { in: 2, title: '苔むす寺の特別公開', where: '北山', tasks: [{ text: '拝観券を印刷する' }, { text: '雨具を用意する' }] },
  { in: 5, title: '盆栽教室（第3回）', where: '公民館', tasks: [{ text: '剪定ばさみを研ぐ' }] },
  { in: 12, title: '庭の剪定', where: '自宅', tasks: [{ text: '飛び石のまわりに目印の紐を張る' }, { text: '道具小屋を片づける' }] },
];
const plansOn = (today: Date, d: Date) => plans.filter((p) => calendarDateKey(addDays(today, p.in)) === calendarDateKey(d));
const sameDay = (a: Date, b: Date) => calendarDateKey(a) === calendarDateKey(b);
const dayLabel = (today: Date, d: Date) => (sameDay(today, d) ? '今日' : `${md(d)}（${WEEKDAYS[d.getDay()]}）`);

/** 予定: the month (Calendar) or the next two weeks (list), switched by a TabsList. A picked day drives 予定タスク. */
function SchedulePanel({ today, day, onDay }: { today: Date; day: Date; onDay: (d: Date) => void }) {
  const [view, setView] = useState('month');
  const events = useMemo(() => {
    const out: Record<string, CalendarEvent[]> = {};
    for (const p of plans) (out[calendarDateKey(addDays(today, p.in))] ??= []).push({ label: p.title, tone: p.tone });
    return out;
  }, [today]);
  const upcoming = plans.filter((p) => p.in >= 0 && p.in <= 14);
  const picked = plansOn(today, day);
  const pickedTasks = picked.reduce((n, p) => n + p.tasks.length, 0);
  return (
    <Panel
      title="予定"
      id="schedule"
      meta={view === 'list' ? '今後2週間' : undefined}
      actions={
        <TabsList
          aria-label="予定の表示"
          controls="kk-schedule-view"
          value={view}
          onValueChange={setView}
          items={[
            { value: 'month', label: '月' },
            { value: 'list', label: '一覧' },
          ]}
        />
      }
    >
      {/* both views in one cell: the card keeps the taller height, so switching does not move the other cards */}
      <div id="kk-schedule-view" className="kk-schedule-views">
        <div className="kk-schedule-view" data-hidden={view !== 'month' || undefined} inert={view !== 'month'}>
          <Calendar aria-label="予定のカレンダー" today={today} weekStart={1} events={events} value={day} onValueChange={onDay} className="kk-calendar" />
        </div>
        <div className="kk-schedule-view" data-hidden={view !== 'list' || undefined} inert={view !== 'list'}>
          <ul className="kk-rows kk-plans">
            {upcoming.map((it) => {
              const d = addDays(today, it.in);
              return (
                <li key={it.title} data-selected={sameDay(d, day) || undefined}>
                  <span className="kk-rows__date">{md(d)}（{WEEKDAYS[d.getDay()]}）</span>
                  <span className="kk-rows__main">
                    <Link render={<button type="button" />} className="kk-open" aria-pressed={sameDay(d, day)} onClick={() => onDay(d)}>
                      {it.title}
                    </Link>
                    <MetaLine>{it.where}</MetaLine>
                  </span>
                  <Badge variant={it.in <= 2 ? 'soft' : 'outline'} tone={it.tone === 'error' ? 'error' : it.in <= 2 ? 'warning' : 'neutral'}>
                    {it.in === 0 ? '今日' : `あと${it.in}日`}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {/* the picked day, in the card too (予定タスク may be in another column) */}
      <p className="kk-schedule__picked">
        <span role="status">
          {dayLabel(today, day)}：{picked.length ? `予定${picked.length}件・タスク${pickedTasks}件` : '予定なし'}
        </span>
        {picked.length > 0 && (
          <>
            {' '}
            <Link href="#tasks">予定タスクへ</Link>
          </>
        )}
      </p>
    </Panel>
  );
}

/** 予定タスク: the tasks of the day picked in 予定. */
function TasksPanel({ today, day, onToday }: { today: Date; day: Date; onToday: () => void }) {
  const list = plansOn(today, day);
  const count = list.reduce((n, p) => n + p.tasks.length, 0);
  const label = dayLabel(today, day);
  return (
    <Panel
      title={`${label}の予定タスク`}
      meta={count ? `${count}件` : undefined}
      empty="予定なし"
      emptyLayout="block"
      actions={!sameDay(today, day) && <Button variant="secondary" size="s" onClick={onToday}>今日</Button>}
      id="tasks"
    >
      {list.length > 0 && (
        <div className="kk-tasks">
          {list.map((p) => (
            <div key={p.title} className="kk-tasks__plan">
              <div className="kk-tasks__title">
                <span>{p.title}</span>
                <MetaLine>{p.where}</MetaLine>
              </div>
              <Checklist>
                {p.tasks.map((t) => (
                  <ChecklistItem key={t.text} done={t.done}>
                    {t.text}
                  </ChecklistItem>
                ))}
              </Checklist>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

function QuotePanel() {
  return (
    <Panel title="今日の格言" emphasis="quiet" id="quote">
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

/** 今朝の庭 / 夕暮れの庭: the garden at this hour as one panel of the grid (light = morning, dark = dusk); the Theme's Effect over the picture. */
function GardenPanel({ mode }: { mode: Mode }) {
  const dusk = mode === 'dark';
  return (
    <Panel title={dusk ? '夕暮れの庭' : '今朝の庭'} id="garden">
      <div className="kk-garden">
        <div className="kk-garden__picture">
          <DemoImage
            scene="mossGarden"
            ratio="16 / 7"
            caption={dusk ? '仮の図：日没後の苔庭。苔の葉先で露だけが光る' : '仮の図：雨上がりの苔庭。飛び石のあいだの苔に露が残る'}
            captionPlacement="below"
          />
          {/* the Theme's default Effect (values from the Theme), only over the picture */}
          <ThemeEffect />
        </div>
        <p className="kk-garden__words">{dusk ? '日が落ち、蛍が低く苔を渡る。' : '雨上がり。葉が開き、先に露が残る。'}</p>
      </div>
    </Panel>
  );
}

/** The rail's sections: each rail item and the panels that belong to it (in page order). */
const SECTIONS: Record<string, string[]> = {
  top: ['must', 'beds', 'garden', 'feed'],
  schedule: ['schedule', 'tasks', 'week'],
  habit: ['habit', 'body'],
  subs: ['subs'],
  memo: ['memo', 'quote'],
};

/**
 * The section in view: of the sections whose panels span the bottom edge of the sticky header, the one that starts
 * lowest (the one the reader came to last; the grid packs panels in lanes, so sections overlap at wide widths).
 * null at the top of the page (ホーム).
 */
function useSectionInView(sections: Record<string, string[]>) {
  const [current, setCurrent] = useState<string | null>(null);
  const key = JSON.stringify(sections);
  useEffect(() => {
    const groups = JSON.parse(key) as Record<string, string[]>;
    const box = (id: string) => (document.getElementById(id)?.closest('.nf-dashboard-grid__item') ?? document.getElementById(id))?.getBoundingClientRect();
    let frame = 0;
    // a rail item that was pressed stays current until the reader scrolls by hand (wheel, touch, keys)
    let pinned: string | null | undefined;
    const update = () => {
      frame = 0;
      if (pinned !== undefined) return setCurrent(pinned);
      if (window.scrollY < 8) return setCurrent(null);
      const line = (document.querySelector('.kokeniwa .nf-app-header')?.getBoundingClientRect().bottom ?? 0) + 1;
      // the reader's eye: the top third of the screen (a section counts once its first panel reaches it)
      const eye = Math.max(line + 48, window.innerHeight / 3);
      let hit: string | null = null;
      let start = -Infinity;
      for (const [name, ids] of Object.entries(groups)) {
        const rs = ids.map(box).filter((r): r is DOMRect => !!r && r.height > 0);
        if (!rs.length) continue;
        const top = Math.min(...rs.map((r) => r.top));
        const bottom = Math.max(...rs.map((r) => r.bottom));
        if (top <= eye && bottom > line && top > start) [hit, start] = [name, top];
      }
      // at the bottom of the page a section low in its lane cannot reach the line: the one the URL points to, while it is on screen
      const target = window.location.hash.slice(1);
      const r = target in groups ? box(target) : undefined;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && r && r.bottom > line && r.top < window.innerHeight) hit = target;
      // at the bottom with no pressed item: the last section whose first panel is on screen (the usual end of a scroll spy)
      else if (atBottom && !target) {
        for (const [name, ids] of Object.entries(groups)) {
          const first = box(ids[0]);
          if (first && first.top >= line && first.top < window.innerHeight) hit = name;
        }
      }
      setCurrent(hit === 'top' ? null : hit);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('.kokeniwa .nf-nav-rail a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href')!.slice(1);
      pinned = id in groups && id !== 'top' ? id : null;
      setCurrent(pinned);
    };
    const release = (e: Event) => {
      if (e instanceof KeyboardEvent && !['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) return;
      if (pinned === undefined) return;
      pinned = undefined;
      onScroll();
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('click', onClick);
    for (const type of ['wheel', 'touchstart', 'keydown']) window.addEventListener(type, release, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('click', onClick);
      for (const type of ['wheel', 'touchstart', 'keydown']) window.removeEventListener(type, release);
    };
  }, [key]);
  return current;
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
/** New items that arrive when the sync succeeds. */
const fresh = {
  sns: [{ title: '霜の朝のハイゴケは赤みが差す', source: '@moss_walker_demo', time: '今', summary: '冷えた朝だけ葉先が赤茶に染まる。昼には緑に戻るので、見るなら朝のうち。' }],
  news: [{ title: '今週末は冷え込み、霜に注意', source: '庭と暮らし', time: '今', summary: '土曜の朝は氷点下の予報。鉢の苔は軒下へ、地面の苔は落ち葉を薄くかぶせて。' }],
  mail: [] as (typeof feeds)['sns'],
};
type FeedKey = keyof typeof feeds;

function FeedList({ items }: { items: (typeof feeds)['sns'] }) {
  return (
    <ul className="kk-feed">
      {items.map((f) => (
        <li key={f.title}>
          <p className="kk-feed__title">
            {f.title}
            {f.time === '今' && <Badge variant="soft" className="kk-feed__new">新着</Badge>}
          </p>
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

/** Note on the data: at the end of the status row from 1280px, under the panels below it. */
const NOTE = 'データと、団体・人物の名前はすべて架空。Nature Fusion Design System のデモ';

const FEED_META = '要約・昨日 21:40';

/** Time an update takes in the demo (ms). */
const SYNC_TIME = 1200;

/**
 * フィード: 更新 fetches new items. The first try fails (the line dropped): a warning Alert with 再試行 stays
 * until a try succeeds; yesterday's items stay readable meanwhile.
 * The Alert opens with the press (更新中) and the result takes its place at the same height, so what comes 1.2s later
 * does not move the tabs under the reader's finger. 閉じる puts it away.
 */
function FeedPanel({ tab, onTab, onSync }: { tab: string; onTab: (tab: string) => void; /** Result of an update (the status row shows it). */ onSync: (ok: boolean) => void }) {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [notice, setNotice] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [status, setStatus] = useState('');
  const [arrived, setArrived] = useState('');
  const tries = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    // the 再試行 or 閉じる button is gone: focus goes to the feed
    if (updated && document.activeElement === document.body) body.current?.focus({ preventScroll: true });
  }, [updated, notice]);
  const update = () => {
    setLoading(true);
    setNotice(true);
    setStatus('更新中');
    timer.current = setTimeout(() => {
      const ok = tries.current++ > 0;
      setLoading(false);
      setFailed(!ok);
      onSync(ok);
      if (!ok) return setStatus('フィードを更新できなかった');
      const news = updated ? '新着なし' : `新着${fresh.sns.length + fresh.news.length + fresh.mail.length}件`;
      setArrived(news);
      setStatus(`フィードを更新した。${news}`);
      setUpdated(true);
    }, SYNC_TIME);
  };
  const failure = (
    <Alert
      tone="warning"
      title="フィードを更新できなかった"
      action={
        <ToneAction onClick={update} disabled={loading} focusableWhenDisabled>
          {loading ? '更新中…' : '再試行'}
        </ToneAction>
      }
    >
      通信が切れた。表示は昨日 21:40 の時点。
    </Alert>
  );
  const list = (k: FeedKey) => (updated ? [...fresh[k], ...feeds[k]] : feeds[k]);
  return (
    <Panel
      title="フィード"
      meta={
        <span className="kk-feed-meta">
          <span>{updated ? '要約・今' : FEED_META}</span>
          {/* 今 is shorter: the first text keeps the width, so the title row does not fold back when the news arrives */}
          {updated && <span className="kk-feed-meta__size" aria-hidden="true">{FEED_META}</span>}
        </span>
      }
      id="feed"
      actions={
        <Button variant="secondary" size="s" onClick={update} disabled={loading || failed} focusableWhenDisabled>
          更新
        </Button>
      }
    >
      <div className="kk-feed-body" ref={body} tabIndex={-1}>
        {notice && (
          <div className="kk-feed-notice">
            {/* the tallest of the three keeps the height */}
            {!failed && <div className="kk-feed-notice__size" aria-hidden="true">{failure}</div>}
            {failed ? (
              failure
            ) : loading ? (
              <Alert title="フィードを更新中">{updated ? '表示は前回の更新の時点。' : '表示は昨日 21:40 の時点。'}</Alert>
            ) : (
              // key: 閉じる is a new button, so the focus on 再試行 does not land on it
              <Alert key="done" tone="success" title="フィードを更新した" action={<ToneAction onClick={() => setNotice(false)}>閉じる</ToneAction>}>
                {arrived}
              </Alert>
            )}
          </div>
        )}
        <p className="nf-visually-hidden" role="status">
          {status}
        </p>
        <Tabs
          value={tab}
          onValueChange={onTab}
          aria-label="フィードの種類"
          items={[
            { value: 'sns', label: 'SNS', content: <FeedList items={list('sns')} /> },
            { value: 'news', label: 'ニュース', content: <FeedList items={list('news')} /> },
            { value: 'mail', label: 'メール', content: <FeedList items={list('mail')} /> },
          ]}
        />
      </div>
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
    <Panel title="習慣" id="habit" actions={<Pager order="list" labels={habits} index={habit} onIndexChange={(i) => { onHabit(i); setPicked(null); setFocused(null); }} unit="習慣" />}>
      <div className="kk-habit">
        <StatGroup>
          <Stat label="今月の達成率（できた日）" value={Math.round(rate * 100)} unit="%" meter={rate} />
          <Stat label="連続（昨日まで）" value={streak} unit="日" />
        </StatGroup>
        <div className="kk-habit__month">
          <DateGrid
            weekStart={1}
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
    <Panel title="からだ" meta="直近7日" id="body">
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
                  {s.next}日後
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">月の合計</th>
            <td data-numeric>{yen(monthly)}</td>
            <td />
          </tr>
        </tfoot>
      </Table>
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
  // the rail marks the part of the page in view (above the panels it points to = ホーム)
  const section = useSectionInView(SECTIONS) ?? 'top';
  // the feed's last update, shown in the status row
  const [sync, setSync] = useState<'yesterday' | 'now' | 'failed'>('yesterday');
  // the "メール" link in 今日のマスト opens the mail tab of フィード
  const [feedTab, setFeedTab] = useState('sns');
  // fixed base date of the demo (late in the month: the calendar and the streak have records)
  const today = TODAY;
  const [habit, setHabit] = useState(0);
  // the day picked in 予定 (its tasks are in 予定タスク)
  const [day, setDay] = useState<Date>(TODAY);
  const [beds, setBeds] = useState<Bed[]>(initialBeds);
  const [memos, setMemos] = useState<Memo[]>(initialMemos);

  // one column (SP): 予定タスク right after 予定 (the tasks of the day picked there), on screen only.
  // The saved order is applied here (not by the grid), so it is never rewritten for SP; a move on SP saves what is shown.
  const oneColumn = useMediaQuery('(max-width: 767px)');
  const savedOrder = useSyncExternalStore(storage.subscribe, () => storage.get(ORDER_KEY), () => null);
  // SP: the grid keeps a moved order in memory; an order set from outside (取り消す) starts it again
  const written = useRef<string | null>(null);
  const [gridKey, setGridKey] = useState(0);
  useEffect(() => {
    if (oneColumn && savedOrder !== written.current) setGridKey((k) => k + 1);
  }, [oneColumn, savedOrder]);
  // span 2 everywhere: three lanes that pack like masonry (dense fills the shortest lane). Primary first.
  const items = useMemo<DashboardGridItem[]>(() => {
    const list: DashboardGridItem[] = [
      // order: the rail's sections in turn (ホーム → 予定 → 習慣 → サブスク → ノート), the main panels first
      { id: 'must', label: '今日のマスト', span: 2, node: <MustPanel onMail={() => setFeedTab('mail')} beds={beds} /> },
      { id: 'beds', label: '苔の区画', span: 2, node: <BedsPanel beds={beds} onChange={setBeds} toaster={kkToaster} /> },
      // the garden at this hour: a panel like the others (Moss has no decorative Hero)
      { id: 'garden', label: mode === 'dark' ? '夕暮れの庭' : '今朝の庭', span: 2, node: <GardenPanel mode={mode} /> },
      { id: 'feed', label: 'フィード', span: 2, node: <FeedPanel tab={feedTab} onTab={setFeedTab} onSync={(ok) => setSync(ok ? 'now' : 'failed')} /> },
      { id: 'schedule', label: '予定', span: 2, node: <SchedulePanel today={today} day={day} onDay={setDay} /> },
      { id: 'tasks', label: '予定タスク', span: 2, node: <TasksPanel today={today} day={day} onToday={() => setDay(today)} /> },
      { id: 'week', label: '今週', span: 2, node: <WeekPanel /> },
      // 習慣 and 続き具合 move as one (the Pager of 習慣 switches both)
      {
        id: 'habit',
        label: '習慣と続き具合',
        span: 2,
        node: (
          <div className="kk-stack">
            <HabitPanel today={today} habit={habit} onHabit={setHabit} />
            <StreakPanel today={today} habit={habit} />
          </div>
        ),
      },
      { id: 'body', label: 'からだ', span: 2, node: <BodyPanel /> },
      { id: 'subs', label: 'サブスク', span: 2, node: <SubsPanel /> },
      { id: 'memo', label: '気になるメモ', span: 2, node: <MemoPanel memos={memos} onChange={setMemos} toaster={kkToaster} /> },
      { id: 'quote', label: '今日の格言', span: 2, node: <QuotePanel /> },
    ];
    if (!oneColumn) return list;
    let saved: string[] = [];
    try {
      const v: unknown = JSON.parse(savedOrder ?? 'null');
      if (Array.isArray(v)) saved = v.filter((x): x is string => typeof x === 'string');
    } catch {
      /* no saved order */
    }
    const rank = (id: string) => (saved.includes(id) ? saved.indexOf(id) : saved.length + list.findIndex((i) => i.id === id));
    const sorted = [...list].sort((a, b) => rank(a.id) - rank(b.id));
    const tasks = sorted.find((i) => i.id === 'tasks')!;
    const rest = sorted.filter((i) => i !== tasks);
    rest.splice(rest.findIndex((i) => i.id === 'schedule') + 1, 0, tasks);
    return rest;
  }, [today, feedTab, habit, day, beds, memos, oneColumn, savedOrder, mode]);

  const at = (id: string) => (section === id ? ('location' as const) : undefined);
  // the status row: the garden now, from the page's data
  const mustLeft = mustTasks(beds).filter((t) => !t.done).length;
  const dryBeds = beds.filter(isDry).length;
  return (
    <DemoShell theme="moss" mode={mode} motion={mode === 'dark'} title="苔庭の手帳 — Moss のダッシュボード">
      <ToastProvider toaster={kkToaster} label="苔庭の手帳の通知">
        <AppShell
          className="kokeniwa"
          mainId="top"
          nav={
            <NavRail
              items={[
                { label: 'ホーム', href: '#top', icon: <HomeIcon />, current: at('top') },
                { label: '予定', href: '#schedule', icon: <CalendarIcon />, current: at('schedule') },
                { label: '習慣', href: '#habit', icon: <CheckIcon />, current: at('habit') },
                { label: 'サブスク', href: '#subs', icon: <RefreshIcon />, badge: subs.length, badgeLabel: `${subs.length}件`, current: at('subs') },
                { label: 'ノート', href: '#memo', icon: <EditIcon />, badge: memos.length, badgeLabel: `${memos.length}件`, current: at('memo') },
              ]}
            />
          }
          header={
            <AppHeader
              sticky
              title="苔庭の手帳"
              subtitle={`${today.getFullYear()}年${md(today)}（${WEEKDAYS[today.getDay()]}）`}
              tools={
                <>
                  {/* the label says what a press does (並び替え ⇄ 完了); no aria-pressed */}
                  <Tooltip content={editing ? '並び順を保存して終える' : 'パネルの並び順を変える'} side="bottom">
                    <Button variant="secondary" className="kk-sort" data-on={editing || undefined} onClick={toggleEditing}>
                      <SortIcon />
                      {/* shown at every width (no Tooltip on touch) */}
                      <span className="kk-sort__label">{editing ? '完了' : '並び替え'}</span>
                    </Button>
                  </Tooltip>
                  <ModeToggle storageKey={MODE_KEY} onModeChange={setMode} />
                </>
              }
            />
          }
          status={
            <StatusBar
              label="手帳の状態"
              end={
                // pc: デモ一覧へ in the row (the shell's floating link is hidden for this demo); below pc the shell's top row
                // has it (kokeniwa.css)
                <span className="kk-back">
                  {mode === 'dark' && <DemoPauseToggle />}
                  <Link className="kk-back__link" render={<RouterLink to="/demos" viewTransition />}>
                    デモ一覧へ
                  </Link>
                </span>
              }
            >
              {/* pc: what no panel says (the sync; the saved order is in the note at the end); below pc a summary of the panels in one line
                  (below 375px without the feed). Every item with its dot. Which: kokeniwa.css (no switch after the first paint) */}
              <StatusItem className="kk-status--pc" label="同期" tone={sync === 'failed' ? 'warning' : 'success'}>
                {sync === 'now' ? '今' : sync === 'failed' ? 'できなかった（昨日 21:40 まで）' : '昨日 21:40'}
              </StatusItem>
              <StatusItem className="kk-status--sp kk-status--wide" label="フィード" tone={sync === 'failed' ? 'warning' : 'success'}>
                {sync === 'now' ? '今更新' : sync === 'failed' ? '更新できず' : '昨日 21:40'}
              </StatusItem>
              <StatusItem className="kk-status--sp" label="マスト" tone={mustLeft ? 'warning' : 'success'}>
                {mustLeft ? `のこり ${mustLeft}` : 'すべて済み'}
              </StatusItem>
              <StatusItem className="kk-status--sp" label="乾き" tone={dryBeds ? 'warning' : 'success'}>
                {dryBeds ? `${dryBeds}区画` : 'なし'}
              </StatusItem>
            </StatusBar>
          }
        >
          <div className="nf-container kokeniwa__main">
            <DashboardGrid
              key={oneColumn ? gridKey : 'wide'}
              items={items}
              // SP: the order comes in through items; a move is saved by onOrderChange
              storageKey={oneColumn ? undefined : ORDER_KEY}
              onOrderChange={
                oneColumn
                  ? (ids) => {
                      written.current = JSON.stringify(ids);
                      storage.set(ORDER_KEY, written.current);
                    }
                  : undefined
              }
              editing={editing}
            />
            {/* the fixed facts of the notebook and the note on the data: at the end of the page */}
            <p className="kk-note">週は月曜始まり。並び順はこのブラウザに保存する。{NOTE}</p>
          </div>
        </AppShell>
      </ToastProvider>
    </DemoShell>
  );
}
