# 受け渡しメモ：koon-dashboard へ Nature Fusion（Theme moss）を入れる

koon-dashboard（Next.js 16 / Tailwind v4）側の作業用。DS 側の参照先はリポジトリ内のパスとサイトのページ名で書く。

## 1. 何が入るか

| 種類 | 名前 | 場所 |
|---|---|---|
| Theme | `moss`（light / dark。本文 14px・操作部品 28〜32px・Grid 1 / 2 / 3 / 6 列・最大 1600px） | `tokens/themes/moss.json`、サイト：Themes → Moss |
| Tailwind の橋渡し | `@nature-fusion/design-system/tailwind.css`（すべて `nf-` で始まる名前を**足す**。Tailwind 既定は変えない） | `src/tokens/tailwind.css`（生成物）→ `dist/tailwind.css` |
| 部品 | AppHeader / AppHeaderLink / ModeToggle / Panel / DashboardGrid / Pager / Badge / Tag / Table / DateGrid / BarChart / Sparkline / Stat / StatGroup / EmptyState / MetaLine / Checklist / ChecklistItem / Prose（`.nf-prose`） | `src/components/*`、サイト：Components → ダッシュボード用 |
| 描画前スクリプト | `modeScript({ storageKey, legacyStorageKey })`。import 先は `@nature-fusion/design-system/server`（`"use client"` なし。layout.tsx から呼べる） | `src/themes/modeScript.ts`、`src/server.ts`、サイト：Components → ダッシュボード用 → Mode Toggle |
| デモ | 苔庭の手帳（`/demos/kokeniwa`） | `site/src/demos/Kokeniwa.tsx` |

- 列の切り替わり：moss は 768px で 2列、1024px で 3列、1280px で 6列。koon の今の SortableGrid（`lg` 1024px で 3列、`xl` 1280px で 6列）と同じ。違いは 768〜1023px が 1列から 2列になることだけ。span（1〜6）は 列数 × span ÷ 6 を切り上げ。

## 2. 入れ方

```json
"@nature-fusion/design-system": "github:gamatsume/nature-fusion-design-system#<dist ブランチのコミット>"
```

- 指すのは配布用ブランチ `dist` のコミット（`npm run release:dist` で作るビルド済みのブランチ）。
  - 中身：`dist/`・`tokens/`・LICENSE・README・配布用の package.json。
  - `prepare` も devDependencies（storybook・vite など）も入っていない。インストールでビルドは走らない。
- main を直接指した場合だけ、`prepare`（`scripts/prepare.mjs`）が devDependencies を入れて `dist/` を作る。
- lockfile の `resolved` は `git+ssh://` で始まる GitHub の URL として記録される（npm が `github:` の短縮形をこの形に直す）。SSH の鍵がなくても入る。npm が https（codeload）に切り替えるため（SSH を使えない状態で確認済み）。
- `transpilePackages` は不要。`dist/` はビルド済みの ESM で、JS から CSS を import しない。入れても害はない。
- コンポーネント（`@nature-fusion/design-system`）は先頭に `"use client"`。サーバーコンポーネントから import して描画してよい。
- `modeScript`・`tokens`・`tailwindTokens` など、サーバーで呼ぶものは `@nature-fusion/design-system/server` から import する（`"use client"` の入口から呼ぶと「Attempted to call modeScript() from the server」で落ちる）。関数の props（`onIndexChange` など）を渡すのはクライアントコンポーネントから。

`app/globals.css`：

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@import "@nature-fusion/design-system/styles.css" layer(components);
@import "@nature-fusion/design-system/tailwind.css";

@custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *));
```

- `layer(components)`：DS の CSS を Tailwind の components 層に入れる。ユーティリティ（`className="w-full"` など）が DS の CSS に勝つ（Tailwind 4.3.3 でコンパイルして確認済み）。
- `@theme inline { --font-sans: var(--font-geist-sans); … }` はそのまま。DS の部品も `--font-sans`（Geist）で描かれる。
- koon の `:root` / ダークのブロック（`--background` / `--foreground` / `color-scheme`）は §3 の #4・#5 で書き換える。`--background` / `--foreground` は §5 の手順7 まで残す。

## 3. `data-mode` への移行（書き換えるのは6か所）

DS の仕様：Mode = `data-mode="light|dark"`、Theme = `data-theme="base|moss|ocean"`。koon の `data-theme="light|dark"` は `data-mode` に移す。

**保証**：`@custom-variant dark` を `(&:where([data-mode="dark"], [data-mode="dark"] *))` に差し替えれば、既存の `dark:` 199 箇所はそのまま動く。

| # | 箇所 | 前 | 後 |
|---|---|---|---|
| 1 | 描画前スクリプト（`app/layout.tsx`） | `themeScript`（`data-theme` に書く） | `modeScript({ storageKey: 'nf-mode', legacyStorageKey: 'theme' })` |
| 2 | ThemeToggle（`components/ThemeToggle.tsx`） | `data-theme` を読み書き、キー `theme` | `<ModeToggle storageKey="nf-mode" legacyStorageKey="theme" />` |
| 3 | `@custom-variant dark`（`app/globals.css`） | `[data-theme="dark"]` | `[data-mode="dark"]` |
| 4 | ダークの変数のセレクタ（`app/globals.css`） | `:root[data-theme="dark"] { --background; --foreground; … }` | `:root[data-mode="dark"] { --background; --foreground; }`。`<html>` の `data-theme` は `moss` になるので、そのままでは当たらない（ダークでも文字 #171717・地が白） |
| 5 | `color-scheme` の行（`app/globals.css`） | `:root { color-scheme: light }` / ダークのブロックの `color-scheme: dark` | 2行とも削除。DS の CSS は `layer(components)` の中にあり、層の外の koon の `:root { color-scheme }` が常に勝つ。削除すると DS の `[data-mode]` の `color-scheme`（dark / light）が効く |
| 6 | localStorage の旧キー `theme` | — | `legacyStorageKey: 'theme'`：描画前スクリプトが旧キーも読み、ModeToggle が初回に `nf-mode` へ移して旧キーを消す |

`app/layout.tsx` の例：

```tsx
import { modeScript } from '@nature-fusion/design-system/server';

