import { useState } from 'react';
import { AppHeader, AppHeaderLink } from '@nf/components/AppHeader';
import { AppShell } from '@nf/components/AppShell';
import { NavRail, type NavRailItem } from '@nf/components/NavRail';
import { StatusBar, StatusItem } from '@nf/components/StatusBar';
import { CalendarIcon, CheckIcon, EditIcon, HomeIcon, RefreshIcon } from '@nf/icons';
import { Badge } from '@nf/components/Badge';
import { BarChart } from '@nf/components/Chart';
import { Checklist, ChecklistItem } from '@nf/components/Checklist';
import { ActivityGrid, activityDateKey } from '@nf/components/ActivityGrid';
import { DashboardGrid } from '@nf/components/DashboardGrid';
import { DateGrid, type DateLevel } from '@nf/components/DateGrid';
import { ModeToggle } from '@nf/components/ModeToggle';
import { Pager } from '@nf/components/Pager';
import { Panel } from '@nf/components/Panel';
import { Stat, StatGroup } from '@nf/components/Stat';

/* Samples for the Dashboard pages (fictional data). */

export function PagerSample({ withExtra, caption, short, start = 0 }: { withExtra?: boolean; /** Sample name: the Pager goes into the actions of a Panel with this title (where the page places it). */ caption?: string; /** Short labels (11/30) for a narrow panel. */ short?: boolean; /** Index shown first (1 = 最新へ visible). */ start?: number }) {
  const labels = short ? ['11/30', '11/29', '11/27', '11/26'] : ['11月30日', '11月29日', '11月27日', '11月26日'];
  const [i, setI] = useState(start);
  const pager = (
    <Pager labels={labels} index={i} onIndexChange={setI} unit="日" resetLabel="今日">
      {withExtra ? `${labels.length - i} / ${labels.length}` : undefined}
    </Pager>
  );
  if (!caption) return pager;
  return (
    <Panel title={caption} actions={pager}>
      <p style={{ margin: 0 }}>{labels[i]}の記録</p>
    </Panel>
  );
}

export function SampleHeader() {
  return (
    <AppHeader
      headingLevel={2}
      title="苔庭の手帳"
      subtitle="11月30日（月）"
      nav={
        <>
          <AppHeaderLink href="#home" current>ホーム</AppHeaderLink>
          <AppHeaderLink href="#subs">サブスク</AppHeaderLink>
        </>
      }
      tools={<ModeToggle storageKey="nf-docs-sample-mode" />}
    />
  );
}

const lines = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} style={{ margin: 0 }}>{['苔玉の水やり', '落ち葉拾い', '見積もりの返事', '道具の手入れ', '図鑑を読む', '石の目地の掃除'][i % 6]}</p>);

export function GridSample({ storageKey }: { storageKey?: string }) {
  return (
    <DashboardGrid
      storageKey={storageKey}
      items={[
        { id: 'a', label: '今日のマスト', span: 2, node: <Panel title="今日のマスト" emphasis="primary">{lines(3)}</Panel> },
        { id: 'b', label: '今週', span: 2, node: <Panel title="今週">{lines(5)}</Panel> },
        { id: 'c', label: '格言', span: 2, node: <Panel title="格言" emphasis="quiet">{lines(1)}</Panel> },
        { id: 'd', label: '予定', span: 4, node: <Panel title="予定" empty="予定なし">{[]}</Panel> },
        { id: 'e', label: 'メモ', span: 2, node: <Panel title="メモ">{lines(2)}</Panel> },
      ]}
    />
  );
}

export function PanelEmphasisSample() {
  const body = (
    <Checklist>
      <ChecklistItem done>朝の散歩</ChecklistItem>
      <ChecklistItem meta={<Badge tone="error">今日まで</Badge>}>見積もりの返事</ChecklistItem>
    </Checklist>
  );
  return (
    <div className="doc-dash-row">
      <Panel title="primary" emphasis="primary">{body}</Panel>
      <Panel title="default">{body}</Panel>
      <Panel title="quiet" emphasis="quiet">{body}</Panel>
    </div>
  );
}

