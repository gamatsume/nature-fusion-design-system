# Nature Fusion Design System

ウェブサイトのためのデザインシステム。React + [Base UI](https://base-ui.com)（a11y：Base UI / 見た目：トークン）。

## 構成

```
tokens/                   ← 唯一の正（Single Source of Truth）。W3C Design Tokens 形式の JSON
  primitive/              ← 生の値 → --nf-ref-*（直接使わない）
    color.json            ← 14パレット × 11トーン + white / black
    font-family.json / font-size.json / font-weight.json / line-height.json / radius.json / spacing.json
  semantic/               ← primitive を {参照} → --nf-*
    color.json            ← M3 カラーロール（fill / on-fill）× light / dark
    typescale.json        ← M3 type role（size / line-height / weight）
    spacing.json          ← レイアウト用（レスポンシブ）+ component.*（固定）
    font-family.json / shape.json
    opacity.json          ← 不透明度（scrim）× light / dark
    elevation.json        ← 影（level1 / level2）× light / dark
  breakpoint.json         ← sp / tablet / pc（= Figma Variables のモード）
  theme.json              ← light / dark（= Figma Variables のモード）
scripts/build-tokens.mjs  ← tokens → src/tokens/tokens.css, tokens.ts を生成
scripts/lint-docs.mjs     ← 文章ルールの機械チェック
src/
  tokens/                 ← 生成物（手で編集しない）
  components/             ← Base UI ベースのコンポーネント
.storybook/               ← コンポーネント単体の開発 / a11y チェック
site/                     ← ドキュメントサイト（Principles / Styles / Components / Assets）
  src/nav.ts              ← サイトマップ。ページ追加 = .mdx を置いて1行追加
  src/pages/              ← 各ページ（MDX）
  src/docs/               ← ページ内で使う部品（Preview, PageHeader, トークン表など）
```

## コマンド

| | |
|---|---|
| `npm run dev` | トークン生成 + Storybook起動 |
| `npm run tokens` | トークンだけ再生成 |
| `npm run check:contrast` | セマンティックカラーのコントラスト検査（全テーマ） |
| `npm run build` | ライブラリを `dist/` にビルド |
| `npm run site:dev` | ドキュメントサイト起動（http://localhost:5180） |
| `npm run site:build` | ドキュメントサイトを `site-dist/` にビルド（`SITE_BASE=/path/` でサブパス配信） |
| `npm run lint:docs` | 文章ルールのチェック |
| `npm run check:private` | 個人情報・秘密情報のチェック（pre-commit フックで自動実行。`npm install` で有効化） |

## トークン

2層構造。値の一覧はドキュメントサイトの Styles。

| 層 | CSS 変数 | 用途 |
|---|---|---|
| Primitive | `--nf-ref-*` | 生の値。セマンティックからだけ参照 |
| Semantic | `--nf-*` | コンポーネント・ページで使う |

| Semantic | 例 |
|---|---|
| Color | `--nf-color-primary-fill` / `--nf-color-primary-on-fill` / `--nf-color-outline` |
| Typescale | `--nf-typescale-body-md-size` / `-line-height` / `-weight`、クラス `.nf-typescale-body-md` |
| Spacing | `--nf-spacing-m`（レスポンシブ）/ `--nf-spacing-component-m`（固定） |
| Font family | `--nf-font-family-base` |
| Shape | `--nf-shape-corner-s` |

- ブレイクポイント：SP `< 768px` / tablet `≥ 768px` / pc `≥ 1024px`（モバイルファースト）
- テーマ：既定は OS 設定（`prefers-color-scheme`）。固定は `<html data-theme="light">` / `"dark"`。定義は `tokens/theme.json`
- プリミティブカラーはパレット画像から読み取った値。Figma の値と差がある場合は `tokens/primitive/color.json` を更新する
- フォントの読み込み（Google Fonts）は利用側で行う

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Noto+Sans+JP:wght@100..900&display=swap" />
```

## 使い方

```tsx
import '@nature-fusion/design-system/styles.css';
import { Button, TextField, vars } from '@nature-fusion/design-system';

<section style={{ padding: vars.spacing.l, background: vars.color.surface.fill }}>
  <TextField label="氏名" />
  <Button>送信</Button>
</section>
```

## Figma連携の方針

- Figma Variables と 1:1
  - `tokens/primitive` = Primitives コレクション
  - `tokens/semantic` = Semantic コレクション
  - `tokens/theme.json` = Semantic コレクションのモード（light / dark）
- 同期方法：未定
- Code Connect：準備中