<html lang="ja" data-theme="moss" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
  <head>
    <script dangerouslySetInnerHTML={{ __html: modeScript({ storageKey: 'nf-mode', legacyStorageKey: 'theme' }) }} />
  </head>
```

ModeToggle のラベルは CSS で出し分け（`[data-mode="dark"]` のとき「ライト」、それ以外は「ダーク」）。現在の Mode を読むのはクリック時だけ。サーバーとクライアントで同じ HTML。

## 4. トークン名の一覧

- サイト：Guides → Tailwind で使う（名前・用途・Moss の light / dark の値）。
- 機械で読むなら：`dist/tailwind.css` の `@theme inline` ブロック（1つだけ）、または `tailwindTokens`（`src/tokens/tokens.ts`、export 済み）。
- 規則：`--nf-<group>-<name>` → `<utility>-nf-<name>`。色の組は `nf-<role>` / `nf-on-<role>`、角丸は `corner-` を省く。

| 種類 | 例 |
|---|---|
| 色 | `bg-nf-surface` `bg-nf-surface-container-low` `bg-nf-surface-container` `text-nf-on-surface` `text-nf-on-surface-variant` `border-nf-outline-variant` `border-nf-outline` `text-nf-primary` `outline-nf-focus-ring` `bg-nf-data`（グラフ・達成） `bg-nf-table-stripe`（ゼブラ） |
| 文字 | `text-nf-body-md`（14px / 1.6）`text-nf-body-sm`（12px）`text-nf-label-lg` `text-nf-title-lg`（16px）`text-nf-headline`（24px） |
| 余白 | `p-nf-component-xl`（16px）`gap-nf-component-m`（8px）`gap-nf-xs`（12px） |
| 高さ | `h-nf-control-s`（28px）`h-nf-control-m`（32px） |
| 角丸 | `rounded-nf-card`（8px）`rounded-nf-control`（6px）`rounded-nf-inner`（4px）`rounded-nf-full` |
| 影 | `shadow-nf-level0`（Panel）`shadow-nf-level2`（モーダル） |
| 幅 | `max-w-nf-grid`（1600px） |

### koon の zinc の対応先（役割ベース）

koon の components/ の使い方から、light / dark の組を役割ごとに1つのトークンへ。値 = Moss（light / dark）。

| koon（light / dark） | 役割 | DS | Moss の値 |
|---|---|---|---|
| `text-zinc-800` / `dark:text-zinc-200` | 項目名・強い本文（タスク名・数値） | `text-nf-on-surface` | #262626 / #F1F1F1 |
| `text-zinc-700` / `dark:text-zinc-300` | 本文・ボタンの文字・表の値 | `text-nf-on-surface` | 〃 |
| `text-zinc-500`（dark も同じ） | 日付・出典・件数・カード見出し・ヘッダーのリンク | `text-nf-on-surface-variant` | #6A6A6A / #B9B9B9 |
| `text-zinc-400`（dark も同じ） | 空の表示・薄い記号 | `text-nf-on-surface-variant`（zinc-400 は白地で 4.5:1 未満） | 〃 |
| `text-zinc-600` / `dark:text-zinc-400` | フィードの要約・格言の本文 | `text-nf-on-surface`（要約：R-008）/ 補足なら `text-nf-on-surface-variant` | — |
| `border-zinc-200` / `dark:border-zinc-800` | カードの枠・表の見出しの線 | `border-nf-outline-variant` | #D4D4D4 / #383C39 |
| `border-zinc-300` / `dark:border-zinc-700` | ボタン・select の枠 | `border-nf-outline` | #848484 / #9E9E9E |
| `border-zinc-300` / `dark:border-zinc-600` | 格言の左の線 | `border-nf-outline-variant` | #D4D4D4 / #383C39 |
| `bg-zinc-100` / `dark:bg-zinc-800` | プロパティのチップ・hover の面 | `bg-nf-surface-container` | #F1F1F1 / #383C39 |
| `bg-zinc-200` / `dark:bg-zinc-700` | 進捗のトラック | `bg-nf-surface-container` | 〃 |
| `bg-zinc-300` / `dark:bg-zinc-600` | 一部の達成 | `bg-nf-surface-container-high` | #D4D4D4 / #4F5350 |
| `bg-zinc-800` / `dark:bg-zinc-100` | 達成の塗り（HabitCard の棒） | `bg-nf-data` | #537346 / #84A777 |
| `bg-zinc-800` / `dark:bg-zinc-100` | 選択中（タブ・切り替えボタン） | `bg-nf-primary text-nf-on-primary`（無彩色にしたいなら `bg-nf-secondary text-nf-on-secondary`） | #3A5A2F / #9FC390 |
| `divide-zinc-100` / `dark:divide-zinc-800` | 行の区切り | `divide-nf-outline-variant` | #D4D4D4 / #383C39 |
| `bg-white` / `dark:bg-zinc-900` | カード | `bg-nf-surface`（または `<Panel>`） | #FFFFFF / #232724 |
| `bg-zinc-50` / `dark:bg-black` | ページの地 | `bg-nf-surface-container-low` | #F9F9F9 / #141614 |
| `text-black` / `dark:text-zinc-50` | ページの見出し | `text-nf-on-surface` | #262626 / #F1F1F1 |
| `text-blue-600` / `dark:text-blue-400` | 外部リンク | `text-nf-primary underline`（R-009） | #3A5A2F / #9FC390 |
| `bg-red-100 text-red-700` / `dark:…` | 期限切れ | `<Badge tone="error">` | — |
| `bg-amber-50 text-amber-700` / `dark:…` | 注意 | `bg-nf-warning-container text-nf-on-warning-container` | — |

置き換えた箇所では `dark:` の対は消す（トークンが Mode に追従する）。

### Tailwind で使うときの注意

- `dist/tailwind.css` の `@theme inline` は1ブロックに保つ（DS の仕様）。名前の検証はこの1ブロック、または `/server` の `tailwindTokens` を読む。
- **負の値のユーティリティは生成される**。Tailwind 4.3.3 でコンパイルして確かめた（`-mx-nf-component-s` → `margin-inline: calc(var(--nf-space-component-s) * -1)`）。koon のビルド済みの CSS にも `.-mx-nf-4xs` が出ている。
  - 出ないように見えるときは、クラス名を文字列の組み立てで作っていて、Tailwind が見つけられていないことが多い。クラス名をそのまま書く。
  - `style={{ marginInline: 'calc(var(--nf-space-component-s) * -1)' }}` も可。
- **存在しない `nf-` のクラス**（例 `py-nf-component-4xs`）は、エラーにならずに何も出ない。
  - 使っている `nf-` のクラスを集めて、`tailwindTokens` と突き合わせて検出する。スクリプトの例はサイトの Guides → Tailwind で使う「注意」にある（`node scripts/check-nf-classes.mjs app components`。見つからない名前があると終了コード 1）。

## 5. 置き換えの順番（提案）

1. **依存と CSS の追加（§2）と `data-mode` への移行（§3 の6か所）を1回で行う。**
   - 分けられない：koon の今の themeScript は `<html data-theme>` を light / dark で上書きするので、移行前に `data-theme="moss"` を付けても moss は効かない。
   - §3 の6か所をすべて書き換える。#4（`:root[data-mode="dark"]` へ）と #5（`color-scheme` の行の削除）が抜けると、ダークで body の文字・地・スクロールバーがライトのままになる。
   - 書き換え後：`color-scheme`（スクロールバー・フォーム部品の地色）は DS の `[data-mode]` から決まる。`--background` / `--foreground` は koon の値のまま。
   - この段階で変わらないもの：`dark:` 199 箇所と zinc の色（`nf-` は足すだけ）。
2. ヘッダーを `AppHeader` + `AppHeaderLink` + `ModeToggle` に（全ページ共通。R-023）。
3. ページの地とカードの枠：`bg-zinc-50 dark:bg-black` → `bg-nf-surface-container-low`、ViewCard の `card` → `<Panel>`。
4. `SortableGrid` → `<DashboardGrid storageKey="koon-dashboard:card-order">`（`width` → `span`）。保存済みの並びはキーを同じにすれば引き継ぐ。
5. 部品ごとに置き換え：CardPager の `PagerBar` → `<Pager>`、`daysBadge` → `<Badge>`、`ShownProperties` → `<Tag>`、table ビュー → `<Table>`、MetaLine / ChecklistItems → `<MetaLine>` / `<ChecklistItem>`、HabitCard の月カレンダー → `<DateGrid>`、日次バー → `<BarChart>`、達成率 → `<Stat>`。
6. 残りの zinc を §4 の表で置き換え、`dark:` の対を消す。
7. `globals.css` の `--background` / `--foreground`（`:root` と `:root[data-mode="dark"]`）と、それを使う `body` の指定を消す（地と文字は `bg-nf-surface-container-low` / `text-nf-on-surface`）。koon の `@theme inline` の `--color-background` / `--color-foreground` も消す。

koon に残すもの：ViewCard の出し分け、HabitCard 全体の組み立て、ViewSettingsBuilder、Modal の配線、NoteView の Markdown の配線（本文の見た目は `.nf-prose` / `<Prose>` を使える）。

## 6. 対応する R-xxx

| R | 内容 | DS での答え |
|---|---|---|
| R-001 | 上段カードの高さが揃って間延び | DashboardGrid：高さ = 中身なり（4px 刻みの行で詰める） |
| R-002 | 「予定タスク」が空でも全幅の帯 | Panel の `empty`：空のときは見出しの行に1行（Panel の高さ = 1行） |
| R-003 / R-024 | 最下段に1枚だけ取り残される | DashboardGrid：`grid-auto-flow: dense` で後ろの小さい区画が隙間に入る |
| R-004 | 幅 1024px 固定 | Moss の Grid：最大 1600px、1 / 2 / 3 / 6 列 |
| R-006 | 「2026-W31」が2回 | Pager のラベルと Panel の見出しを分ける（本文の見出しは Prose で小さく） |
| R-007 | 優先度が伝わらない | Panel の `emphasis`：primary（緑の線・濃い枠・大きい見出し）/ default / quiet |
| R-008 | フィードの要約が小さい灰色 | 要約は本文の大きさ・色（`text-nf-body-md text-nf-on-surface`）、メタだけ MetaLine で小さく控えめな色 |
| R-009 | リンクの青だけ浮く | リンク = アクセントと同じ苔の緑＋下線 |
| R-023 | テーマ切り替えを全ページに | AppHeader の `tools` に ModeToggle（共通ヘッダー） |

デモ「苔庭の手帳」で R-001〜003・007〜009 の答えを並べて確認できる。

## 7. トークン名の移行（Dimension）

Spacing と Size を Dimension にまとめ、CSS 変数の名前を変えた（サイト：Style → Dimension、Guides → Tailwind で使う「名前の移行」）。

- 値は変わらない。名前だけが変わる。
- Tailwind のクラス名は変わらない（`p-nf-m`・`p-nf-component-s`・`h-nf-control-m` のまま。参照先の変数だけが新しくなる）。
- 旧い CSS 変数は別名として残す（新しい名前と同じ値を、同じブロックに出す）。削除する版は[変更履歴](/principles/changelog)の「削除」に書く。
- 半透明の帯のぼかしは §10（Material）。
- koon の Tailwind のクラス（`p-nf-component-xl`・`gap-nf-xs`・`h-nf-control-m` など）は、そのまま使える。

koon で旧い CSS 変数を直接書いている変数は2つ。別名が効くので、直さなくても動く。直すなら：

| 旧い名前 | 新しい名前 |
|---|---|
| `--nf-spacing-component-s` | `--nf-space-component-s` |
| `--nf-spacing-component-m` | `--nf-space-component-m` |

全表はサイトの Guides → Tailwind で使う「名前の移行（Dimension）」。

## 8. Moss の文字とサイズの段

- 既存の段（`body-md`・`body-sm`・`title-lg` など）の値は変えていない。この変更だけを比べたとき、koon の見た目は変わらない（トップ・/views・/dev × light / dark × 1440 / 375px の12枚が変更前と完全に一致）。
- 0.3.0 全体では差がある：アイコンの描き直し（§11）で全画面、`/dev` の一覧の行が増える（文字 12→18段、余白 19→25段）、Elevation の影（§9）。
- 段を足しただけ。使うかは任意。
- Moss にしかない段は、ほかの Theme では隣の段と同じ値（Tailwind の名前が未定義にならない）。

| 足した段 | Moss（大きさ / 行間 / 太さ） | ほかの Theme | 用途の例 |
|---|---|---|---|
| `text-nf-display-xl` | 48（SP・tablet）/ 64（pc）/ 1.2 / 700 | = `display-lg` | 特大の題 |
| `text-nf-headline-sm` | 20 / 1.3 / 600 | = `headline` | 小さいページ見出し |
| `text-nf-title-xl` | 18 / 1.3 / 700 | = `title-lg` | 大きいセクション見出し・大きな数値 |
| `text-nf-title-sm` | 15 / 1.45 / 600 | = `title-md` | Panel の見出し |
| `text-nf-body-xs` | 11 / 1.45 / 400 | = `body-sm` | グラフの目盛り・表の注記 |
| `text-nf-label-xs` | 11 / 1.3 / 500 | = `label-sm` | 件数のバッジ・凡例 |
| `h-nf-control-xs` | 24px | = `control-s` | 密な行のアイコンボタン |
| `h-nf-control-l` | 40px | = `control-m` | 検索欄・主な操作 |
| `size-nf-icon-xs` / `-s` / `-m` / `-l` | 12 / 14 / 16 / 20px | 16 / 16 / 20 / 24px | アイコンの大きさ |

## 9. 動きの値

- Moss の動きの値のうち、時間・距離・緩急は変えていない。影は変えた：`--nf-elevation-level1`・`-level2` と `--nf-motion-*-from` / `-to`（影）。
- koon（Moss）：トップ・/views・/dev は変化なし（影 = level0）。ノートのモーダル（level2）は影が右へ 4px・上へ 1px ずれる。

| トークン | Theme | 前 | 後 |
|---|---|---|---|
| `--nf-elevation-level1` | Moss | `0 2px 8px` | `1px 2px 8px` |
| `--nf-elevation-level2` | Moss | `0 8px 32px` | `4px 7px 32px` |
| `--nf-motion-*-from` / `-to`（影） | Moss | 上の Elevation と同じ変化 | |
| `--nf-motion-surface-easing` | Ocean | `out-buoyant`（`cubic-bezier(0.3, 1.6, 0.5, 1)`） | `spring-buoyant`（`linear()` のスプリングの近似。`linear()` のないブラウザは `out-buoyant`） |

- 足したもの（使うかは任意）：`--nf-ref-easing-spring-buoyant`、`src/motion` の `useAnchorLanding`・`startViewTransition` など（サイト：Styles → Motion → 遷移のパターン）。
- Moss の動きの値（参考）：`shimmer` 100ms、`surface` 150ms・2px、`swell` 200ms・8px、`settle` 100ms・2px、`current` 150ms。緩急は Base と同じ（`out`・`in`・`in-out`）。`current` だけ `out-friction`（V5-05。下）。

### V5-05：Moss の `current` = 摩擦

| トークン | Theme | 前 | 後 |
|---|---|---|---|
| `--nf-motion-current-easing` | Moss | `in-out`（`cubic-bezier(0.4, 0, 0.2, 1)`） | `out-friction`（`cubic-bezier(0.33, 0.67, 0.67, 1)`。一定の減速） |

- 足したもの：`--nf-ref-easing-out-friction`。
- `--nf-motion-current-easing` を読むもの：Tabs のインジケーター、Accordion（矢印・高さ）、Switch（つまみ・色）、Select の矢印、Toast（重なりの位置・高さ・領域の位置・中身の不透明度）、Carousel の送り、Komorebi の dark のちらつき（`effects.css`）。
- koon で今変わる所：`HabitCard` の `Tabs`（今日・推移・タスク別）のインジケーター。時間は 150ms のまま、動き出しが速くなり、一定の割合で遅くなって止まる。終わりの位置・幅は同じ。
- koon が使うと動きが変わる部品（今は使っていない）：Switch・Toast・Select・Accordion・Carousel。どれも時間は 150ms のまま、行き過ぎない。Moss で Accordion の開閉・Toast の重なりを 1/10 の速さで見て、途中の形が崩れないことを確かめた。
- 変わらない所：koon の自前の CSS（`nf-motion` を使っていない）。koon の使う AppHeader・Panel・Pager・DateGrid（`current` を使っていない）。`prefers-reduced-motion` では `current` = 0ms のまま。
- koon の側の作業：なし。

## 10. 素材（Material）と情景の色

- 素材のトークン `--nf-material-*`（サイト：Style → Material）。使ってよいのは操作の層（ヘッダー・ダイアログ・シート・Toast・ポップオーバー）だけ。カード・Panel・表・ページの地には使わない。
- AppHeader の既定は変えていない（`sticky` でも不透明の `surface-container-low`）。この変更だけを比べたとき、koon の見た目は変わらない（トップ・/views・/dev × light / dark × 1440 / 375px の12枚が変更前と完全に一致）。
- 素材にするかは任意。`<AppHeader sticky material …>` で、帯が半透明（Moss：面 92%）＋背後のぼかし 8px＋光の来る側の 1px の明るい縁になる。
- koon の自前のモーダル（`components/Modal.tsx` の `::backdrop`）に DS の幕と同じぼかしを入れるなら：`backdrop:backdrop-blur-[var(--nf-material-scrim-blur)]`（Moss 4px）。`--nf-material-*` の Tailwind の名前は出していない。

| トークン | Moss（light / dark） | 用途 |
|---|---|---|
| `--nf-material-blur` | 8px | 帯の背後のぼかし |
| `--nf-material-opacity` | 92% | 帯の面（`surface`）の割合 |
| `--nf-material-edge` | 内側 1px（27deg）。白 / `surface-on-fill` 14% | 光の縁（`box-shadow`） |
| `--nf-material-scrim-blur` | 4px | モーダルの幕の背後のぼかし |

- 名前の移行：`--nf-component-header-blur` → `--nf-material-blur`（別名として残す）。koon は旧い名前を使っていない。Moss の値は 12px → 8px。
- 情景の色 `--nf-color-scene-*` はサイトのトップと Theme のページの絵の専用。koon では使わない。

## 11. アイコンの見た目

全アイコンを 24 グリッドで描き直した。線は画面の px で固定（縮めても細らない）。0.3.0 の比較では、koon の全画面に差が出る（ModeToggle ほか）。koon が使うものだけ：

| 部品 | 前 | 後 |
|---|---|---|
| ModeToggle の太陽・月 | 線 1.5。太陽の円 半径 4.5 相当。月は細い三日月 | 線 1.5。太陽の円 半径 4・光の線を外へ。月は口の広い三日月 |
| Checklist の check | 線 2 | 線 2（semibold）。形は同じ位置 |
| Pager の矢印 | 線 1.75（16）/ 約 2.2（20） | 1.5 |

## 12. 部品のトークン（component の層）

部品だけの寸法をトークンにした（`--nf-<部品>-*`）。値は変わらない。

- 参照を変えた部品（koon で使うもの）：DateGrid（記録のない日の点線の輪 = `--nf-date-grid-ring-width` 1.5px）、Table（行見出しの最小幅 = `--nf-table-row-header-min-width` 6em）
- CSS を変えていない部品：AppHeader・Panel・Checklist・Pager・ModeToggle
- koon の側の作業：なし
- 新しく使えるもの：ビューの切り替え = `TabsList`（`value` / `onValueChange`）、削除の確認 = `ConfirmDialog`（`confirm()` の置き換え）。Components の Tabs・Dialog のページ
- 新しく使えるもの：アイコンだけのボタンの補足 = `Tooltip`・`TooltipGroup`、すぐ反映する設定 = `Switch`、複数行の入力 = `Textarea`（`autoResize`・`showCount`）。Components の各ページ（Moss の見本あり）
- 新しく使えるもの：予定の印つきの月の表・日／期間の選択 = `Calendar`（記録の達成は今までどおり DateGrid。使い分けは Calendar・Date Grid のページ）
- 新しく使えるもの：表の行の詳細 = `Sheet`（SP は下から半分・全体の2段、PC は右から。中断する確認は今までどおり `ConfirmDialog`）。Components の Sheet のページ（Moss の見本：行 → 詳細）
- 見た目が変わる：Moss の `error` を錆の赤（hue 40）に。koon では `Badge tone="error"`（ViewCard の「今日」）だけ：light 地 `#FFECEE`→`#FFEDEA`・文字 `#52001E`→`#4E0D05`、dark 地 `#6E1D34`→`#69241C`・文字 `#FFECEE`→`#FFEDEA`。koon の側の作業：なし
- 新しく使えるもの：読み込みの失敗 = `EmptyState tone="error" onRetry`、全体の知らせ = `Banner`（同期の停止など）、区画の知らせ = `Alert`。Components の Alert・Banner、Empty State のページ
- 新しく使えるもの：操作の結果 = `toast()`（記録した → 取り消す）。`ToastProvider` をアプリの根元（`NatureTheme` の内側）に1つ。Components の Toast のページ

