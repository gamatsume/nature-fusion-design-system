# Nature Fusion Design System

ウェブサイトのためのデザインシステム。React + [Base UI](https://base-ui.com)（a11y：Base UI / 見た目：トークン）。

## 構成

```
tokens/              ← 唯一の正（Single Source of Truth）。W3C Design Tokens形式のJSON
  font-family.json   ← 欧文 Montserrat / 和文 Noto Sans JP
  font-size.json
  color.json         ← プリミティブカラー 14パレット × 11トーン
  spacing.json       ← sp / tablet / pc の3モード（= Figma Variablesのモード）
scripts/build-tokens.mjs  ← tokens/*.json → src/tokens/tokens.css, tokens.ts を生成
src/
  tokens/            ← 生成物（手で編集しない）+ Storybook
  components/        ← Base UIベースのコンポーネント
.storybook/          ← コンポーネント単体の開発 / a11yチェック
site/                ← ドキュメントサイト（Principles / Styles / Components / Assets）
  src/nav.ts         ← サイトマップ。ページ追加 = .mdx を置いて1行追加
  src/pages/         ← 各ページ（MDX）
  src/docs/          ← ページ内で使う部品（Preview, PageHeader, トークン表など）
```

## コマンド

| | |
|---|---|
| `npm run dev` | トークン生成 + Storybook起動 |
| `npm run tokens` | トークンだけ再生成 |
| `npm run build` | ライブラリを `dist/` にビルド |
| `npm run site:dev` | ドキュメントサイト起動（http://localhost:5180） |
| `npm run site:build` | ドキュメントサイトを `site-dist/` にビルド（`SITE_BASE=/path/` でサブパス配信） |

## トークン

### Font family

| token | value |
|---|---|
| `--nf-font-family-base` | `"Montserrat", "Noto Sans JP", sans-serif` |
| `--nf-font-family-latin` | `"Montserrat"` |
| `--nf-font-family-ja` | `"Noto Sans JP"` |

フォントの読み込み（Google Fonts）は利用側で行う。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Noto+Sans+JP:wght@100..900&display=swap" />
```

### Font size（px → CSSでは rem 出力）

| token | px | CSS変数 |
|---|---|---|
| 4xl | 192 | `--nf-font-size-4xl` |
| 3xl | 96 | `--nf-font-size-3xl` |
| 2xl | 64 | `--nf-font-size-2xl` |
| xl | 32 | `--nf-font-size-xl` |
| l | 24 | `--nf-font-size-l` |
| m | 21 | `--nf-font-size-m` |
| s | 16 | `--nf-font-size-s`（本文） |
| xs | 14 | `--nf-font-size-xs` |
| 2xs | 12 | `--nf-font-size-2xs` |

### Spacing（レスポンシブ）

`--nf-spacing-*` = ブレイクポイント別の値（モバイルファースト）。
ブレイクポイント: SP `< 768px` / tablet `≥ 768px` / pc `≥ 1024px`

| token | SP | tablet | pc |
|---|---|---|---|
| 4xs | 4 | 4 | 4 |
| 3xs | 8 | 8 | 8 |
| 2xs | 12 | 16 | 16 |
| xs | 20 | 24 | 24 |
| s | 32 | 32 | 40 |
| m | 52 | 52 | 64 |
| l | 64 | 84 | 84 |
| xl | 84 | 104 | 104 |
| 2xl | 104 | 136 | 136 |
| 3xl | 136 | 168 | 168 |
| 4xl | 212 | 212 | 220 |

### Color（プリミティブ）

`--nf-color-{palette}-{tone}`。パレット = CIELCh（D65）の色相、トーン = 明度 L*。

- パレット: `350` `330` `300` `270` `250` `220` `190` `160` `130` `100` `70` `40` `10` `gray`
- トーン: `98` `95` `85` `75` `65` `55` `45` `35` `25` `15` `5`
- シードカラー: `300-15` = 紺桔梗 `#211E55`（L15 / C38.4 / h300.6）
- 値はパレット画像から読み取ったもの。Figma の正確な値と差がある場合は `tokens/color.json` を更新する

セマンティックカラー：準備中

## 使い方

```tsx
import '@nature-fusion/design-system/tokens.css';
import '@nature-fusion/design-system/styles.css';
import { Button, vars } from '@nature-fusion/design-system';

<section style={{ padding: vars.spacing.l }}>
  <Button>送信</Button>
</section>
```

## Figma連携の方針

- `tokens/*.json` = Figma Variables（1:1）
- 同期方法：未定（Tokens Studio / Variables REST API / Figma MCP）
- Code Connect：準備中

