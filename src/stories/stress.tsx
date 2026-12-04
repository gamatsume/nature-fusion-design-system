/**
 * Stress stories: worst-case content, counts, box widths, states and text zoom on one screen.
 * Storybook only (imported by *.stories.tsx). Not part of the package: tsconfig.build.json excludes src/stories,
 * and the lib entries (src/index.ts, src/effects/index.ts, src/server.ts) do not import it.
 *
 * Scenes carry data-stress-scene / data-stress-box: a scan can compare each box with what is drawn inside it.
 */
import { useLayoutEffect, type CSSProperties, type ReactNode } from 'react';
import type { ArgTypes, Decorator } from '@storybook/react-vite';

/* ---------- content ---------- */

/** Worst-case strings. */
export const stressText = {
  short: '苔',
  /** Long Japanese with few punctuation marks. */
  ja: '苔の庭の手入れは朝の水やりから始めて北側の半日陰の区画へ移り杉苔と砂苔の境目を確かめながら落ち葉を拾い石の周りの湿り気を見て最後に今日の記録を書いて道具を片付ける',
  /** One long word without a break opportunity in the middle of katakana. */
  jaWord: 'コケテラリウムメンテナンスプログラムアドバンストエディションサブスクリプションプラン',
  /** URL without spaces. */
  url: 'https://example.com/moss-garden/records/2026/11/30/suginoke-and-sunagoke-watering-log?ref=dashboard&utm_source=newsletter',
  /** ID without spaces. */
  id: 'NF-REC-20261130-7F3A9C2B1E4D6F8A0B5C7D9E1F2A4B6C8D0E',
  /** Large number. */
  number: '1,234,567,890',
} as const;

export type StressContent = 'short' | 'ja' | 'jaWord' | 'url' | 'id';
export const stressContents: { key: StressContent; label: string }[] = [
  { key: 'short', label: '短い' },
  { key: 'ja', label: '長い日本語' },
  { key: 'jaWord', label: '改行なしの長い語' },
  { key: 'url', label: 'URL' },
  { key: 'id', label: 'ID' },
];

/** Counts to try: none, one, many. */
export const stressCounts = [0, 1, 100] as const;

/** n items made by make(i). */
export const repeat = <T,>(n: number, make: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(i));

/* ---------- widths ---------- */

/** Box widths (px). fluid = the width of the page. */
export const stressWidths = { narrow: 200, box: 320, wide: 1440 } as const;
export type StressWidth = keyof typeof stressWidths | 'fluid';
/** __width arg: which boxes a scene is drawn in. all = narrow + box + fluid. */
export type StressWidthArg = 'all' | StressWidth;

const widthLabel: Record<StressWidth, string> = { narrow: '狭い列 200', box: '箱 320', wide: '広い 1440', fluid: 'ページ幅' };

const widthsOf = (arg: StressWidthArg | undefined): StressWidth[] => (!arg || arg === 'all' ? ['narrow', 'box', 'fluid'] : [arg]);

/* ---------- args ---------- */

export type StressState = 'default' | 'loading' | 'error' | 'disabled' | 'empty';
export const stressStateLabel: Record<StressState, string> = { default: '通常', loading: '読み込み', error: 'エラー', disabled: '無効', empty: '空' };

export interface StressArgs {
  /** State shown in every scene (only the states the component has). */
  __state?: StressState;
  /** Boxes: all = 200 + 320 + page width. */
  __width?: StressWidthArg;
  /** Root font size: 200 = text zoom 200% (rem-based tokens grow). */
  __zoom?: '100' | '200';
  [key: string]: unknown;
}

/** argTypes for the shared args. states = the states this component has. */
export function stressArgTypes(states: StressState[] = ['default']): Partial<ArgTypes<StressArgs>> {
  return {
    __state: { name: '状態', control: 'inline-radio', options: states },
    __width: { name: '箱の幅', control: 'inline-radio', options: ['all', 'narrow', 'box', 'wide', 'fluid'] },
    __zoom: { name: '文字の拡大', control: 'inline-radio', options: ['100', '200'] },
  };
}

/* ---------- text zoom ---------- */

/** Sets <html> font-size while mounted (200% ≈ browser text zoom 200%). */
function TextZoom({ zoom, children }: { zoom: string; children: ReactNode }) {
  useLayoutEffect(() => {
    const el = document.documentElement;
    const prev = el.style.fontSize;
    el.style.fontSize = zoom === '100' ? '' : `${zoom}%`;
    return () => {
      el.style.fontSize = prev;
    };
  }, [zoom]);
  return <>{children}</>;
}

