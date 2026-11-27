# Dev Tools

デモページ用の開発ツール。dev サーバーだけで動き、本番ビルドに含まれない。

| 項目 | 値 |
|---|---|
| 読み込み | `import.meta.env.DEV` の条件付き dynamic import（`site/src/demos/DemoShell.tsx`） |
| 本番除外の検査 | `npm run check:devtools-excluded` |
| 切替 | 左下のトグル。「プレビュー」= Shift+D |
| Storybook | `http://localhost:6016` |
| 生の値の例外 | z-index、24px の当たり判定、12px の色見本、モーダル 720 / 600px、凡例 320px、減光 0.35、色相 40° 刻み |

## ファイル

| ファイル | 内容 |
|---|---|
| `index.tsx` | ツールバー・ツールの起動 |
| `registry.ts` | `setRegistry` / `registerPanel` / `registerTool` と型 |
| `components.ts` | ルートクラス → コンポーネント名・ドキュメント・Storybook の対応表 |
| `scan.ts` | 検出・役割・アクセシブルネーム・トークンの取得 |
| `panels/*.tsx` | モーダルのタブ。default export を `index.tsx` が登録 |
| `tools/*.tsx` | ツールバーのトグル。default export を `index.tsx` が登録 |

## コンポーネントを足す

`components.ts` の `components` に1行足す。`selector` = ルートクラス（`__` の子要素と修飾子は使わない）。

例外：Dialog = `.nf-dialog__popup`、Header のドロワー = `.nf-header__drawer`。

## 検出から外す

ページ側の要素に `data-nf-devtools-ignore` を付ける（子孫も対象外）。本番に出さない書き方：

```tsx
<div {...(import.meta.env.DEV && { 'data-nf-devtools-ignore': '' })}>
```

## パネルを足す

`panels/<id>.tsx` に置く。

```tsx
import type { PanelDef } from '../registry';

export default {
  id: 'motion',
  title: 'Motion',
  order: 50,
  match: (info) => info.def.name === 'Dialog',
  render: (info) => <p>{info.element.className}</p>,
} satisfies PanelDef;
```

| キー | 値 |
|---|---|
| `order` | タブの並び（昇順）。概要 10 / トークン 20 / リンク 30 / a11y 40 |
| `match` | 省略時は全コンポーネント |
| `render` | コンポーネントとして描画。フックを使える |

## ツールを足す

`tools/<id>.tsx` に置く。

```tsx
import type { ToolDef } from '../registry';

export default {
  id: 'grid',
  label: 'グリッド',
  order: 20,
  shortcut: 'G',
  render: (ctx) => <GridOverlay scope={ctx.scope} />,
} satisfies ToolDef;
```

| `ctx` | 値 |
|---|---|
| `scope()` | 検出の範囲。既定は `document` |
| `container` | 開発ツールのルート（`data-mode="dark"`）。オーバーレイ・モーダルの置き場所 |
| `dock` | ツールバーの上の列。小さなパネルを `createPortal` で置く |

`render` はトグルが ON の間だけマウントされる。`shortcut` = Shift + キー。

登録：`index.tsx` が実行のたびに glob の結果でレジストリを丸ごと置き換える（HMR でのファイルの追加・削除も同じ）。