## 13. Moss の余白の下限（V3-08）

Moss で詰めてよい最小の値を決め、下回る所を直した（Moss の Theme のページ「Moss の密度の下限」）。koon の側の作業：なし。

| 部品・トークン | koon の使い所 | 変わり方 |
|---|---|---|
| `--nf-grid-gutter`（SP） | `app/page.tsx` の DashboardGrid | Panel の間 8 → 12px |
| `--nf-color-outline-variant`（dark） | Panel の枠・表の線など全体 | `#383C39` → `#4F5350` |
| DateGrid | `HabitCard`（推移） | 行の間 4 → 6px（5行で高さ +10px）。`part` の塗り 28 → 18%。凡例の行 4 → 6px・項目の間 8 → 12px |
| BarChart | `HabitCard`（推移の縦棒） | 棒の間 2 → 4px |
| ActivityGrid | `HabitCard`（直近の週） | light だけ、塗っていない部分・0 の段 `surface-container` → `surface-container-high`。dark は変わらない |
| AppHeader | `PageHeader` | SP の題の行 → ナビの行 4 → 8px |
| Stat `size="s"` | `HabitCard` の Summary | 折り返したときだけ、ラベル → 値 0 → 4px |
| Panel `emphasis="quiet"` | 「控えめ」の区画（`_view.md` の emphasis） | 枠なし → 上下に細線（`outline-variant`）・角丸 0。左右の余白 6 → 12px |
| Panel の空（`emptyLayout="inline"`） | 「予定タスク」など中身のない区画 | 上下の余白 8 → 12px（D2 にそろえる） |
| Stat（m）・Panel の actions・DashboardGrid の取っ手 | ― | koon の今の使い方では変わらない（取っ手が変わるのは `editing` の並び替え中だけ） |