const month: Partial<Record<number, DateLevel>> = {};
for (let d = 1; d <= 29; d++) month[d] = d % 7 === 3 ? 'zero' : d % 4 === 1 ? 'part' : d % 9 === 0 ? undefined : 'full';
export function DateGridSample({ weekStart }: { weekStart?: 0 | 1 }) {
  return <DateGrid year={2026} month={11} values={month} caption="11月の朝の散歩" today={30} weekStart={weekStart} />;
}

const levelText = { full: 'できた', part: '一部', zero: 'できなかった' } as const;
/** Pickable days: the picked day and its level under the grid. */
export function DateGridPickSample() {
  const [day, setDay] = useState<number | null>(null);
  const level = day !== null ? month[day] : undefined;
  return (
    <div style={{ width: '100%', maxWidth: 280 }}>
      <DateGrid year={2026} month={11} values={month} caption="11月の朝の散歩" today={30} onPickDay={setDay} selectedDay={day ?? undefined} />
      <p role="status" style={{ margin: 'var(--nf-space-component-s) 0 0', fontSize: 'var(--nf-typescale-body-sm-size)', color: 'var(--nf-color-on-surface-variant)' }}>
        {level ? `選んだ日：11月${day}日（${levelText[level]}）` : '印のある日を選ぶ'}
      </p>
    </div>
  );
}

// 17 weeks up to 2026-11-30 (fictional): share of the day's habits done, 0–1; some days without a record
export const activityValues: Record<string, number> = {};
for (let i = 0; i < 17 * 7; i++) {
  const x = Math.abs((Math.sin((i + 3) * 12.9898) * 43758.5453) % 1);
  if (x < 0.1) continue;
  activityValues[activityDateKey(new Date(2026, 10, 30 - i))] = Math.round(x * 3) / 3;
}
const pct = (v: number | null) => (v === null ? '記録なし' : `${Math.round(v * 100)}%`);

export function ActivityGridSample({ weekdayLabels, levels }: { weekdayLabels?: boolean; levels?: number }) {
  return (
    <ActivityGrid end="2026-11-30" today="2026-11-30" weekStart={1} values={activityValues} max={1} levels={levels} caption="直近17週間の記録" weekdayLabels={weekdayLabels} formatValue={pct} />
  );
}

export function ActivityGridPickSample() {
  const [day, setDay] = useState<string | undefined>();
  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      <ActivityGrid end="2026-11-30" today="2026-11-30" weekStart={1} values={activityValues} max={1} caption="直近17週間の記録" formatValue={pct} onPick={(d) => setDay(d)} selected={day} />
      <p role="status" style={{ margin: 'var(--nf-space-component-s) 0 0', fontSize: 'var(--nf-typescale-body-sm-size)', color: 'var(--nf-color-on-surface-variant)' }}>
        {day ? `選んだ日：${Number(day.slice(5, 7))}月${Number(day.slice(8))}日（${pct(activityValues[day] ?? null)}）` : '記録のある日を選ぶ'}
      </p>
    </div>
  );
}

/** States of a pickable day side by side (focus drawn as it shows with the keyboard). */
export function DateGridStatesSample() {
  const focus = (rings: number) => ({ outline: '2px solid var(--nf-color-focus-ring)', outlineOffset: [2, 5, 8][rings] });
  const states: { label: string; today?: boolean; selected?: boolean; focus?: boolean }[] = [
    { label: '通常' },
    { label: '今日', today: true },
    { label: '選択', selected: true },
    { label: 'フォーカス', focus: true },
    { label: '選択＋フォーカス', selected: true, focus: true },
    { label: '選択＋今日＋フォーカス', selected: true, today: true, focus: true },
  ];
  return (
    <ul className="nf-date-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--nf-space-s)', margin: 0, padding: 0, listStyle: 'none' }}>
      {states.map((st) => (
        <li key={st.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--nf-space-component-s)', minWidth: 48 }}>
          <span
            className="nf-date-grid__mark nf-date-grid__pick"
            data-level="full"
            data-today={st.today || undefined}
            data-selected={st.selected || undefined}
            style={{ width: 24, ...(st.focus ? focus(Number(!!st.today) + Number(!!st.selected)) : {}) }}
            aria-hidden="true"
          >
            12
          </span>
          <span style={{ color: 'var(--nf-color-on-surface-variant)' }}>{st.label}</span>
        </li>
      ))}
    </ul>
  );
}

