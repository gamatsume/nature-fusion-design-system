import { modes, themeModes, themeNames, themeTokens, tokens, type Mode, type ThemeName } from '@nf/tokens';
import { NatureTheme, themeDefinitions } from '@nf/themes';
import { DocTable as Table } from './index';
import './material.css';

type MaterialName = keyof typeof tokens.material;

/** grain: the kind of each theme's grain */
const grainName: Record<ThemeName, string> = { base: '紙', moss: '霧', ocean: '砂', stone: 'なし' };

const materialDef: Record<MaterialName, string> = {
  blur: '帯の背景のぼかし（backdrop-filter）',
  opacity: '帯の面（surface）の割合。残り = 背後',
  'edge-color': '光の縁の色',
  edge: '光の縁：光の来る側の内側 1px（`box-shadow`）。表の値 = 光の向き',
  grain: '面の粒（`background-image`。フラクタルノイズのタイル、不透明度 = 平均 3% 以下、1x の画面 = 0.8 倍）。無地の面だけ。表の見本 = 8倍の濃さ',
  'scrim-blur': 'モーダルの幕の背景のぼかし',
};

const valueOf = (theme: ThemeName, name: MaterialName, mode: Mode): string => {
  const v = ((themeTokens[theme] as { material?: Partial<typeof tokens.material> }).material?.[name] ?? tokens.material[name]) as unknown;
  return String(v && typeof v === 'object' ? (v as Record<Mode, unknown>)[mode] : v);
};

/** Material tokens × theme (× mode where it differs). edge: its angle only (the color is edge-color). */
export function MaterialTable() {
  const names = Object.keys(materialDef) as MaterialName[];
  const cell = (theme: ThemeName, name: MaterialName) => {
    const ms = themeModes[theme] as readonly Mode[];
    if (name === 'grain')
      return (
        <span className="doc-material__grain">
          {ms.map((m) => (
            <NatureTheme key={m} theme={theme} mode={m} scope="element" className="doc-material__grain-swatch">
              <span aria-hidden="true" />
            </NatureTheme>
          ))}
          {grainName[theme]}
        </span>
      );
    const show = (m: Mode) => {
      const v = valueOf(theme, name, m);
      // edge: its angle; a translucent color: hex + share
      return name === 'edge' ? (v.match(/sin\(([^)]+)\)/)?.[1] ?? v) : v.replace(/^color-mix\(in oklab, (#\w+) (\d+%), transparent\)$/, '$1 $2');
    };
    const vals = ms.map(show);
    if (new Set(vals).size === 1) return <code>{vals[0]}</code>;
    return (
      <span className="doc-material__modes">
        {ms.map((m, i) => (
          <span key={m}>
            {m === 'light' ? 'L' : 'D'} <code>{vals[i]}</code>
          </span>
        ))}
      </span>
    );
  };
  return (
    <Table
      stack
      head={['トークン', '定義', ...themeNames.map((t) => themeDefinitions[t].label)]}
      rows={names.map((name) => [
        <code className="doc-name">--nf-material-{name}</code>,
        <span className="doc-use">{materialDef[name].split(/`([^`]+)`/).map((t, i) => (i % 2 ? <code key={i}>{t}</code> : t))}</span>,
        ...themeNames.map((t) => cell(t, name)),
      ])}
    />
  );
}

/** One stage per theme (its first mode follows the page where the theme has both): a bar in the material over content, and a scrim with a dialog. */
export function MaterialSample() {
  return (
    <div className="doc-material-row">
      {themeNames.map((t) => (
        <figure key={t} className="doc-material">
          <NatureTheme theme={t} scope="element" className="doc-material__stage">
            <div className="doc-material__content" aria-hidden="true">
              <span className="doc-material__line" />
              <span className="doc-material__line" data-short />
              <span className="doc-material__block" data-tone="primary" />
              <span className="doc-material__line" />
              <span className="doc-material__block" data-tone="tertiary" />
            </div>
            <div className="doc-material__bar" aria-hidden="true">
              <span className="doc-material__title">Header</span>
              <span className="doc-material__link">リンク</span>
            </div>
            <div className="doc-material__scrim" aria-hidden="true">
              <span className="doc-material__dialog" />
            </div>
          </NatureTheme>
          <figcaption className="doc-material__label">
            {themeDefinitions[t].label}（{(themeModes[t] as readonly Mode[]).length === modes.length ? 'Mode = ページ' : themeModes[t][0]}）
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const sceneUse: Record<string, string> = {
  'scene-light': '情景の光（Base：木漏れ日 / 月の光、Ocean：夜光虫の光、Moss：苔の明るい色）',
  'scene-sky': '背景の上端（下へページの地に溶ける）',
  'scene-beam': '光の帯（Base）・光の筋（Ocean）',
  'scene-dust': '光の帯の中の塵（Base）',
  'scene-leaf': '手前のぼけた葉（Base：梢、Moss：葉1枚）',
  'scene-earth': 'トップの層の帯の下の地面（Ocean：深い水）',
  'scene-glint': '雫の中の光の点（Moss）',
};

/** Scene colors (--nf-color-scene-*): a swatch per theme × mode, painted by the browser in that theme. */
export function SceneColorTable() {
  const cols = themeNames.flatMap((t) => (themeModes[t] as readonly Mode[]).map((m) => [t, m] as const));
  return (
    <Table
      stack
      head={['トークン', '用途', ...cols.map(([t, m]) => `${themeDefinitions[t].label} ${m === 'light' ? 'L' : 'D'}`)]}
      rows={Object.keys(sceneUse).map((name) => [
        <code className="doc-name">--nf-color-{name}</code>,
        <span className="doc-use">{sceneUse[name]}</span>,
        ...cols.map(([t, m]) => (
          <NatureTheme theme={t} mode={m} scope="element" className="doc-scene-swatch">
            <span aria-hidden="true" style={{ background: `var(--nf-color-${name})` }} />
          </NatureTheme>
        )),
      ])}
    />
  );
}