## 14. SP の当たり判定（V3-09）

タッチの端末（`pointer: coarse`）だけ、操作要素の当たり判定を 44 × 44px にした。PC は変わらない。koon の側の作業：なし。

| 部品 | koon の使い所 | 375px・タッチで変わること |
|---|---|---|
| AppHeader | `PageHeader` | リンク・道具に 44px の見えない範囲。題の行 → ナビの行 8 → 16px、ナビが折り返したときの行の間 4 → 16px、道具の間 6 → 16px |
| Pager | `CardPager`・`HabitCard` | 前後のボタンに 44px の見えない範囲。選択欄は要素の高さ 44px（枠は 28px のまま）で、Pager の行が 16px 高くなる。前後と選択欄の間 4 → 8px（狭い Panel では選択欄の文字が早めに「…」になる） |
| DateGrid（`onPickDay`） | `HabitCard` のカレンダー | 押せる DateGrid だけ、日の行の高さ 30 → 44px（Calendar と同じ。5行で +70px、6行で +84px（koon の sample-db、375px・タッチでの実測は +80px）。押せない DateGrid は変わらない）。押せる日の当たり = 自分のマス全体（行の中に収まる）。印は 24px のまま。凡例の「これから」は「数字だけ＝これからの日」 |
| Button・ModeToggle・Tabs | 更新・モード・ビューの切り替え | 見えない範囲だけ。見た目は変わらない（Tabs は前から 44px） |
| Link・Prose（文中のリンク） | NoteView・Checklist の中のリンク | リンクの箱を上下に広げる。リンクを含む項目の行 = 27px 以上 |
| Panel の actions | 「予定を見る」など | 44px の見えない範囲。行の高さは変わらない |
| Header | 使っていない | ドロワーの閉じるボタンがアイコン＋文字に（koon への影響なし） |

