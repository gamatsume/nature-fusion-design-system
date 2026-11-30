import { useState } from 'react';
import { AppHeader, AppHeaderLink } from '@nf/components/AppHeader';
import { Badge } from '@nf/components/Badge';
import { BarChart } from '@nf/components/Chart';
import { Checklist, ChecklistItem } from '@nf/components/Checklist';
import { DashboardGrid } from '@nf/components/DashboardGrid';
import { DateGrid, type DateLevel } from '@nf/components/DateGrid';
import { ModeToggle } from '@nf/components/ModeToggle';
import { Pager } from '@nf/components/Pager';
import { Panel } from '@nf/components/Panel';
import { Stat, StatGroup } from '@nf/components/Stat';

/* Samples for the Dashboard pages (fictional data). */

export function PagerSample({ withExtra }: { withExtra?: boolean }) {
  const labels = ['11月30日', '11月29日', '11月27日', '11月26日'];
  const [i, setI] = useState(0);
  return (
    <Pager labels={labels} index={i} onIndexChange={setI} unit="日" resetLabel="今日">
      {withExtra ? `${labels.length - i} / ${labels.length}` : undefined}
    </Pager>
  );
}

export function SampleHeader() {
  return (
    <AppHeader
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
      <DateGrid year={2026} month={11} values={month} caption="11月の朝の散歩" today={30} onPickDay={setDay} />
      <p role="status" style={{ margin: 'var(--nf-spacing-component-s) 0 0', fontSize: 'var(--nf-typescale-body-sm-size)', color: 'var(--nf-color-on-surface-variant)' }}>
        {level ? `選んだ日：11月${day}日（${levelText[level]}）` : '印のある日を選ぶ'}
      </p>
    </div>
  );
}

export const dailyBars = [3, 2, 3, 1, 0, 3, 2, 3, 3, 1, 2, 3, 2, 3].map((value, i) => ({ label: `11/${i + 16}`, value }));

/** Moss in one panel row: header, primary panel, stats, chart. */
export function MossSample() {
  return (
    <div className="doc-dash">
      <SampleHeader />
      <div className="doc-dash-row">
        <Panel title="今日のマスト" emphasis="primary" meta="1 / 3">
          <Checklist>
            <ChecklistItem done>苔玉の水やり</ChecklistItem>
            <ChecklistItem meta={<Badge tone="error">今日まで</Badge>}>見積もりの返事</ChecklistItem>
            <ChecklistItem>落ち葉拾い</ChecklistItem>
          </Checklist>
        </Panel>
        <Panel title="習慣" actions={<PagerSample />}>
          <StatGroup>
            <Stat label="達成率" value="72" unit="%" meter={0.72} />
            <Stat label="連続" value="4" unit="日" />
          </StatGroup>
        </Panel>
        <Panel title="日ごとの回数">
          <BarChart data={dailyBars} label="日ごとの回数（直近14日）" max={3} />
        </Panel>
      </div>
      <div className="doc-dash-row">
        <Panel title="予定タスク" empty="今日の予定タスクなし">{[]}</Panel>
      </div>
    </div>
  );
}
