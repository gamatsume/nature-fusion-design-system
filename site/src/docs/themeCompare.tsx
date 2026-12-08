import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';
import { themeModes, themeTokens, tokens, type Mode, type ThemeName } from '@nf/tokens';
import { NatureTheme, themeDefinitions, useNatureTheme } from '@nf/themes';
import { ThemeEffect, getEffectDefinition } from '@nf/effects';
import { Badge } from '@nf/components/Badge';
import { Button } from '@nf/components/Button';
import { Card } from '@nf/components/Card';
import { Media } from '@nf/components/Media';
import { TabsList } from '@nf/components/Tabs';
import { ToggleButton, ToggleButtonGroup } from '@nf/components/ToggleButton';
import { DemoImage } from '../demos/DemoImage';
import motionSrc from '../../../tokens/semantic/motion.json';
import './themeCompare.css';

/*
 * Themes overview「並べて見る」: the same content in every theme, side by side or one at a time.
 * Every value comes from the tokens (tokens / themeTokens, easing names from tokens/*.json) and defineTheme.
 * The image is a DemoImage placeholder (swap it for the photo; same ratio, same caption).
 */

const order = ['base', 'ocean', 'moss', 'stone'] as const satisfies readonly ThemeName[];

type Tree = { [k: string]: unknown };
const at = (o: unknown, path: string[]) => path.reduce<unknown>((x, k) => (x as Tree | undefined)?.[k], o);
/** A theme's resolved value (its override, else the semantic token). */
const value = (t: ThemeName, path: string[]) => at(themeTokens[t], path) ?? at(tokens, path);