- 確かめ方：koon のコピーに入れて 375px・タッチで撮って比べた。ホーム（習慣のカードは「今日」）の高さ +60px（AppHeader・Pager の行）。「推移」のカレンダーは 5行の月で +70px、6行の月で +84px（DateGrid の行。koon が dist b0cbdec で測った実測は +80px）

## 15. dist ce4572a → aff50a4 で koon に効く変更（2026-12-11）

koon が今入れている dist ce4572a（main 84e59b2）から aff50a4（main 600ae13）までに、Moss と共通の部品で値が変わったもの。koon が dist を宣言ごとに比べて見つけ、こちらで元のコミットを確かめた。Ocean・Mist だけの変更は koon で使っていないので省く。

| # | 部品 | 前 → 後 | 意図 | 元のコミット |
|---|---|---|---|---|
| 1 | Panel `emphasis="quiet"` | `padding-inline: var(--nf-space-component-l)` を消し、枠のある Panel と同じ余白に（Moss で左右 12 → 16px） | 仕様の変更。同じ列で、quiet の文字を上下の枠のある Panel の中身にそろえる（審査員の指摘） | e8adb10 |
| 2 | Pager | `.nf-pager` の `flex-wrap` nowrap → wrap。`.nf-pager__select` の `display` inline-flex → inline-grid、`flex` 0 auto → none | 仕様の変更。320px で子が折り返せるように | 457dc8f・b86441a |
| 3 | BarChart | 行の列 `minmax(3em,auto) 1fr minmax(3em,auto)` → `fit-content(40%) 1fr minmax(3em,auto)`。`.nf-bar-chart__value` の `white-space: nowrap` → `min-width: 0` | 仕様の変更。長いラベル・値でもはみ出さない（Stress の見本） | b86441a |
| 4 | Badge・Tag | `display` inline-flex → inline-grid | 仕様の変更。長い文字で折り返せるように（Stress の見本） | b86441a |
| 5 | DashboardGrid（並べ替えの最中） | 操作の帯を、カードの上に重ねる位置から、各項目の枠の上に足した帯の右上へ（項目が帯のぶん高くなる）。`.nf-dashboard-grid__step` の塗り（`surface-fill`）を消した | 仕様の変更。帯がカードの題の行（actions）と1つ上の項目を隠さないように | 6e4eff8 |
| 6 | Header | `--nf-header-menu-button-min-width` 8.5em → 7.75em | 仕様の変更（Mist の作り直しのとき、全 Theme 共通）。koon は Header を使っていない | 57c022d |
| 7 | Button（`size` m・s） | `padding` の上下に clamp を足した | 仕様の変更。ラベルが折り返したときの上下の余白。1行なら高さは変わらない | b86441a |

