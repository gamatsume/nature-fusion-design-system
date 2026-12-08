# Nature Fusion Design System

Nature, fused into design

React + [Base UI](https://base-ui.com)（a11y：Base UI / 見た目：トークン）。

## 構成

```
tokens/                   ← 唯一の正（Single Source of Truth）。W3C Design Tokens 形式の JSON
  primitive/              ← 生の値 → --nf-ref-*（直接使わない）
    color.json            ← 15パレット × 11トーン + white / black
    font-family.json / font-size.json / font-weight.json / line-height.json / radius.json / dimension.json
    duration.json / easing.json
  semantic/               ← primitive を {参照} → --nf-*
    color.json            ← カラーロール（fill / on-fill）× light / dark
    typescale.json        ← type role（size / line-height / weight）
    space.json            ← 余白：レイアウト用（レスポンシブ）+ component.*（固定）
    size.json             ← 部品の寸法（control-* / indicator / drawer-width など）
    font-family.json / shape.json
    opacity.json          ← 不透明度（scrim）× light / dark
    light.json            ← 光（angle / intensity / softness）
    elevation.json        ← 高さ（level0〜2）。影は light から生成
    motion.json           ← 動きのセット（shimmer / surface / swell / settle / current）
    grid.json             ← 列・溝・余白・最大幅
  themes/                 ← Theme ごとのセマンティックの上書き（base / moss / ocean / stone）
  breakpoint.json         ← sp / tablet / pc（= Figma Variables のモード）
  mode.json               ← light / dark（= Figma Variables のモード）
scripts/build-tokens.mjs  ← tokens → src/tokens/tokens.css, tokens.ts, tailwind.css を生成
scripts/lint-docs.mjs     ← 文章ルールの機械チェック
src/
  tokens/                 ← 生成物（手で編集しない）
  themes/                 ← Theme のメタ情報（defineTheme）・NatureTheme
  effects/                ← Effect（Beta）。別エントリ @nature-fusion/design-system/effects
  components/             ← Base UI ベースのコンポーネント
.storybook/               ← コンポーネント単体の開発 / a11y チェック
site/                     ← ドキュメントサイト（Principles / Styles / Themes / Components / Effects / Assets）
  src/nav.ts              ← サイトマップ。ページ追加 = .mdx を置いて1行追加
  src/pages/              ← 各ページ（MDX）
  src/docs/               ← ページ内で使う部品（Preview, PageHeader, トークン表など）
```

## コマンド

| | |
|---|---|
| `npm run dev` | トークン生成 + Storybook起動 |
| `npm run tokens` | トークンだけ再生成 |
| `npm run check:contrast` | セマンティックカラーのコントラスト検査（全 Theme × Mode） |
| `npm run build` | ライブラリを `dist/` にビルド |
| `npm run site:dev` | ドキュメントサイト起動（http://localhost:5180） |
| `npm run site:build` | ドキュメントサイトを `site-dist/` にビルド（`SITE_BASE=/path/` でサブパス配信） |
| `npm run lint:docs` | 文章ルールのチェック |
| `npm run check:private` | 個人情報・秘密情報のチェック（pre-commit フックで自動実行。`npm install` で有効化） |
| `npm run release:dist` | ビルドして配布用ブランチ `dist` にコミット（push しない） |

## トークン

3層構造。値の一覧はドキュメントサイトの Styles。

| 層 | CSS 変数 | 定義 | 用途 |
|---|---|---|---|
| Primitive | `--nf-ref-*` | `tokens/primitive` | 生の値。semantic・component からだけ参照 |
| Semantic | `--nf-*` | `tokens/semantic` | コンポーネント・ページで使う |
| Component | `--nf-<部品>-*` | `tokens/component` | 1つの部品だけの寸法と動きの値（例：`--nf-accordion-height`・`--nf-sheet-sink-easing`）。primitive か生の値（em・端数・線と細部の px）を参照し、Theme で変えない。その部品の CSS だけで使う（`--nf-header-height` は sticky の Header の下に来るものも参照してよい） |

| Semantic | 例 |
|---|---|
| Color | `--nf-color-primary-fill` / `--nf-color-primary-on-fill` / `--nf-color-outline` |
| Typescale | `--nf-typescale-body-md-size` / `-line-height` / `-weight`、クラス `.nf-typescale-body-md` |
| Dimension | 余白 `--nf-space-m`（レスポンシブ）/ `--nf-space-component-m`（固定）、寸法 `--nf-size-control-m` |
| Font family | `--nf-font-family-base` |
| Shape | `--nf-shape-corner-s` |
| Elevation | `--nf-elevation-level1` |
| Motion | `--nf-motion-surface-duration` / `-easing` / `-distance` / `-from` / `-to` |
| Grid | `--nf-grid-columns`、クラス `.nf-container` / `.nf-grid` / `.nf-col-span-*` |

- ブレイクポイント：SP `< 768px` / tablet `≥ 768px` / pc `≥ 1024px`（モバイルファースト）
- Mode：既定は OS 設定（`prefers-color-scheme`）。固定は `<html data-mode="light">` / `"dark"`。定義は `tokens/mode.json`
- Theme：既定は base。`<html data-theme="moss">` または `<NatureTheme theme="moss">`（base / moss / ocean / stone）。定義は `tokens/themes/<name>.json` + `src/themes/<name>.ts`
- プリミティブカラーはパレット画像から読み取った値。Figma の値と差がある場合は `tokens/primitive/color.json` を更新する
- フォントの読み込み（Google Fonts）は利用側で行う

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Noto+Sans+JP:wght@100..900&display=swap" />
```

## 使い方

```tsx
import '@nature-fusion/design-system/styles.css';
import { Button, TextField, vars } from '@nature-fusion/design-system';

<section style={{ padding: vars.space.l, background: vars.color.surface.fill }}>
  <TextField label="氏名" />
  <Button>送信</Button>
</section>
```

サーバーコンポーネントで使う値・関数（`modeScript`・`tokens`）：`@nature-fusion/design-system/server`（`"use client"` なし）

Tailwind CSS v4：`@import "@nature-fusion/design-system/tailwind.css";`（名前はすべて `nf-`。サイトの Guides → Tailwind で使う）

## AI で使う

| 配布物 | 中身 |
|---|---|
| `AGENTS.md` | 使う側のリポジトリの規則（直下に写す） |
| `skills/use-nfds/` | 使う側の `.claude/skills/use-nfds/` に写すスキル |
| `ai/DESIGN.<theme>.md` | Theme ごとの YAML の頭（CSS 変数名と実値）と規則 |
| `npx nfds-lint src` | 生の色・余白と角丸の px・`--nf-ref-*`・`transition: all`・囲いのない `:hover` の検出 |
| サイトの `/llms.txt`・`/llms-full.txt` | 入口の一覧・全文（https://nature-fusion-design-system.ga-matsu-me.workers.dev/llms.txt） |

生成：`npm run ai:docs`（tokens・`ai/themes.json`・部品のページ・`src/index.ts` から）。確認：`npm run check:ai-docs`。

## リリース

1. main にコミット（未コミットの変更があると `release:dist` は止まる）
2. `npm run release:dist` → `dist` ブランチに `release: build of <main のハッシュ>` をコミット
3. `git push origin dist`
4. 使う側は `github:gamatsume/nature-fusion-design-system#<dist のコミット>` を指す

## ライセンス

MIT（[LICENSE](LICENSE)）

## Figma連携の方針

- Figma Variables と 1:1
  - `tokens/primitive` = Primitives コレクション
  - `tokens/semantic` = Semantic コレクション
  - `tokens/mode.json` = Semantic コレクションのモード（light / dark）
  - `tokens/breakpoint.json` = Semantic コレクションのモード（sp / tablet / pc）
- 同期方法：未定
- Code Connect：準備中

