# やってはいけないこと

| # | やらない | 代わりに | lint |
|---|---|---|---|
| 1 | 色を直に書く（`#…`・`rgb()`・`hsl()`・`oklch()`） | `var(--nf-color-*)`。半透明は `color-mix(in srgb, var(--nf-color-…) 40%, transparent)` | ✓ |
| 2 | 余白・角丸を px で書く | `--nf-space-*`・`--nf-space-component-*`・`--nf-shape-*` | ✓ |
| 3 | `--nf-ref-*`（primitive）を使う | 同じ役割の semantic（`--nf-color-primary-fill` など） | ✓ |
| 4 | `transition: all` | プロパティを並べる。時間と緩急 = `--nf-motion-<name>-duration` / `-easing` | ✓ |
| 5 | `:hover` を `@media (hover: hover)` の外に書く | `@media (hover: hover) { .x:hover { … } }` | ✓ |
| 6 | box-shadow を手で書く | `--nf-elevation-level0` / `-level1` / `-level2` | |
| 7 | 部品の見た目を CSS で上書きする | `variant`・`size`・別の部品 | |
| 8 | 部品のある UI を自分で作る（ボタン・入力欄・ダイアログ） | [components.md](components.md) の部品 | |
| 9 | Effect を本文・操作の前に重ねる | 本文の後ろの層（Hero の `effect`）。Effect と Hero の層が持つ `aria-hidden`・`pointer-events: none` を外さない | |
| 10 | Effect に意味を持たせる（状態・通知） | Alert・Badge・Toast | |
| 11 | Theme の外側の値を入れ子の中で当てにする | 入れ子の Theme は自分の値だけを持つ。`data-theme="base"` = Base に戻す | |
| 12 | Ocean でページ全体を light にする | Ocean のページは dark のみ。部分だけなら中の要素に `data-mode="light"`（空と海）。ページ全体が light なら Base か Moss | |
| 13 | Moss で2つ目のアクセント色を足す | 苔の緑1系統＋gray。グラフは `--nf-color-data-fill` | |
| 14 | フォーカスの outline を消す | `:focus-visible` に 2px の outline（`--nf-color-focus-ring`） | |