値が同じで、koon の見た目が変わらないもの：
- `1px solid` → `var(--nf-size-line-surface|rule) solid`（Moss は 1px）
- Moss の `--nf-typescale-headline-size`（全幅で 24px のまま）
- `:hover` を `@media (hover: hover)` の中へ移した（タッチ端末でホバーが残らない）

koon の側の作業：1 と 5 は見た目が変わるので、入れたあとにダッシュボードと設定（Panel の控えめ）で確かめる。

これからの連絡では、「koon に効く変更」を、koon が今入れている dist からの差で書く（前回の公開からの差だけにしない）。

## 16. dist aff50a4 → fa0c3c3 で koon に効く変更（2026-12-11）

ISSUES の片付け（R-1211b）の公開。koon が今入れている dist ce4572a からは、15 節の変更に続けて次が効く。Ocean・Mist だけの変更は省く。

| # | 部品 | 前 → 後 | 意図 |
|---|---|---|---|
| 1 | Calendar `eventDisplay="count"` | `--nf-calendar-count-size` 0.5625rem → 0.6875rem（11px）。丸に収まらないときは点で出す（Moss の 28px の丸では常に点） | 件数を読める大きさにする。koon は `count` を使っていないので見た目は変わらない |
| 2 | Calendar（点・件数のある月） | 全部の日の数字を上げて、行の上端をそろえる（点 0.1em、件数 0.3em） | 点のある日とない日で数字の高さがずれないように |
| 3 | `CalendarLabels` | `legend`（既定「凡例」）を足した | 凡例の一覧の名前を差し替えられるように。追加だけ |
| 4 | Card `plain` の hover | 画像に重ねる色 8% → 12% | 写真の上でも hover が分かるように |
| 5 | Header `variant="standard"`（Moss） | メニュー・閉じるボタンの高さ 48px → 28px（`--nf-size-menu-button`、押せる範囲は 48 × 48px のまま）。344px 未満の箱ではラベル付きのボタンがアイコンだけ | actions の s のボタンと高さをそろえる。koon は Header を使っていない |
| 6 | Accordion | trigger・panel に `margin-inline: -space-component-s`。trigger の角 = `corner-s` | 字を周りの本文の列にそろえる。koon は Accordion を使っていない |
| 7 | アイコン | `PauseIcon`・`PlayIcon` を足した（47 個に） | 追加だけ。既にある名前は変わらない |

