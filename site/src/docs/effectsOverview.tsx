import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { Link as RouterLink, useLocation } from 'react-router';
import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Dialog, DialogClose } from '@nf/components/Dialog';
import { TabsList, TabsRoot } from '@nf/components/Tabs';
import { DeepWater, effectCatalog } from '@nf/effects';
import { NatureTheme } from '@nf/themes';
import { landOnAnchor } from '@nf/motion';
import type { Mode, ThemeName } from '@nf/tokens';
import { EffectStage } from './samples';

/* The Effects overview: the list of effects (cards with a still frame and a dialog) and the tabs of the engineers' part. */

type Entry = {
  name: string;
  title: string;
  nameJa: string;
  description: string;
  Component: ComponentType<{ still?: boolean }>;
  /** Backdrop of the sample. */
  theme: ThemeName;
  mode: Mode;
  /** The natural scene it comes from (the observation note of its page). */
  source: string;
  /** Where it suits: season and scene. */
  scene: string;
  /** Mode it is made for; undefined = both. */
  bestMode?: Mode;
  /** Theme that shows it by default; note = anything to add. */
  standard?: string;
  standardNote?: string;
  path: string;
};

/** Per effect: source and scene, from the observation notes of the effect pages; the default Theme, from src/themes. */
const notes: Record<string, Pick<Entry, 'source' | 'scene' | 'standard' | 'standardNote'>> = {
  noctiluca: { source: '夜の海で、波や船がかき混ぜた水だけが青白く光る。', scene: '夜の海・水辺', standard: 'Ocean' },
  komorebi: { source: '木の葉のすき間から落ちる日の光。夜は窯の灯り。', scene: '森・庭・木陰', standard: 'Base' },
  inazuma: { source: '遠い雷雨の夜。雲の中が光り、稲光が走る。', scene: '雷雨の夜' },
  yuki: { source: '降る雪。手前の粒ほど大きく速い。', scene: '冬' },
  shigure: { source: '晩秋から初冬の、降ったりやんだりする通り雨。', scene: '晩秋から初冬の雨' },
  hotaru: { source: '初夏の水辺の蛍。ゆっくり光って消える。', scene: '初夏の夜の水辺', standard: 'Moss', standardNote: '暗い画面だけ' },
  hanafubuki: { source: '散りぎわの桜。風で花びらがまとめて舞う。', scene: '春・桜の散るころ' },
  kagerou: { source: '晴れた日の地面の上で、空気が揺らぐ。', scene: '夏の晴れた道・遠くの地平' },
  deepWater: { source: '深い水の中から見上げる、遠い水面の光。', scene: '深い海・水の中', standardNote: 'Ocean 向け' },
};

/** Backdrop of a sample: the same rule as the Playground's gallery cards. */
const backdrop = (theme: ThemeName | undefined, bestMode: Mode | undefined): { theme: ThemeName; mode: Mode } =>
  bestMode === 'dark' ? { theme: theme === 'ocean' ? 'ocean' : 'base', mode: 'dark' } : { theme: 'base', mode: 'light' };

const entries: Entry[] = [
  ...effectCatalog.map((d) => ({
    name: d.name,
    title: d.title,
    nameJa: d.nameJa,
    description: d.description,
    Component: d.component as ComponentType<{ still?: boolean }>,
    ...(d.gallery ?? backdrop(d.theme, d.bestMode)),
    bestMode: d.bestMode,
    path: `/effects/${d.name}`,
    ...notes[d.name],
  })),
  {
    name: 'deepWater',
    title: 'DeepWater',
    nameJa: '深い水',
    description: '深い水の中から、遠い水面の光を見上げる。',
    Component: DeepWater,
    theme: 'ocean',
    mode: 'dark',
    bestMode: 'dark',
    path: '/effects/deep-water',
    ...notes.deepWater,
  },
];

const modeLabel = (m: Mode | undefined) => (m === 'dark' ? '暗い画面' : m === 'light' ? '明るい画面' : '明るい画面・暗い画面');

const grid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
  gap: 'var(--nf-space-s)',
  margin: 0,
  padding: 0,
  listStyle: 'none',
};
/* the still frame fills the Card's media (16:9) */
const still: CSSProperties = {
  position: 'relative',
  aspectRatio: '16 / 9',
  overflow: 'hidden',
  isolation: 'isolate',
  background: 'var(--nf-color-surface-container-low-fill)',
  color: 'var(--nf-color-surface-on-fill)',
};
const actions: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--nf-space-component-s)', marginTop: 'var(--nf-space-component-s)' };
const facts: CSSProperties = { display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: 'var(--nf-space-component-xs) var(--nf-space-component-l)', margin: 'var(--nf-space-component-l) 0 0' };
const factTerm: CSSProperties = { color: 'var(--nf-color-on-surface-variant)' };
const factValue: CSSProperties = { margin: 0 };

