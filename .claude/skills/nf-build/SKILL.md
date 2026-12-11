---
name: nf-build
description: Nature Fusion Design System の制作役の手順。指揮官の指示書またはレビュー指摘を受けてコンポーネント・トークン・ドキュメントを実装・修正する。
---

# 制作（制作役）

## 前提

- ほかの制作役と同時に動くときは [parallel.md](parallel.md) に従う。
- `CLAUDE.md`、`WRITING_RULES.md` に従う。
- トークンは `tokens/**/*.json` だけを編集 → `npm run tokens`。生成物 `src/tokens/*` は触らない。
- 色・余白・文字・角丸はセマンティックトークン（`--nf-*`）だけを使う。`--nf-ref-*` と生の値は使わない。
  - 例外：1px / 2px の線、outline-offset、アイコンサイズ、触れる大きさ（Navigation の項目 48・Carousel の前後ボタン 48 × 48・Footer のリンク 36・AppHeader の道具の当たり 44。Moss でも縮めない）。操作部品の高さは `--nf-size-control-s / -m / -item`
  - 例外：`@media` の幅（breakpoint と同値。CSS 変数を使えない）、Effect の模様の内部値（点の半径・タイルの寸法・位相）、Effect の強さ・倍率・揺らぎ、Hero のマスクの位置
  - 例外（Playground：`site/src/playground`）：レイアウト寸法（カード・パネルの幅、プレビュー・ペインの高さ、文字の列の幅、sticky のステージの高さ）。`playground.css` 冒頭の `--pg-*` にまとめる
  - 例外（Playground の作品：`site/src/playground/works`）：「昇格の前後」を見せる見本に限り `--nf-ref-*` を直接使ってよい（例：Terminal の「昇格前」= `--nf-ref-easing-in-out-gentle`）。それ以外の CSS は semantic だけ
- 例外（デモ・装飾：`site/src/demos`）：vw によるレイアウト、keyframes の移動量、装飾 SVG の寸法・不透明度、マスクの `#000`、装飾マークの寸法、`color-mix()` の混合率、行長（`max-width` の em）、em による列幅・字下げ、下線のオフセット（`text-underline-offset`）、`vh`、Effect の見本の面の高さ（`clamp()` の px）。アニメーションの時間と緩急は motion トークンから計算する（例：`calc(var(--nf-motion-swell-duration) * 48)`）
- 字間は `--nf-letter-spacing-*`（tight / normal / wide / wider / widest）
- 1つの部品だけの寸法は component の層：`tokens/component/<name>.json` → `--nf-<name>-<prop>`。新しい部品も同じ
  - 例：`"accordion": { "height": { "$value": "{dimension.56}" } }` → `--nf-accordion-height`。その部品の CSS だけで使う
  - 例外：`--nf-header-height` は、sticky の Header の下に来るもの（ほかの部品・ページ）も参照してよい
  - 部品の動きの値（easing。例：`"sink-easing": { "$type": "cubicBezier", "$value": "{easing.spring-firm}" }`）も component に置いてよい。Theme ごとの使い分けは部品の CSS で行う
  - 値は Primitive（`{dimension.*}`・`{easing.*}`）か生の値（em・端数・線と細部の px）。semantic は Theme が上書きするので参照しない（部品の寸法を Theme で変えない）。Theme に合わせて変えたい寸法は `size-*` に置く
  - semantic から component は参照しない。Theme は component を上書きしない（`npm run tokens` がエラーにする）
  - トークンではない部品内の変数（`--nf-activity-grid-cell`・`--nf-media-fit` など、部品の CSS の中で状態ごとに切り替える値）は `tokens/` に置かない