値が同じで、koon の見た目が変わらないもの：Header の枠の太さ `1px` → `--nf-size-line-surface`（Moss は 1px）。

koon の側の作業：4 は Card の hover を使う画面で確かめる。ほかは koon で使っていないか、追加だけ。

## 17. dist fa0c3c3 → 18db1a8 で koon に効く変更（2026-12-11）

koon の見た目が変わる変更はない。

- Effect `DeepWater` を `Shinkai`（深海）に改名した。`DeepWater`・`DeepWaterProps`・`DeepWaterPattern`・`.nf-deep-water` は非推奨の別名として残る。既定の `pattern` は `deep` から `melt` に変わった。koon は使っていない
- `effectColorRoles` に `secondary-container`・`surface-container-low` を足した。追加だけ
- サイトのヘッダーの検索ボタンの面（サイトだけの変更）

## 18. dist ce4572a → 18db1a8 の DOM（構造）の変更（2026-12-12）

15〜17 節は CSS の値の変更だけを書いた。CSS の差分では見えない DOM の変更をここに分けて書く（koon の指摘）。koon が使う部品を先に置く。

### koon が使う部品

| # | 部品 | 前 → 後 | koon への影響 | 元のコミット |
|---|---|---|---|---|
| 1 | Pager（`resetLabel` を渡したとき） | 子の順 `‹ → 選ぶ → › → 最新へ → extra` から `最新へ → ‹ → 選ぶ → › → extra` に（`.nf-pager__reset` を ‹ の前へ。› が行の終わりに来る）。タッチの余白も `margin-inline-start` → `margin-inline-end` | 見た目が変わる。koon は3か所すべてで `resetLabel` を渡している。Tab の順も変わる | b0e3815 |
| 2 | Badge | 子を `<span class="nf-badge__text" title="…">` で包んだ（`children` が文字か数のときは `title` に同じ文字）。15 節 4 の inline-grid と組み合わせて、長い文字は省略記号で切れる | 1行に収まる文字なら見た目は同じ。koon の CSS で `.nf-badge` の直下の文字を前提にした指定があれば `.nf-badge__text` に移す。koon は2か所で使う | b86441a |
| 3 | Tag | `.nf-tag__label`・`.nf-tag__value` に `title` を足した（文字か数のとき） | DOM の要素は増えない | b86441a |
| 4 | BarChart | `.nf-bar-chart__row-label` に `title` を足した | DOM の要素は増えない | b86441a |
| 5 | TextField・Textarea・Select・Checkbox のエラー | `.nf-field__error` の先頭に `ErrorIcon`（`.nf-field__error-icon`、16px）を足した | エラーを出す画面で文字の前にアイコンが付く | — |
| 6 | Dialog | 題に `id` を付けた。本文がスクロールするときだけ `.nf-dialog__body` に `tabIndex=0`・`role="region"`・`aria-labelledby`（題）を付ける | スクロールしない本文では変わらない | — |
| 7 | Calendar | `legend` を渡したときだけ、表の後に `<ul class="nf-calendar__legend">` を出す | 渡さなければ変わらない | — |
| 8 | DashboardGrid（並べ替えの最中） | 各項目に `data-lane` を付ける（15 節 5 の帯の位置を決める） | 並べ替えの最中だけ | 6e4eff8 |

### koon が使っていない部品

- SectionHeading：眉・題・リードを `<div class="nf-section-heading__text">` で包んだ
- Header・Footer：`variant="moss"` を足し、Moss の既定にした（構造が別の作り）
- Sheet：題が3行で切れたら `title` に全文
- Alert ほかの色のアイコン：`data-tone-icon` を足した

### 値の変更（15 節に入っていなかったもの）

- `--nf-calendar-dot-size`：4px（ref-dimension-4）→ 5px。koon は未使用で影響なし（koon の確認）
- `--nf-header-menu-button-min-width` 8.5em → 7.75em は 15 節 6

koon の側の作業：1 は入れたあとに3か所の Pager の並びと Tab の順を確かめる。2 は koon の CSS に `.nf-badge` の中の文字を指す指定がないかを確かめる。

これからの連絡では、CSS の値の変更と DOM の変更を分けて書く。

## 19. dist 18db1a8 → 421caff で koon に効く変更（2026-12-13）

koon の見た目が変わる変更はない。CSS の値と DOM の変更を分けて書く。

### CSS の値の変更

- Navigation：`aria-current="true"`（子が現在のページの親）を太字にする指定を足した。バーでは 3px の線も。子の項目（`.nf-navigation__sublist`）の指定を足した。`items` を渡さなければ効かない
- Header：`menuIcon="horizon"` の指定を足した。メニューボタンを隠す条件が `:not([data-menu='always'])` → `:not([data-menu])` に（`menu="both"` を足したため）。koon は Header を使っていない
- Ocean：部分の light（`[data-mode="light"]`）のトークンを足した。Ocean の中だけで効く
- Utakata（`tide`・`flow`）・Footer（`scenePlacement="floor"`）の指定を足した。koon は使っていない