/** Decorator: __zoom → root font size. */
export const withTextZoom: Decorator = (Story, { args }) => (
  <TextZoom zoom={(args as StressArgs).__zoom ?? '100'}>
    <Story />
  </TextZoom>
);

/** Decorator: a fixed box width for the whole story (for stories outside StressMatrix). */
export const withWidth =
  (width: StressWidth): Decorator =>
  (Story) => (
    <div style={{ width: width === 'fluid' ? '100%' : stressWidths[width] }}>
      <Story />
    </div>
  );

/* ---------- layout ---------- */

const caption: CSSProperties = {
  margin: '0 0 var(--nf-space-component-xs)',
  font: 'var(--nf-typescale-label-sm-weight) var(--nf-typescale-label-sm-size) / var(--nf-typescale-label-sm-line-height) var(--nf-font-family-base)',
  color: 'var(--nf-color-on-surface-variant)',
};

/** One component in one box. The dashed line is the box edge. */
export function Scene({ label, width, children }: { label: string; width: StressWidth; children: ReactNode }) {
  const w = width === 'fluid' ? '100%' : stressWidths[width];
  return (
    <section data-stress-scene={label} data-stress-width={width} style={{ width: w, flex: width === 'fluid' ? '1 1 100%' : 'none', minWidth: 0 }}>
      <p style={caption}>
        {label} · {widthLabel[width]}
      </p>
      <div data-stress-box="" style={{ outline: '1px dashed var(--nf-color-outline-variant)', outlineOffset: 2 }}>
        {children}
      </div>
    </section>
  );
}

export interface StressCase {
  label: string;
  /** The component for this case; width = the box it is drawn in. */
  render: (width: StressWidth) => ReactNode;
  /** Boxes for this case (default: the __width arg). */
  widths?: StressWidth[];
}

/** The case's own widths that the __width arg keeps (all of them when none is kept). */
const pick = (own: StressWidth[] | undefined, chosen: StressWidth[]) => {
  if (!own) return chosen;
  const kept = own.filter((w) => chosen.includes(w));
  return kept.length ? kept : own;
};

/** Cases × widths on one screen. */
export function StressMatrix({ cases, width, state }: { cases: StressCase[]; width?: StressWidthArg; state?: StressState }) {
  const widths = widthsOf(width);
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-space-l)' }} data-stress-state={state ?? 'default'}>
      {state && state !== 'default' && <p style={{ ...caption, margin: 0 }}>状態：{stressStateLabel[state]}</p>}
      {cases.map((c) => (
        <div key={c.label} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--nf-space-m)', alignItems: 'start' }}>
          {pick(c.widths, widths).map((w) => (
            <Scene key={w} label={c.label} width={w}>
              {c.render(w)}
            </Scene>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Cases for each content string: make(text, key, width). */
export const contentCases = (
  make: (text: string, key: StressContent, width: StressWidth) => ReactNode,
  keys: StressContent[] = stressContents.map((c) => c.key),
): StressCase[] => stressContents.filter((c) => keys.includes(c.key)).map((c) => ({ label: c.label, render: (w) => make(stressText[c.key], c.key, w) }));

/** Cases for each count: make(n, width). 100 and more: the 320 box only. */
export const countCases = (make: (n: number, width: StressWidth) => ReactNode, counts: readonly number[] = stressCounts): StressCase[] =>
  counts.map((n) => ({ label: `${n}件`, render: (w) => make(n, w), widths: n >= 100 ? ['box'] : undefined }));

/** Short text for a button or link next to long text: the short case keeps its usual word. */
export const orShort = (text: string, usual: string) => (text === stressText.short ? usual : text);

/**
 * A Stress story. cases(args) → the scenes; render replaces the matrix (overlays: one open instance).
 * states = the __state options this component has.
 */
export function stressStory(options: {
  states?: StressState[];
  cases?: (args: StressArgs) => StressCase[];
  render?: (args: StressArgs) => ReactNode;
  args?: Partial<StressArgs>;
  argTypes?: Partial<ArgTypes<StressArgs>>;
  parameters?: Record<string, unknown>;
  globals?: Record<string, unknown>;
}) {
  const { states = ['default'], cases, render, args, argTypes, parameters, globals } = options;
  return {
    name: 'Stress',
    args: { __state: 'default', __width: 'all', __zoom: '100', ...args } as StressArgs,
    argTypes: { ...stressArgTypes(states), ...argTypes },
    decorators: [withTextZoom],
    parameters: { layout: 'padded', ...parameters },
    ...(globals ? { globals } : {}),
    render: (a: StressArgs) => (render ? render(a) : <StressMatrix cases={cases?.(a) ?? []} width={a.__width} state={a.__state} />),
  };
}
