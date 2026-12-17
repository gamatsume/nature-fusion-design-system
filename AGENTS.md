# AGENTS.md — Nature Fusion Design System を使う側の規則

対象：`@nature-fusion/design-system` を使うリポジトリ。このファイルをそのリポジトリの直下に写して使う。

## 読み込み

| 用途 | import |
|---|---|
| 部品とトークン | `import '@nature-fusion/design-system/styles.css'`（アプリの入口で1回） |
| トークンだけ | `import '@nature-fusion/design-system/tokens.css'` |
| Tailwind v4 | `@import "@nature-fusion/design-system/tailwind.css";`（クラスは `nf-` で始まる） |
| 部品 | `import { Button } from '@nature-fusion/design-system'` |
| サーバーコンポーネント | `@nature-fusion/design-system/server`（`modeScript`・`tokens`） |

## トークン

- 色・余白・角丸・文字・影・動きは `var(--nf-*)`（semantic）だけ。`--nf-ref-*`（primitive）は使わない。
- 生の値を書かない：`#…`・`rgb()`・`hsl()`・`oklch()`、余白と角丸の px。
- 例外：1px / 2px の線、`outline-offset`、`@media` の幅（breakpoint と同じ値：768px・1024px・1280px）。
- 部品の中の余白 = `--nf-space-component-*`、レイアウトの余白 = `--nf-space-*`、操作部品の高さ = `--nf-size-control-*`（DESIGN.md の `size`）。
- 半透明の色 = `color-mix(in srgb, var(--nf-color-…) 40%, transparent)`。
- 部品の見た目を CSS で上書きしない。違う見た目が要るときは `variant`・`size` を探す。
- ページの組み（PC）は値でなく型を選ぶ。ページの h1 = `.nf-page-title`（作品の1件 = `data-kind="detail"`、資料 = `data-kind="doc"`）。文と一覧 = `axis="offset"`（`Stack`・`Prose`・`Section`、HTML は `.nf-axis-offset`）。画面の端までの画像 = `Prose` `bleed`・`Media` `bleed`・`.nf-bleed`。列の番号・`grid-column: 5 / -1`・`calc(50% - 50vw)` を書かない。

## Theme と Mode

| 項目 | 指定 | 未指定 |
|---|---|---|
| Theme | `<NatureTheme theme="moss">` / `data-theme="moss"` | base |
| Mode | `<NatureTheme mode="dark">` / `data-mode="dark"` | OS の設定 |

- 入れ子 = `<NatureTheme theme="moss" scope="element">` か、`data-theme` を付けた要素。既定の `scope="document"` は `<html>` に付くので入れ子にならない。
- 入れ子の Theme は外側の値を引き継がない。`data-theme="base"` = Base に戻す。
- Mode が1つの Theme（Ocean = dark）は `data-mode` を無視する。
- 選び方：`node_modules/@nature-fusion/design-system/skills/use-nfds/references/themes.md`。各 Theme の値と規則：`node_modules/@nature-fusion/design-system/ai/DESIGN.<theme>.md`。

## Effect

- Effect は装飾。本文の後ろに置く（`<Hero effect={<ThemeEffect />} />` の層）。本文と操作の前に重ねない。
- `ThemeEffect` の import 先 = `@nature-fusion/design-system/effects`。
- Effect と Hero の層は `aria-hidden="true"`・`pointer-events: none` を自分で持つ。外さない。意味を持たせない。
- Effect を置くページに `MotionPauseToggle` を置く。

## 状態と動き

- `:hover` は `@media (hover: hover) { … }` の中に書く。
- `:focus-visible` に 2px の outline（`--nf-color-focus-ring`）。
- `transition: all` を書かない。プロパティを並べ、時間と緩急は `--nf-motion-<name>-duration` / `-easing`。
- `prefers-reduced-motion: reduce` で移動を止める。

## 部品の選び方

| したいこと | 部品 |
|---|---|
| 送信・確定 | `Button` |
| ページの移動 | `Link`（文中）・`Card`（一覧の1件） |
| 1行・複数行の入力 | `TextField`・`Textarea` |
| 1つを選ぶ | `RadioGroup`（少ない）・`Select`（多い） |
| オン / オフ | `Switch`（すぐ反映）・`Checkbox`（送信で反映） |
| 中断して確かめる | `Dialog` |
| 作業を続けながら詳細を見る | `Sheet` |
| 知らせ | `Alert`（ページの中）・`Banner`（ページの上）・`toast()` と `ToastProvider`（操作の結果） |
| ダッシュボードの区画 | `Panel` を `DashboardGrid` に並べる（Theme = Moss） |
| 数字 | `Stat`・`Badge`・`BarChart`・`Sparkline` |
| 空の表示 | `EmptyState` |

全部品：`node_modules/@nature-fusion/design-system/skills/use-nfds/references/components.md`。

## 最後に

```sh
npx nfds-lint src
```

検出：生の色、余白・角丸の px、`--nf-ref-*`、`transition: all`、`@media (hover: hover)` の外の `:hover`（CSS）。例外は前の行に `nfds-lint-disable-next-line 理由`。当たり判定などで決まった px は `--allow-px 44,48` か `nfds-lint.json` の `allowPx` で許す。