/** Raw reference of a value in tokens/*.json, e.g. "{easing.out-gentle}" → "out-gentle". */
const themeSrc = Object.fromEntries(
  Object.entries(import.meta.glob<Record<string, unknown>>('../../../tokens/themes/*.json', { eager: true, import: 'default' })).map(([p, json]) => [
    p.replace(/^.*\/|\.json$/g, ''),
    json,
  ]),
) as Record<ThemeName, Record<string, unknown>>;
const refName = (t: ThemeName, path: string[]) => {
  const raw = (at(themeSrc[t], [...path, '$value']) ?? at(motionSrc, [...path, '$value'])) as string | undefined;
  return raw && /^\{/.test(raw) ? raw.replace(/[{}]/g, '').split('.').slice(1).join('-') : String(raw);
};

/** One value as text: { sp … pc } → pc; { light, dark } → by mode when they differ ("light 0.35 / dark 1"). */
const text = (t: ThemeName, v: unknown): string => {
  if (v && typeof v === 'object' && 'pc' in v) return text(t, (v as Record<string, unknown>).pc);
  if (v && typeof v === 'object' && ('light' in v || 'dark' in v)) {
    const byMode = (themeModes[t] as readonly Mode[]).map((m) => [m, text(t, (v as Record<Mode, unknown>)[m])] as const);
    return new Set(byMode.map(([, x]) => x)).size === 1 ? byMode[0][1] : byMode.map(([m, x]) => `${m} ${x}`).join(' / ');
  }
  const s = String(v);
  return s === '9999px' ? '全丸' : s;
};
const tok = (...path: string[]) => (t: ThemeName) => text(t, value(t, path));

interface Fact {
  label: string;
  get: (t: ThemeName) => string;
}
interface Row {
  id: string;
  label: string;
  /** Token / defineTheme names shared by every theme. */
  names: string[];
  facts: Fact[];
  sample: (t: ThemeName) => ReactNode;
}

const weights = Object.keys(tokens['font-weight']) as (keyof (typeof tokens)['font-weight'])[];
const layers = Object.keys(tokens.layer) as (keyof typeof tokens.layer)[];
const buttonSize = (t: ThemeName) => String(themeDefinitions[t].components.Button ?? 'm');

const rows: Row[] = [
  {
    id: 'scene',
    label: '情景と Effect',
    names: ['effect', 'light.angle', 'light.intensity'],
    facts: [
      {
        label: 'Effect',
        get: (t) => {
          const def = themeDefinitions[t];
          if (!def.effect) return 'なし';
          const title = getEffectDefinition(def.effect)?.title ?? def.effect;
          return def.effectModes.length === themeModes[t].length ? title : `${title}（${def.effectModes.join(' / ')} のみ）`;
        },
      },
      { label: '光の向き', get: tok('light', 'angle') },
      { label: '光の強さ', get: tok('light', 'intensity') },
    ],
    sample: (t) => <SceneSample bare={!themeDefinitions[t].effect} />,
  },
  {
    id: 'type',
    label: '見出しと本文',
    names: ['typescale.headline', 'typescale.body-md', 'letter-spacing.heading'],
    facts: [
      { label: '見出し', get: (t) => `${tok('typescale', 'headline', 'size')(t)}・${tok('typescale', 'headline', 'weight')(t)}` },
      { label: '見出しの字間', get: tok('letter-spacing', 'heading') },
      { label: '本文', get: (t) => `${tok('typescale', 'body-md', 'size')(t)}・行送り ${tok('typescale', 'body-md', 'line-height')(t)}` },
    ],
    sample: () => (
      <div className="theme-compare__type">
        <p className="theme-compare__headline">雨上がり</p>
        <p className="theme-compare__body">葉の先に残った水が、朝の光をひとつずつ返す。</p>
      </div>
    ),
  },
  {
    id: 'button',
    label: 'ボタン',
    names: ['shape.button', 'size.control-*', 'components.Button'],
    facts: [
      { label: '角丸', get: tok('shape', 'button') },
      { label: '大きさ', get: (t) => `${buttonSize(t)}・高さ ${tok('size', `control-${buttonSize(t)}`)(t)}` },
    ],
    sample: () => (
      <div className="theme-compare__actions">
        <Button type="button">庭へ行く</Button>
        <Button type="button" variant="secondary">
          地図
        </Button>
      </div>
    ),
  },
  {
    id: 'card',
    label: 'カード（触れると浮く）',
    names: ['shape.card', 'motion.surface'],
    facts: [
      { label: '角丸', get: tok('shape', 'card') },
      { label: '浮く動き', get: (t) => `${tok('motion', 'surface', 'duration')(t)}・${refName(t, ['motion', 'surface', 'easing'])}・${tok('motion', 'surface', 'distance')(t)}` },
    ],
    sample: (t) => (
      <Card
        headingLevel={4}
        title="苔と石の小道"
        linkRender={<RouterLink to={`/themes/${t}`} aria-label={`苔と石の小道（${themeDefinitions[t].label}）`} />}
        media={<DemoImage scene="mossBed" seed={2} fill caption="仮の図：苔と石の小道" />}
      >
        <p>石の間を、低い緑が埋める。</p>
      </Card>
    ),
  },
  {
    id: 'frame',
    label: '骨格',
    names: ['font-family.base', 'font-weight.*', 'layer.*'],
    facts: [
      { label: '書体', get: (t) => (value(t, ['font-family', 'base']) as readonly string[]).join('・') },
      { label: '太さの段', get: (t) => weights.map((w) => tok('font-weight', w)(t)).join('・') },
      { label: '重なりの順', get: (t) => layers.map((l) => `${l} ${tok('layer', l)(t)}`).join('・') },
    ],
    sample: () => (
      <p className="theme-compare__weights">
        {weights.map((w) => (
          <span key={w} style={{ fontWeight: `var(--nf-font-weight-${w})` }}>
            庭 Aa
          </span>
        ))}
      </p>
    ),
  },
];

/** The facts of a row: which differ between the themes. */
const differs = (f: Fact) => new Set(order.map((t) => f.get(t))).size > 1;

/** Image + the theme's Effect. The Effect is paused while the frame is out of view. bare: a theme without an Effect (Stone) = the ground only. */
function SceneSample({ bare = false }: { bare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="theme-compare__scene" data-in-view={inView || undefined} data-bare={bare || undefined}>
      {bare ? (
        // no Effect: one small stone on the ground (as the Theme's scene), and a caption that says so
        <Media className="demo-image" fill decorative captionPlacement="overlay" caption="Effect なし：石が一つ">
          <div className="theme-compare__stone-scene" aria-hidden="true">
            <span className="theme-compare__stone-shade" />
            <span className="theme-compare__stone" />
          </div>
        </Media>
      ) : (
        <DemoImage scene="mossBed" seed={1} fill caption="仮の図：雨上がりの庭" />
      )}
      <div className="theme-compare__effect">
        <ThemeEffect />
      </div>
    </div>
  );
}

type Layout = 'side' | 'single';
type ModeChoice = Mode | 'system';

/** Width (rem) at or below which the themes are shown one at a time (matches the container query in themeCompare.css). */
const NARROW_REM = 40;

/** The same content in Base / Ocean / Moss. Side by side (one at a time below 40rem), or one at a time with tabs. */
export function ThemeCompare() {
  const page = useNatureTheme().theme.name;
  const [layout, setLayout] = useState<Layout>('side');
  const [current, setCurrent] = useState<ThemeName>(page);
  const [mode, setMode] = useState<ModeChoice>('system');
  const [narrow, setNarrow] = useState(false);
  const [tabId, setTabId] = useState<string>();
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const gridId = useId();
  const single = layout === 'single' || narrow;

  useEffect(() => {
    const el = root.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      setNarrow(entry.contentRect.width <= NARROW_REM * rem);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // the tab panel is named by the selected tab (Base UI gives the tabs their ids)
  useEffect(() => {
    setTabId(tabs.current?.querySelector('[role="tab"][aria-selected="true"]')?.id || undefined);
  }, [current, single]);

  return (
    <div ref={root} className="theme-compare" data-layout={layout}>
      <div className="theme-compare__bar">
        <ToggleButtonGroup<Layout>
          aria-label="表示"
          className="theme-compare__layout"
          value={[layout]}
          onValueChange={(v) => v[0] && setLayout(v[0])}
        >
          <ToggleButton<Layout> value="side" size="s">
            並べる
          </ToggleButton>
          <ToggleButton<Layout> value="single" size="s">
            1つずつ
          </ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup<ModeChoice> aria-label="Mode" value={[mode]} onValueChange={(v) => v[0] && setMode(v[0])}>
          <ToggleButton<ModeChoice> value="system" size="s">
            ページと同じ
          </ToggleButton>
          <ToggleButton<ModeChoice> value="light" size="s">
            light
          </ToggleButton>
          <ToggleButton<ModeChoice> value="dark" size="s">
            dark
          </ToggleButton>
        </ToggleButtonGroup>
      </div>
      <div ref={tabs} className="theme-compare__tabs">
        <TabsList
          aria-label="Theme"
          controls={gridId}
          items={order.map((t) => ({ value: t, label: themeDefinitions[t].label }))}
          value={current}
          onValueChange={(v) => setCurrent(v as ThemeName)}
        />
      </div>
      <div
        id={gridId}
        className="theme-compare__grid"
        {...(single ? { role: 'tabpanel', 'aria-labelledby': tabId } : null)}
      >
        <div className="theme-compare__heads">
          {order.map((t) => (
            <p key={t} className="theme-compare__head">
              <RouterLink to={`/themes/${t}`}>{themeDefinitions[t].label}</RouterLink>
              <span>{themeModes[t].length === 1 ? `${themeModes[t][0]} のみ` : themeModes[t].join(' / ')}</span>
            </p>
          ))}
        </div>
        {rows.map((row) => {
          const diff = row.facts.some(differs);
          return (
            <section key={row.id} className="theme-compare__row" aria-labelledby={`theme-compare-${row.id}`}>
              <div className="theme-compare__label">
                <h3 id={`theme-compare-${row.id}`} className="theme-compare__row-title">
                  {row.label}
                </h3>
                <Badge tone={diff ? 'accent' : 'neutral'}>{diff ? '違い' : '共通'}</Badge>
                <span className="theme-compare__names">
                  <span className="theme-compare__names-label">共通の名前</span>
                  {row.names.map((n) => (
                    <code key={n}>{n}</code>
                  ))}
                </span>
              </div>
              <div
                className="theme-compare__cells"
                style={
                  {
                    // name (2 × 2 only; an empty track otherwise) + sample + one row per value
                    '--tc-rows': `auto auto repeat(${row.facts.length}, auto)`,
                    '--tc-slot-span': `span ${row.facts.length + 2}`,
                    '--tc-facts-span': `span ${row.facts.length}`,
                  } as CSSProperties
                }
              >
                {order.map((t) => (
                  <div key={t} className="theme-compare__slot" data-selected={t === current || undefined}>
                    <p className="theme-compare__head theme-compare__slot-name" aria-hidden="true">
                      {themeDefinitions[t].label}
                      <span>{themeModes[t].length === 1 ? `${themeModes[t][0]} のみ` : themeModes[t].join(' / ')}</span>
                    </p>
                    <NatureTheme theme={t} mode={mode} scope="element" className="theme-compare__sample">
                      {row.sample(t)}
                    </NatureTheme>
                    <dl className="theme-compare__facts">
                      {row.facts.map((f) => (
                        <div key={f.label} data-differs={differs(f) || undefined}>
                          <dt>{f.label}</dt>
                          <dd>{f.get(t)}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
