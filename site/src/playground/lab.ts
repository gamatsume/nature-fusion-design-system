/**
 * 観察の実験室：every Effect and playground work, with its stage (試作 → Beta → Theme の既定) and what it is used by.
 * The one source of the stage and the links: the Playground, the Effect pages and the work pages all read it (LabFacts).
 * Effects: the Theme comes from themeDefinitions (theme.effect), the Motion from the params' defaults.
 */
import { effectCatalog } from '@nf/effects';
import { themeDefinitions } from '@nf/themes';
import type { MotionName, ThemeName } from '@nf/tokens';

export type LabStage = 'trial' | 'beta' | 'default';

/** Label and badge status of each stage, in order. */
export const labStages: Record<LabStage, { label: string; status: 'draft' | 'beta' | 'stable' }> = {
  trial: { label: '試作', status: 'draft' },
  beta: { label: 'Beta', status: 'beta' },
  default: { label: 'Theme の既定', status: 'stable' },
};

export interface LabStep {
  stage: LabStage;
  date: string;
  /** What reached the stage. */
  what: string;
}

export interface LabEntry {
  id: string;
  kind: 'effect' | 'work';
  title: string;
  nameJa: string;
  /** The entry's own page. */
  page: string;
  stage: LabStage;
  themes: ThemeName[];
  motions: MotionName[];
  /** Effects it is used by (works) or with. */
  effects: string[];
  demos: string[];
  /** Observation note (観察 → 言葉 → 値): path#anchor and its name. */
  note?: { to: string; label: string };
  /** Works whose observation (words and values only) this entry took. */
  from: string[];
  /** Promotions, oldest first. */
  history: LabStep[];
}

/** Demos per Effect (a demo with the Theme's default Effect counts for that Effect). */
const effectDemos: Record<string, string[]> = {
  komorebi: ['/demos/kikyo', '/demos/hidamari'],
  noctiluca: ['/demos/whale-song'],
  hotaru: ['/demos/kokeniwa'],
};

const themeNames = Object.keys(themeDefinitions) as ThemeName[];

const effectEntries: LabEntry[] = effectCatalog.map((def) => {
  const themes = themeNames.filter((t) => themeDefinitions[t].effect === def.name);
  const motions = [
    ...new Set(
      Object.values(def.params as Record<string, { type: string; default: unknown }>)
        .filter((p) => p.type === 'motion')
        .map((p) => p.default as MotionName),
    ),
  ];
  return {
    id: def.name,
    kind: 'effect',
    title: def.title,
    nameJa: def.nameJa,
    page: `/effects/${def.name}`,
    stage: themes.length ? 'default' : 'beta',
    themes,
    motions,
    effects: [],
    demos: effectDemos[def.name] ?? [],
    note: { to: `/effects/${def.name}#由来`, label: `${def.title} の由来` },
    from: [],
    history: [],
  };
});

const workEntries: LabEntry[] = [
  {
    id: 'bubble-net',
    kind: 'work',
    title: 'Bubble Net',
    nameJa: 'バブルネット',
    page: '/playground/bubble-net',
    stage: 'trial',
    themes: [],
    motions: [],
    effects: [],
    demos: [],
    note: { to: '/styles/motion#settle-着地', label: 'settle 着地（泡の言葉）' },
    from: [],
    history: [{ stage: 'trial', date: '2026-12-01', what: 'Playground の作品' }],
  },
  {
    id: 'terminal',
    kind: 'work',
    title: 'Terminal',
    nameJa: '終端速度',
    page: '/playground/terminal',
    stage: 'default',
    themes: ['ocean'],
    motions: ['settle'],
    effects: [],
    demos: ['/demos/whale-song'],
    note: { to: '/styles/motion#settle-着地', label: 'settle 着地' },
    from: ['bubble-net'],
    history: [
      { stage: 'trial', date: '2026-12-01', what: '3つの緩急の見比べ' },
      { stage: 'beta', date: '2026-12-01', what: 'Primitive の in-terminal' },
      { stage: 'default', date: '2026-12-01', what: 'Ocean の settle の easing' },
    ],
  },
  {
    id: 'friction',
    kind: 'work',
    title: 'Friction',
    nameJa: '摩擦',
    page: '/playground/friction',
    stage: 'default',
    themes: ['moss'],
    motions: ['current'],
    effects: [],
    demos: ['/demos/kokeniwa'],
    note: { to: '/styles/motion#current-潮流', label: 'current 潮流' },
    from: [],
    history: [
      { stage: 'trial', date: '2026-12-02', what: '3つの媒質の current の見比べ' },
      { stage: 'beta', date: '2026-12-02', what: 'Primitive の out-friction' },
      { stage: 'default', date: '2026-12-02', what: 'Moss の current の easing' },
    ],
  },
];

export const labEntries: readonly LabEntry[] = [...effectEntries, ...workEntries];

export const labEntry = (id: string): LabEntry | undefined => labEntries.find((e) => e.id === id);

/** Entries that took this entry's observation (the reverse of `from`). */
export const labPassedTo = (id: string): LabEntry[] => labEntries.filter((e) => e.from.includes(id));
