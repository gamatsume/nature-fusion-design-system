import { useSyncExternalStore, type ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';
import { themeDefinitions } from '@nf/themes';
import type { MotionName } from '@nf/tokens';
import { pageLabel } from '../nav';
import { labEntries, labEntry, labPassedTo, labStages, type LabEntry, type LabStage } from '../playground/lab';
import { DocTable } from './index';

/** Motion name → its note on the Motion page (### name 和名). */
const motionJa: Record<MotionName, string> = { shimmer: 'きらめき', surface: '浮上', swell: 'うねり', settle: '着地', current: '潮流' };

const join = (items: ReactNode[]): ReactNode => items.flatMap((el, i) => (i ? ['・', el] : [el]));

/** Stage badge (試作 / Beta / Theme の既定). */
/**
 * The status shown now: Beta for every stage (the whole system is in beta).
 * `history`: a table that names the stage (a row of a work's history, the stage rules on the Playground):
 * 試作・Beta・Theme の既定 as they are.
 */
export function LabStageBadge({ stage, history }: { stage: LabStage; history?: boolean }) {
  const shown = history ? stage : 'beta';
  return (
    <span className="doc-badge" data-status={labStages[shown].status} data-lab={shown}>
      {labStages[shown].label}
    </span>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

const entryLink = (e: LabEntry) => (
  <RouterLink key={e.id} to={e.page}>
    {e.title}
  </RouterLink>
);

const spQuery = '(max-width: 767px)';
const subscribeSp = (cb: () => void) => {
  const mq = window.matchMedia(spQuery);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

const listOr = (items: ReactNode[]): ReactNode => (items.length ? join(items) : null);

/** The links of an entry, by kind (null = none). One builder for LabFacts and LabTable. */
function labLinks(e: LabEntry) {
  const from = e.from.map(labEntry).filter((x): x is LabEntry => !!x);
  const passed = labPassedTo(e.id);
  return {
    theme: listOr(
      e.themes.map((t) => (
        <RouterLink key={t} to={`/themes/${t}`}>
          {themeDefinitions[t].label}
        </RouterLink>
      )),
    ),
    motion: listOr(
      e.motions.map((m) => (
        <RouterLink key={m} to={`/styles/motion#${m}-${motionJa[m]}`}>
          {m}
        </RouterLink>
      )),
    ),
    effect: listOr(
      e.effects.map((x) => (
        <RouterLink key={x} to={`/effects/${x}`}>
          {pageLabel(`/effects/${x}`) ?? x}
        </RouterLink>
      )),
    ),
    demo: listOr(
      e.demos.map((d) => (
        <RouterLink key={d} to={d}>
          {pageLabel(d) ?? d}
        </RouterLink>
      )),
    ),
    from: listOr(from.map(entryLink)),
    passed: listOr(passed.map(entryLink)),
    note: e.note ? <RouterLink to={e.note.to}>{e.note.label}</RouterLink> : null,
  };
}

/**
 * 段階 and つながり先 of an Effect or a playground work (data: site/src/playground/lab.ts). Rows with nothing are left out.
 * `stage`: false where the title already shows the stage (PageHeader `lab`).
 * `only`: shown at that width only (a work page: above the stage on pc, below it on SP). Server: pc.
 */
export function LabFacts({ name, stage = true, only }: { name: string; stage?: boolean; only?: 'pc' | 'sp' }) {
  const sp = useSyncExternalStore(subscribeSp, () => window.matchMedia(spQuery).matches, () => false);
  const e = labEntry(name);
  if (!e || (only && only !== (sp ? 'sp' : 'pc'))) return null;
  const l = labLinks(e);
  const rows: [string, ReactNode][] = [
    ['Theme', l.theme],
    ['Motion', l.motion],
    ['Effect', l.effect],
    ['デモ', l.demo],
    ['観察の元', l.from],
    ['観察を渡した先', l.passed],
    ['観察ノート', l.note],
  ];
  return (
    <dl className="doc-lineage doc-lab" aria-label={`${e.title} の段階とつながり先`}>
      {stage && (
        <Row label="段階">
          <LabStageBadge stage={e.stage} />
        </Row>
      )}
      {rows
        .filter(([, v]) => v)
        .map(([label, v]) => (
          <Row key={label} label={label}>
            {v}
          </Row>
        ))}
    </dl>
  );
}

/** Every entry in one table (the Playground). Same links as LabFacts; an empty cell = none (left out on SP). */
export function LabTable() {
  const rows = labEntries.map((e) => {
    const l = labLinks(e);
    const trace = [l.from && <span key="f">元：{l.from}</span>, l.passed && <span key="p">先：{l.passed}</span>].filter(Boolean);
    return [
      <>
        <RouterLink to={e.page}>{e.title}</RouterLink> <span className="doc-lab__ja">{e.nameJa}</span>
      </>,
      <LabStageBadge stage={e.stage} />,
      l.theme,
      l.motion,
      l.demo,
      trace.length ? trace : null,
      l.note,
    ];
  });
  return <DocTable className="doc-lab-table" stack head={['名前', '段階', 'Theme', 'Motion', 'デモ', '観察の元・先', '観察ノート']} rows={rows} />;
}