### DOM の変更

- Navigation：`items` に子があれば、ドロワー・全画面のメニューで親の `<li>` の中に `<ul class="nf-navigation__sublist">` を出す。子が現在のページなら、親のリンクに `aria-current="true"`。渡さなければ DOM は変わらない
- Header：`drawerActions` の中で設定の部品（Switch・チェックボックス・ラジオ・セレクト）を押してもメニューを閉じない
- Utakata：`flow` のとき、語を `.nf-utakata__copy` の並びで包む
- Footer の stage：`scenePlacement="floor"` のとき、`scene` を帯の後ろの `.nf-footer__floor` に出す

### 追加だけ

- Shinkai の `glints`、Utakata の `tide`・`tideDuration`・`flow`・`flowSpeed`、Footer の `scenePlacement`、Header の `menu="both"`・`menuIcon`、`NavigationItem` の `items`、`tokens.ts` の `themeScopeModes`・`themeScopeTokens`

koon の側の作業：なし。

## 20. dist 421caff → 95e53b6 で koon に効く変更（2026-12-15）

koon の見た目が変わる変更はない。

### DOM の変更

- Table：スクロールする枠（`role="region"`）の名前を、`aria-label` ではなく `aria-labelledby` で caption から取るようにした。caption に表ごとの id（`useId`）が付く。koon の ViewCard の `caption="一覧" hideCaption` では、名前は「一覧」のまま。caption が要素でも、枠に名前が付く。表がはみ出さないときに枠にならないのは前と同じ

### CSS の値の変更

- なし

koon の側の作業：なし（koon に枠の属性を見るテストはない）。

## 21. dist 95e53b6 → 3a12993 で koon に効く変更（2026-12-18）

koon の見た目が変わる変更はない。

### 追加の名前

- `.nf-page-title` に `data-kind="doc"` を足した。資料（手引き・ドキュメントの章や記事の一覧、記事）の見出しに使う。大きさは `data-kind="detail"` と同じ（PC で display-md）。koon は `.nf-page-title` を使っていない

### CSS の値の変更

- なし

### サイトだけの変更

- Table のページの見本で、ボタンと表の間隔を `--nf-space-2xs` にした。パッケージの部品は変わらない

koon の側の作業：なし。

## 22. dist 3a12993 → e8ce825 で koon に効く変更（2026-12-22）

ふだんの表示で koon の見た目が変わる変更はない。変わるのは、強制カラー（Windows のハイコントラスト）のときと、`sticky` の Table だけ。

### CSS の変更

- 強制カラーのときだけ効く規則を足した（`@media (forced-colors: active)`）
  - Pager：使えない端の矢印を `GrayText` にする。koon の CardPager と HabitCard の Pager に効く
  - Checkbox のチェック、押された Button・ToggleButton：システムの選択色（`Highlight`）で塗る
- Table：`sticky` の表に `scroll-padding-top` を足した。キーボードでフォーカスした行が、固定の見出しの下に隠れない。koon は `sticky` の Table を使っていない

### CSS の値の変更

- なし（トークンの値は変わらない）

koon の側の作業：なし。

## 23. dist e8ce825 → ba383a7 で koon に効く変更（2026-12-24）

koon の見た目と動きが変わる変更はない。変わったファイルは `dist/index.js` だけ。

- Footer（Ocean の `stage`）：画面を回したときに出ていた ResizeObserver の警告を直した。koon は Footer を使っていない

### CSS の値の変更

- なし（トークンの値は変わらない）

koon の側の作業：なし。

## 24. dist ba383a7 → 02d9ac8 で koon に効く変更（2026-12-26）

ふだんの表示で koon の見た目が変わる変更はない。変わるのは、キーボードで移動したときのスクロールの位置と、強制カラー（Windows のハイコントラスト）のときだけ。

### CSS の変更

- キーボードのフォーカスがある間だけ `scroll-margin-block`（`--nf-space-component-s`）が付く。フォーカスの輪が画面の端で欠けない
  - koon では Button、Pager のボタンと選択欄、チェックの欄、Prose のリンクに効く
  - 詳細度は 0。koon の側で `scroll-margin` を指定していれば、その値になる
- 強制カラーのときだけ、Empty State のアイコンを文字と同じ色（`CanvasText`）で描く
- Table の `sticky`：見出しにキーボードのフォーカスがある間は `scroll-padding-top` を 0 にする。koon は `sticky` の Table を使っていない

### JavaScript の変更

- Calendar の `dayId`、Textarea、ErrorSummary、`motionScript`・`MotionPreference`、`webglField`・Shinkai。koon はどれも使っていない

### CSS の値の変更

- なし（トークンの値は変わらない）

koon の側の作業：なし。

## 25. dist 02d9ac8 → 93a9f8a で koon に効く変更（2026-12-26）

なし。変わったのは、型定義にある Header の `skipTo` の説明文 1 行だけ。CSS・JavaScript・トークンは同じ。

koon の側の作業：なし。

## 26. dist 93a9f8a → ea78540 で koon に効く変更（2026-12-27）

なし。変わったのは Header だけで、koon は Header を使っていない（使っているのは App Header）。CSS・トークンは同じ。

- Header：メニューからページ内リンク（`#id`）を選ぶと、フォーカスが行き先（`section` などは中の見出し）へ移り、次の Tab はそこから続く。Esc・閉じるボタン・別のページへのリンクは前と同じ

koon の側の作業：なし。

## 27. dist ea78540 → 9d135cf で koon に効く変更（2026-12-27）

なし。変わったのは Select だけで、koon は Select を使っていない（Pager の選択欄はブラウザ標準の `select`）。トークンの値は同じ。

- Select：一覧の高さから枠と余白を引き、位置を画面に固定した（`position: fixed`）。矢印キーで移った選択肢が切れず、ページも動かない

koon の側の作業：なし。
