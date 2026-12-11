import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentType, type ReactNode } from 'react';
import { Link as RouterLink, useLocation } from 'react-router';
import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Dialog } from '@nf/components/Dialog';
import { TabsList, TabsRoot } from '@nf/components/Tabs';
import { ChevronRightIcon } from '@nf/icons';
import { Shinkai, effectCatalog } from '@nf/effects';
import { NatureTheme } from '@nf/themes';
import { landOnAnchor } from '@nf/motion';
import type { Mode, ThemeName } from '@nf/tokens';
import { EffectStage } from './samples';
import './effectsOverview.css';

/* The Effects overview: the list of effects (rows on sp, cards from tablet; details in a dialog) and the tabs of the engineers' part. */

type Entry = {
  name: string;
  title: string;
  nameJa: string;
  /** One line (the card, the row, the dialog). */
  line: string;
  Component: ComponentType<{ still?: boolean } & Record<string, unknown>>;
  /** Backdrop of the sample. undefined = the page's own Theme and mode (a light haze shows on both). */
  backdrop?: { theme: ThemeName; mode: Mode };
  /** The natural scene it comes from (the observation note of its page). */
  source: string;
  /** Where it suits: season and scene. */
  scene: string;
  bestMode?: Mode;
  /** The Theme that shows it by default. */
  standard?: string;
  /** The standard row when there is none. */
  noStandard?: string;
  /** On phones and tablets (touch). */
  touch: string;
  /** Things to keep in mind (the row is left out when there is none). */
  caution?: string;
  /** Values for the 96px thumbnail (sp rows): fine particles would leave it blank. */
  thumb?: Record<string, unknown>;
  /**
   * A crop of a field drawn in a 2:1 frame (Shinkai): the point (share of the frame) put at the sample's center, the
   * frame's width in sample widths. Its light is small in the whole frame; the crop keeps it readable as a picture.
   */
  focus?: { x: number; y: number; zoom: number };
  /** Touch: the dialog's sample is a still frame too (the effect shows one still frame on phones and tablets). */
  stillOnTouch?: boolean;
  path: string;
};

const HIDDEN_ON_TOUCH = '出ない（作る側の設定で、スマホでも出せる）';
/** Still frames of fine particles: more and larger, drawn at a larger size and scaled down (DenseThumb). */
const DENSE = { density: 1, size: 2, opacity: 1 };

/** Per effect: from the effect pages (observation notes, the overview table of each page) and src/themes. */
const notes: Record<string, Omit<Entry, 'name' | 'title' | 'nameJa' | 'line' | 'Component' | 'backdrop' | 'bestMode' | 'path'> & { line?: string }> = {
  noctiluca: { source: '夜の海で、波や船がかき混ぜた水だけが青白く光る。', scene: '夜の海・水辺', standard: 'Ocean', touch: HIDDEN_ON_TOUCH },
  komorebi: {
    line: '葉の影ごしの光がポインタを追う。',
    source: '木の葉のすき間から落ちる日の光。夜は焼き物の窯の灯りのように小さく揺らぐ。',
    scene: '森・庭・木陰',
    standard: 'Base',
    touch: HIDDEN_ON_TOUCH,
  },
  inazuma: { line: '雲間が光り、ポインタの近くに稲光が走る。', source: '遠い雷雨の夜。雲の中が光り、稲光が走る。', scene: '雷雨の夜', touch: HIDDEN_ON_TOUCH, caution: '点滅する（落雷1回に2回まで）' },
  yuki: { line: 'ポインタの周りで風に流れる雪。', source: '降る雪。手前の粒ほど大きく速い。', scene: '冬', touch: HIDDEN_ON_TOUCH, thumb: DENSE },
  shigure: { source: '晩秋から初冬の、降ったりやんだりする通り雨。', scene: '晩秋から初冬の雨', touch: HIDDEN_ON_TOUCH, thumb: { density: 1, opacity: 0.8, length: 2, intermittent: false } },
  hotaru: { line: '明滅しながら漂い、ポインタに寄る光。', source: '初夏の水辺の蛍。ゆっくり光って消える。', scene: '初夏の夜の水辺', standard: 'Moss', touch: HIDDEN_ON_TOUCH, caution: 'Moss では暗い画面だけに付く' },
  hanafubuki: { line: 'ポインタの風で舞い上がる花びら。', source: '散りぎわの桜。風で花びらがまとめて舞う。', scene: '春・桜の散るころ', touch: HIDDEN_ON_TOUCH, thumb: DENSE },
  kagerou: { line: '地平の上の空気が揺らぎ、線がゆがむ。', source: '晴れた日の地面の上で、空気が揺らぐ。', scene: '夏の晴れた道・遠くの地平', touch: HIDDEN_ON_TOUCH },
  shinkai: {
    source: '遠い水面の光と、そこから降る光の筋。',
    scene: '深い海・水の中',
    noStandard: 'なし（Ocean に合わせて作った）',
    touch: '止まった1枚を出す（作る側の設定で動かせる）',
    // the source (0.515, 0.265 of the frame) a little above the center, the top of the shaft below it
    focus: { x: 0.49, y: 0.3, zoom: 2.8 },
    stillOnTouch: true,
  },
};

