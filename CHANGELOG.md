# 変更履歴

形式：[Keep a Changelog](https://keepachangelog.com/ja/1.1.0/)。版：[Semantic Versioning](https://semver.org/lang/ja/)。

## 互換の約束

| 場面 | 約束 |
|---|---|
| 名前を変える | 旧い名前を別名として残し、移行の表を書く。対象 = トークン・クラス・props・保存キー・URL |
| 別名を消す | 移行の表を出した後の版。この履歴の「削除」に書く |
| 値を変える | 変えた値の一覧をこの履歴に書く |
| `dist` を固定 | git 依存で `dist` を固定して使う利用者は、差分をこの履歴で確かめてから指す先を上げる |

## 0.2.0 - 2026-12-01

改修の第1段階（原則から各層へ）の公開。

### 追加

- 原則のページ：命題と原則2つ（行動の指針・やらないこと・問い・体現しているもの）
- About：作っている人・作り方・使ってよい範囲・免責・版
- Accessibility：適合目標（WCAG 2.2 AA）・保証する範囲・部品ごとの節
- Getting started と変更履歴のページ
- 継承の表示：各ページの冒頭に「受け継ぐ原則」と「上の層」（frontmatter `principles`・`from`）。未設定は `check:pages` のエラー
- Style の各ページの冒頭に原則
- 観察ノート（`<ObservationNote>`）：Theme 3つと Effect 8つの「由来」
- トップ：全画面の情景（現在の Theme）と命題、層の帯で表した階層（原則から下へ）
- `site/index.html` に description と OG
- 部品ページの型（概要／使い方／アクセシビリティ）。全部品と Effect に適用（サイト用 17・ダッシュボード用 15・Effect 13）

### 変更

- タイトル：Nature Fusion Design System。説明は「Nature, fused into design」
- 情報構造
  - ナビの順 = 階層の順（原則 → Style → アイコン → Effects → Components）
  - Dashboard の節 → Components の「ダッシュボード用」（URL `/dashboard/*` は同じ）
  - Guides → Guidelines。Playground は上部ナビの外
- Light：Motion のページから独立（`/styles/light`）
- 旧いアンカーの転送：`/styles/motion#light`・`#elevation`、部品と Effect の `#accessibility` → `#アクセシビリティ`、改名した見出し
- WRITING_RULES：例外の場所（About・原則の `voice: narrative`、観察ノート、Style の原則）。`lint:docs` は例外の内外を自己テスト
- `check:pages`：ナビの全リンク、内部リンクの `#id`、継承の設定、0.1.0 の見出しの id（`scripts/anchors-0.1.0.json`）を検査

## 0.1.0 - 2026-12-01

最初の版番号付きの配布。`dist` ブランチのビルド（`release: build of 7084368`）。

### 追加

- トークン：primitive（`--nf-ref-*`）と semantic（`--nf-*`）の2層
  - 色（M3 のカラーロール）・文字・余白・サイズ・形・光と Elevation・Grid
  - Motion：shimmer / surface / swell / settle / current
  - ブレークポイント：sp / tablet / pc / wide
- Mode（`data-mode`：light / dark）と Theme（`data-theme`）の2属性。入れ子の Mode は `@scope`
- Theme：base、ocean（夜の海。dark のみ）、moss（苔。ダッシュボード用の密度）
- 部品（下の表）
- 配布
  - `dist` ブランチ（ビルド済み、`prepare` なし）
  - `styles.css`・`tokens.css`・`tailwind.css`（`nf-` の名前だけを足す）
  - 入口 `/server`（`modeScript`・`tokens`・`tailwindTokens`）・`/effects`（Effect）
- `modeScript` と `ModeToggle` の `legacyStorageKey`（旧い保存キーの引き継ぎ）
- ドキュメントサイト・デモ3つ・Effect の Playground
- 検査：`lint:docs`・`check:private`・`check:contrast`・`check:effects`
  - `check:pages`・`check:theme-nesting`・`check:devtools-excluded`
- MIT ライセンス、サイトにサードパーティのライセンス一覧（`/licenses.txt`）

#### 部品

| 分類 | 部品 |
|---|---|
| サイト用 | Button・Toggle Button・Link・Text Field・Checkbox・Radio Group・Select・Accordion・Tabs・Dialog・Header・Navigation・Footer・Hero・Section Heading・Media・Card・Carousel・Reveal |
| ダッシュボード用 | App Header・Mode Toggle・Panel・Dashboard Grid・Pager・Badge / Tag・Table・Date Grid・Activity Grid・Bar Chart / Sparkline・Stat・Empty State・Meta Line・Checklist・Prose |
| Effect（Beta） | Noctiluca・Komorebi・Inazuma・Yuki・Shigure・Hotaru・Hanafubuki・Kagerou |