- コンポーネント間で共有する寸法は `--nf-size-*`（`tokens/semantic/size.json`）：control-s / control-m / control-item / indicator / drawer-width / dialog-width / hero-height / hero-max-height / footer-column-min / effect-*。余白は `--nf-space-*`（レイアウト）と `--nf-space-component-*`（部品の中）
- 素材（半透明＋ぼかし＋光の縁）は `--nf-material-*`（`tokens/semantic/material.json`）：blur / opacity / edge / scrim-blur。使ってよいのは操作の層（Header・AppHeader・Dialog・Sheet・Toast・Popover）だけ。本文の面には使わない
- 情景の色（トップ・Theme のページの絵）は `--nf-color-scene-*`
- 重なり（z-index）は `--nf-layer-*`（`tokens/semantic/layer.json`）：sticky 40 / header 50 / overlay 100 / dialog 101 / popover 110。部品の中の順（1・2・-1）は生の値
- 振る舞いとアクセシビリティは Base UI に任せる。独自に ARIA を足すのは Base UI が持たないものだけ。

## コンポーネントの構成

```
src/components/<Name>/
  <Name>.tsx          Base UI ラッパー。className は文字列のみ受け付ける
  <Name>.css          .nf-<name> 系クラス。状態は Base UI の data-* 属性で書く
  <Name>.stories.tsx  全バリアント・状態・ライト / ダーク
  index.ts
site/src/pages/components/<name>.mdx   ドキュメント（下の「部品ページの型」）
site/src/nav.ts                         ページ登録
src/index.ts                            export
```

## 部品ページの型

見本：`site/src/pages/components/button.mdx`。見出しで分ける（タブにしない：`#id` のリンク・検索・印刷のため）。

```
PageHeader（title・status・lead）＋ 代表の Preview
## 概要
  ### 使いどころ      <Usage use / avoid>
  ### 関連            表：部品 | 違い（リンク）
## 使い方
  ### <Variant・Size・状態・構成など>   表・Preview・DoDont
  ### Props          表 ＋ Base UI へのリンク
## アクセシビリティ
  表：項目 | 定義 | 達成基準（番号）
  表：使う側 | 定義（ラベル・代替テキストなど、使う側が決めるもの）
```

- 節の名前と順は固定。中身のない節は置かない（関連・使う側は省いてよい）。
- 部品ごとの見出しは「使い方」の h3。h4 以下は使わない。
- 達成基準は番号だけ（名前は Accessibility のページ）。満たすと確かめたものだけ書く。
- `#accessibility` へのリンクを壊さない：`nav.ts` の `anchorRedirects` に `'/<path>#accessibility': '/<path>#アクセシビリティ'`。

## 状態の表現

- hover / pressed：`color-mix()` で on-fill を重ねる（state layer）。hover 8–10%、pressed 12–16%
- focus：`:focus-visible` に 2px outline（`--nf-color-primary-fill`）、offset 2px
- disabled：on-surface 12%（面）/ 45%（文字）
- invalid：`--nf-color-error-fill`

## 実装後の確認

1. `npm run typecheck`
2. `npm run site:build`
3. 該当ページをブラウザで開き、ライト / ダーク・SP / pc で崩れがないか見る
   - 整列を測る：375 と 1280 で、見出し・本文・リスト・表・カード・枠の左端を `getBoundingClientRect` で取り、本文の列かグリッドの列の線に乗っているかを確かめる。続けて並ぶ表・カードは値の列もそろえる。`npm run check:align` を通す
   - グリッドから外すのは、その Theme が THEME_STRUCTURE.md の「整列」の表で宣言した部品だけ（`data-nf-offgrid`）。宣言のない外れは直してから報告する。外したいときは、理由を付けて報告に書き、指揮官の判断を待つ
   - デモ（`site/src/demos/`）の CSS は装飾（図・写真の置き方）だけ。整列・余白・幅・列は部品の props・Theme のトークン・Stack・Section で作り、デモだけのレイアウトの例外を作らない
   - ページに型の節（原則など）を置く前に、そのページの役割と読み手を1文で言う。作る側向けの決まりは公開のページに書かず、内部の文書へ（WRITING_RULES.md の「読み手を決めてから型を当てる」）
4. 文章を書いたら `npm run lint:docs`

## 報告形式

```
## 変更
- ファイル — 内容

## 確認
- typecheck / site:build / 目視（ページ名）

## 指摘への対応（修正時）
| 指摘 | 対応 |
|---|---|

## 範囲外として残したもの
- 内容 — 理由
```