/** Backdrop of a sample: the same rule as the Playground's gallery cards. */
const backdropOf = (theme: ThemeName | undefined, bestMode: Mode | undefined): { theme: ThemeName; mode: Mode } =>
  bestMode === 'dark' ? { theme: theme === 'ocean' ? 'ocean' : 'base', mode: 'dark' } : { theme: 'base', mode: 'light' };
/** Light hazes: on the page's own Theme and mode (a white box on a dark page otherwise; no edge on a light one). */
const onPage = new Set(['kagerou']);

const entries: Entry[] = [
  ...effectCatalog.map(({ name, title, nameJa, description, component, theme, bestMode, gallery }) => ({
    name,
    title,
    nameJa,
    line: description,
    Component: component as Entry['Component'],
    backdrop: onPage.has(name) ? undefined : (gallery ?? backdropOf(theme, bestMode)),
    bestMode,
    path: `/effects/${name}`,
    ...notes[name],
  })),
  {
    name: 'shinkai',
    title: 'Shinkai',
    nameJa: '深海',
    line: '深海から見上げる水面の光。',
    Component: Shinkai as Entry['Component'],
    backdrop: { theme: 'ocean', mode: 'dark' },
    bestMode: 'dark',
    path: '/effects/shinkai',
    ...notes.shinkai,
  },
];

const modeLabel = (m: Mode | undefined) => (m === 'dark' ? '暗い画面' : m === 'light' ? '明るい画面' : '明るい画面・暗い画面');

/** A still frame of the effect, on its backdrop. */
function Sample({ entry: e, live = false, thumb = false }: { entry: Entry; live?: boolean; thumb?: boolean }) {
  // reduced motion: the dialog shows a still frame too (with the fine particles made visible)
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const scale = thumb ? 4 : 2;
  const body = live && !reduced ? (
    <div className="doc-effect-dialog-sample" data-edge={e.backdrop ? undefined : ''}>
      <EffectStage>{e.focus || e.stillOnTouch ? <Framed entry={e} /> : <e.Component />}</EffectStage>
    </div>
  ) : (
    <div className="doc-effect-sample" data-edge={e.backdrop ? undefined : ''} aria-hidden="true">
      {e.thumb ? (
        <DenseThumb scale={scale}>
          <e.Component still {...e.thumb} />
        </DenseThumb>
      ) : (
        e.focus ? <Framed entry={e} still /> : <e.Component still />
      )}
    </div>
  );
  return e.backdrop ? (
    <NatureTheme theme={e.backdrop.theme} mode={e.backdrop.mode} scope="element">
      {body}
    </NatureTheme>
  ) : (
    body
  );
}

/**
 * The effect with the props it gets (EffectStage's demo / allowTouch / still are passed on), for an entry with
 * `focus` (in a 2:1 box larger than the sample, moved so the point sits at the center) or `stillOnTouch`.
 */
function Framed({ entry: e, ...props }: { entry: Entry } & Record<string, unknown>) {
  const touch = useSyncExternalStore(subscribeTouch, () => window.matchMedia(touchQuery).matches, () => false);
  const effect = <e.Component {...props} {...(e.stillOnTouch && touch ? { still: true } : {})} />;
  if (!e.focus) return effect;
  const style = { '--doc-effect-focus-x': e.focus.x, '--doc-effect-focus-y': e.focus.y, '--doc-effect-focus-zoom': e.focus.zoom } as CSSProperties;
  return (
    <div className="doc-effect-sample__focus" style={style}>
      {effect}
    </div>
  );
}