/** Theme that shows it by default, as one phrase. */
const standardText = (e: Entry) => (e.standard ? `${e.standard}${e.standardNote ? `（${e.standardNote}）` : ''}` : `なし${e.standardNote ? `（${e.standardNote}）` : ''}`);

/**
 * The list: a card per effect (still frame, Japanese name, one line, the Theme that shows it); the details in a dialog.
 * standard = the effects a Theme shows by default; otherwise the rest. Card titles are h4 (under the h3 of the group).
 */
export function EffectList({ standard = false, label }: { standard?: boolean; label: string }) {
  return (
    <ul style={grid} aria-label={label}>
      {entries.filter((e) => !!e.standard === standard).map((e) => (
        <li key={e.name} style={{ display: 'grid' }}>
          <Card
            title={e.nameJa}
            meta={e.title}
            headingLevel={4}
            media={
              <NatureTheme theme={e.theme} mode={e.mode} scope="element">
                <div style={still} aria-hidden="true">
                  <e.Component still />
                </div>
              </NatureTheme>
            }
          >
            <p>{e.description}</p>
            <div style={actions}>
              <EffectDialog entry={e} />
              {e.standard && <Badge tone="accent">{e.standard} の標準</Badge>}
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function EffectDialog({ entry: e }: { entry: Entry }) {
  return (
    <Dialog
      trigger={
        <Button size="s" variant="secondary" aria-label={`${e.nameJa}を詳しく`}>
          詳しく
        </Button>
      }
      title={`${e.nameJa}（${e.title}）`}
      description={e.description}
      footer={
        <>
          <DialogClose render={<Button variant="secondary" />}>閉じる</DialogClose>
          <Button nativeButton={false} render={<RouterLink to={e.path} />}>
            ページを開く
          </Button>
        </>
      }
    >
      <NatureTheme theme={e.theme} mode={e.mode} scope="element">
        <EffectStage>
          <e.Component />
        </EffectStage>
      </NatureTheme>
      <dl style={facts}>
        <dt style={factTerm}>もとにした現象</dt>
        <dd style={factValue}>{e.source}</dd>
        <dt style={factTerm}>合う場面</dt>
        <dd style={factValue}>{e.scene}</dd>
        <dt style={factTerm}>画面の明るさ</dt>
        <dd style={factValue}>{modeLabel(e.bestMode)}</dd>
        <dt style={factTerm}>標準の Theme</dt>
        <dd style={factValue}>{standardText(e)}</dd>
      </dl>
    </Dialog>
  );
}

export interface HashTab {
  value: string;
  label: string;
  /** ids inside the panel: a #hash naming one of them opens this tab. */
  ids?: string[];
}

const hashId = (hash: string) => {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
};

/**
 * Tabs whose panels hold headings that pages link to (#id). The panels are kept in the DOM (TabsPanel keepMounted),
 * and a #hash naming an id of a hidden panel opens that tab and moves to the id.
 */
export function HashTabs({ items, label, children }: { items: HashTab[]; label: string; children: ReactNode }) {
  const { hash } = useLocation();
  const [value, setValue] = useState(items[0]?.value);
  const pending = useRef<string | null>(null);
  const open = (id: string) => {
    const tab = items.find((t) => t.ids?.includes(id));
    if (!tab) return;
    pending.current = id;
    setValue(tab.value);
  };
  // the URL's hash (on load, and links through the router)
  useLayoutEffect(() => {
    if (hash) open(hashId(hash));
  }, [hash]);
  // plain #links (the page's table of contents)
  useEffect(() => {
    const onHash = () => open(hashId(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  // the panel is shown: move to the id (the heading could not scroll while its panel was hidden)
  useEffect(() => {
    const id = pending.current;
    if (!id) return;
    pending.current = null;
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'instant' });
    landOnAnchor(el);
  }, [value]);
  return (
    <TabsRoot value={value} onValueChange={setValue}>
      <TabsList aria-label={label} items={items.map(({ value, label }) => ({ value, label }))} />
      {children}
    </TabsRoot>
  );
}