export const dailyBars = [3, 2, 3, 1, 0, 3, 2, 3, 3, 1, 2, 3, 2, 3].map((value, i) => ({ label: `11/${i + 16}`, value }));

export const railItems: NavRailItem[] = [
  { label: 'ホーム', href: '#rail-home', icon: <HomeIcon />, current: true },
  { label: '予定', href: '#rail-schedule', icon: <CalendarIcon />, badge: 2, badgeLabel: '今日の予定2件' },
  { label: '習慣', href: '#rail-habit', icon: <CheckIcon /> },
  { label: 'サブスク', href: '#rail-subs', icon: <RefreshIcon /> },
  { label: 'ノート', href: '#rail-memo', icon: <EditIcon /> },
];

export function NavRailSample({ label = 'メイン（見本）' }: { label?: string }) {
  return <NavRail aria-label={label} items={railItems} />;
}

/** The rail in an App Shell with the content area as pale blocks (the same scale as the App Shell sample). */
export function NavRailFrameSample() {
  return (
    <AppShell className="doc-rail-shell" height="auto" mainAs="div" nav={<NavRailSample />}>
      <div className="doc-dash" style={{ paddingTop: 'var(--nf-grid-gutter)' }} aria-hidden="true">
        <div className="doc-dash-row">
          <div className="doc-rail-block" />
          <div className="doc-rail-block" />
          <div className="doc-rail-block" />
        </div>
      </div>
    </AppShell>
  );
}

export function StatusBarSample() {
  return (
    <StatusBar label="手帳の状態（見本）" end="データはすべて架空">
      <StatusItem label="フィード" tone="success">
        昨日 21:40
      </StatusItem>
      <StatusItem label="マスト" tone="warning">
        のこり 2
      </StatusItem>
      <StatusItem label="乾き" tone="warning">
        1区画
      </StatusItem>
      <StatusItem label="次の請求">音楽の配信 3日後</StatusItem>
    </StatusBar>
  );
}

/** The Moss frame: NavRail + AppHeader + panels + StatusBar (a preview: no <main>, nothing sticks to the screen). */
export function ShellSample({ navLabel = 'メイン（見本）' }: { navLabel?: string }) {
  return (
    <AppShell height="auto" mainAs="div" nav={<NavRailSample label={navLabel} />} header={<AppHeader headingLevel={2} title="苔庭の手帳" subtitle="11月30日（月）" tools={<ModeToggle storageKey="nf-docs-sample-mode" />} />} status={<StatusBarSample />}>
      <div className="doc-dash" style={{ paddingTop: 'var(--nf-grid-gutter)' }}>
        <div className="doc-dash-row">
          <Panel title="今日のマスト" emphasis="primary" meta="1 / 3">
            <Checklist>
              <ChecklistItem done>苔玉の水やり</ChecklistItem>
              <ChecklistItem meta={<Badge tone="error">今日まで</Badge>}>見積もりの返事</ChecklistItem>
              <ChecklistItem>落ち葉拾い</ChecklistItem>
            </Checklist>
          </Panel>
          <Panel title="習慣" actions={<PagerSample short />}>
            <StatGroup>
              <Stat label="達成率" value="72" unit="%" meter={0.72} />
              <Stat label="連続" value="4" unit="日" />
            </StatGroup>
          </Panel>
          <Panel title="日ごとの回数">
            <BarChart data={dailyBars} label="日ごとの回数（直近14日）" max={3} />
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}

/** Moss in one frame: rail, header, panels, status row. */
export function MossSample() {
  return <ShellSample navLabel="メイン（Moss の見本）" />;
}