const touchQuery = '(pointer: coarse)';
const subscribeTouch = (onChange: () => void) => {
  const mq = window.matchMedia(touchQuery);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

/**
 * A field drawn at four times the thumbnail's size (four times the particles: their count follows the area), then
 * scaled down. The scale is set after the effect has measured its box (a transform does not resize it).
 */
function DenseThumb({ scale, children }: { scale: number; children: ReactNode }) {
  const [scaled, setScaled] = useState(false);
  useEffect(() => {
    let id = requestAnimationFrame(() => (id = requestAnimationFrame(() => setScaled(true))));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="doc-effect-sample__dense" data-scaled={scaled || undefined} style={{ '--doc-effect-dense': scale } as CSSProperties}>
      {children}
    </div>
  );
}

const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (onChange: () => void) => {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

const spQuery = '(max-width: 767px)';
const subscribeSp = (onChange: () => void) => {
  const mq = window.matchMedia(spQuery);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

/**
 * The list of a group (standard = the effects a Theme shows by default). sp: rows (thumbnail, name, one line);
 * tablet and up: cards. The whole row / card opens the dialog.
 */
export function EffectList({ standard = false, label }: { standard?: boolean; label: string }) {
  const sp = useSyncExternalStore(subscribeSp, () => window.matchMedia(spQuery).matches, () => false);
  const list = entries.filter((e) => !!e.standard === standard);
  if (sp)
    return (
      <ul className="doc-effect-rows" aria-label={label}>
        {list.map((e) => (
          <li key={e.name}>
            <EffectRow entry={e} />
          </li>
        ))}
      </ul>
    );
  return (
    <ul className="doc-effect-cards" aria-label={label}>
      {list.map((e) => (
        <li key={e.name}>
          <Card
            title={e.nameJa}
            headingLevel={4}
            meta={e.standard && <Badge tone="accent">{e.standard}</Badge>}
            media={<Sample entry={e} />}
            linkRender={<CardTrigger entry={e} />}
          >
            <p className="doc-effect-en">{e.title}</p>
            <p>{e.line}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

/**
 * A row (sp). The button holds the names (its name = what it shows); its ::after covers the row, so the whole row
 * opens the dialog. The one line describes it.
 */
function EffectRow({ entry: e }: { entry: Entry }) {
  const id = useId();
  return (
    <div className="doc-effect-row">
      <span className="doc-effect-row__thumb">
        <Sample entry={e} thumb />
      </span>
      <span className="doc-effect-row__text">
        <span className="doc-effect-row__head">
          <EffectDialog
            entry={e}
            trigger={
              <button type="button" className="doc-effect-row__name" aria-describedby={id}>
                {e.nameJa}
                <span className="doc-effect-en">{e.title}</span>
              </button>
            }
          />
          {e.standard && <Badge tone="accent">{e.standard}</Badge>}
        </span>
        <span id={id} className="doc-effect-row__line">
          {e.line}
        </span>
      </span>
      <ChevronRightIcon className="doc-effect-row__chevron" aria-hidden="true" />
    </div>
  );
}

/** The card's heading as the dialog's trigger (Card gives it the link class and the title). */
function CardTrigger({ entry, className, children }: { entry: Entry; className?: string; children?: ReactNode }) {
  return (
    <EffectDialog
      entry={entry}
      trigger={
        <button type="button" className={`${className ?? ''} doc-effect-trigger`}>
          {children}
        </button>
      }
    />
  );
}

function EffectDialog({ entry: e, trigger }: { entry: Entry; trigger: React.ReactElement }) {
  return (
    <Dialog
      trigger={trigger}
      title={e.nameJa}
      description={
        <>
          <span className="doc-effect-en doc-effect-en--block">{e.title}</span>
          {e.line}
        </>
      }
      footer={
        <Button nativeButton={false} render={<RouterLink to={e.path} />}>
          ページを開く
        </Button>
      }
    >
      <Sample entry={e} live />
      <dl className="doc-effect-facts">
        {e.caution && (
          <>
            <dt>気をつけること</dt>
            <dd>{e.caution}</dd>
          </>
        )}
        <dt>スマホ・タブレット</dt>
        <dd>{e.touch}</dd>
        <dt>合う場面</dt>
        <dd>{e.scene}</dd>
        <dt>画面の明るさ</dt>
        <dd>{modeLabel(e.bestMode)}</dd>
        <dt>標準の Theme</dt>
        <dd>{e.standard ?? e.noStandard ?? 'なし'}</dd>
        <dt>もとにした現象</dt>
        <dd>{e.source}</dd>
      </dl>
    </Dialog>
  );
}

/** A heading of a tab panel that repeats the tab's name: kept for #links and screen readers, not shown. */
export function PanelHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="nf-visually-hidden">
      {children}
    </h3>
  );
}

/** A heading inside a tab panel (under its hidden h3); the id is a link target (#id opens the tab). */
export function SubHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h4 id={id} className="doc-effect-h4">
      {children}
    </h4>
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
 * Tabs whose panels hold ids that pages link to (#id). The panels stay in the DOM (TabsPanel keepMounted); a #hash
 * naming an id of a hidden panel opens that tab and moves to the id (to the tabs, when the id is a hidden heading).
 */
export function HashTabs({ items, label, children }: { items: HashTab[]; label: string; children: ReactNode }) {
  const { hash } = useLocation();
  const [value, setValue] = useState(items[0]?.value);
  const [jump, setJump] = useState(0);
  const pending = useRef<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const open = (id: string) => {
    const tab = items.find((t) => t.ids?.includes(id));
    if (!tab) return;
    pending.current = id;
    setValue(tab.value);
    setJump((n) => n + 1);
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
  // the panel is shown: move to the id (it could not scroll while its panel was hidden)
  useEffect(() => {
    const id = pending.current;
    if (!id) return;
    pending.current = null;
    const el = document.getElementById(id);
    const target = el?.classList.contains('nf-visually-hidden') ? root.current : el;
    const move = () => target?.scrollIntoView({ behavior: 'instant' });
    move();
    landOnAnchor(target ?? null);
    // once more after the rest of the page has laid out (the heading's own jump runs at 100ms)
    const timer = setTimeout(move, 150);
    return () => clearTimeout(timer);
  }, [jump]);
  return (
    <div ref={root} style={{ scrollMarginTop: 'calc(var(--site-header-h) + var(--nf-space-xs))' }}>
      <TabsRoot value={value} onValueChange={setValue}>
        <TabsList aria-label={label} items={items.map(({ value, label }) => ({ value, label }))} />
        {children}
      </TabsRoot>
    </div>
  );
}
