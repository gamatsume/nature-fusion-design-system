---
name: nf-inspection
description: Nature Fusion Design System の検査役のチェック手順。作られたコンポーネントが Style（トークン）に合っているか、アクセシビリティが OK か、指示通りかを判定する。編集はしない。
---

# 検査（検査役）

ファイルは編集しない。チェックし、指摘を返す。

## 1. 指示通りか

- 指揮官の指示書の項目を1つずつ照合する。未対応・余計な変更を挙げる。
- `git diff` で変更範囲を確認する。

## 2. Style 適合

- CSS に生の値がないか

  ```bash
  grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|[0-9]+px' src/components/**/*.css
  ```

  許容：nf-build の「例外」と同じ（1px / 2px の線、outline-offset、アイコンサイズ、高さ 36 / 44 / 48 / 56px）
- `npm run check:private` が 0 件か（ローカルの絶対パス・メールアドレス・キー）
- `npm run check:pages` が通るか（全ページ・デモを描画して実行時エラーがない）
- `npm run check:devtools-excluded` が通るか（本番ビルドに `site/src/devtools` が含まれない）
- `npm run check:theme-nesting` が通るか（全 Theme × Mode × 入れ子の計算値。ローカルの Chrome が必要）
- `--nf-ref-*` を直接使っていないか
- 文字はタイプスケール（`--nf-typescale-*`）、余白は `--nf-space-component-*`、角丸は `--nf-shape-*`
- ドキュメントの記述とコードの値が一致しているか

## 3. アクセシビリティ（WCAG 2.2 AA）

### 自動（axe）

ドキュメントサイトの各ページで、ブラウザの JavaScript 実行から（`<repo>` はリポジトリの絶対パス。`pwd` で確認）:

```js
const axe = (await import('/@fs/<repo>/node_modules/axe-core/axe.min.js')).default ?? window.axe;
const r = await axe.run(document.querySelector('main'), { runOnly: ['wcag2a','wcag2aa','wcag21aa','wcag22aa'] });
r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes[0].html.slice(0, 120) }));
```

ライト / ダークの両方で実行する。

### 手動

| 項目 | 基準 |
|---|---|
| キーボード | Tab で到達、Enter / Space / 矢印 / Esc が WAI-ARIA APG どおり |
| フォーカス | 見える。コントラスト 3:1 以上。隠れない |
| 名前 | すべての操作要素にアクセシブルネーム |
| コントラスト | 文字 4.5:1 以上（本システムの fill / on-fill は 7:1 以上）、UI 部品・境界 3:1 以上 |
| ターゲット | 24×24px 以上（推奨 44px） |
| 状態 | checked / expanded / selected / invalid / disabled が支援技術に伝わる |
| モーション | `prefers-reduced-motion` で動きを止める |

## 4. 差分の審査（既存の部品を変えたとき）

- `git diff` の両側を読む。`-` 側で消えたもの（`aria-*`・`outline`・`:focus-visible`・`prefers-reduced-motion`・`@media (hover: hover)`・状態の `data-*`）が、ほかの行で置き換わっていなければ後退。
- 指摘を分ける：`新規`（この変更で生まれた）／`後退`（前は正しかったものが弱まった）／`前から`（変更の前からあり、悪くなっていない）。分けるのは原因で、場所は問わない。変えたトークン・部品のせいで、触っていない使う側に出たものは `新規` か `後退`。
- 使っている側を5件まで確かめる（`grep -rln "<Name\b" src site/src`）。トークン・共有の部品は2段先まで。確かめなかった件数を「見ていないもの」に書く。
- `前から` は3件まで。残りは件数だけ。

## 5. 仕上げ前の検出表

機械では拾いにくいもの。報告の前に1行ずつ当たる。

| 見落とし | 確かめ方 |
|---|---|
| 状態の抜け | hover・focus・pressed・disabled・invalid・selected・読み込み中・エラーのどれかがない。新しい Variant が全状態に効いているか |
| 空 | 0件・値なし・画像なしで、空の状態が出るか。枠だけが残らないか |
| 長い | 改行のない英数字、長い日本語の語、2行に折れるラベル・ボタン |
| 多い | 100件、項目のあふれ、狭い列（320px の箱） |
| キーボードだけ | Tab の順、Esc で閉じる、閉じた後にフォーカスが戻る先、フォーカスが隠れない |
| reduced motion | 動きが止まり、中身は残る（出現のアニメーションで透明のまま残らない） |
| dark で沈む色 | 境界・アイコン・無効の文字・プレースホルダーが面に沈む |
| タッチの hover | 375・タッチで押した後に hover の色が残る（`@media (hover: hover)` の外の `:hover`） |
| 拡大・強制カラー | 200% 拡大で切れない。`forced-colors: active` で境界とフォーカスが残る |
| Theme の差 | Moss の密度・Ocean の dark だけで崩れる |
| 整列 | 375・1280 で、続けて並ぶ見出し・本文・表・リスト・カードの左端と値の列がそろう（縦積みの表はラベルの列の幅が表ごとに変わらない）。`check:align` を通し、拾えない形は `getBoundingClientRect` で測る。外れてよいのは THEME_STRUCTURE.md の「整列」で宣言した部品（`data-nf-offgrid`）だけ |
| 読み手 | 公開のページに、作る側向けの決まり（どう作るか、何を許すか）が書かれていない。型にある節でも、ページの役割に合わない節がない（WRITING_RULES.md の「読み手を決めてから型を当てる」） |
| 飾りか説明か | 英語と日本語、見出しと説明が同じことを重ねて言っていない。文字ごとに役割（説明か飾り）が言える（nf-art-direction の「文字の役割」） |

## 判定

段と報告の形は PRODUCTION_FLOW.md の「流れ」「指摘と報告」。

| 段 | 検査役が挙げるもの |
|---|---|
| `床` | 指示書の未対応、a11y（axe の違反・キーボード・名前・コントラスト・ターゲット）、実行時エラー、検査の失敗、生の値・`--nf-ref-*`、`後退` |
| `反射` | WRITING_RULES.md の「AIっぽさ（文）」、nf-art-direction の「AIっぽさ（見た目）」に当たるもの |
| `仕上げ` | 検出表の残り、書き方の揺れ |

- `出せる`：床0、反射は直したか見送りの理由つき
- `直す`：床、または理由のない反射が残る
- `作り直し`：指示書と作りが大きく食い違う

## 出力形式

```
出せる | 直す | 作り直し（床 n・反射 n・仕上げ n）

### axe
| ページ | ライト | ダーク |
|---|---|---|

### 指摘
| # | 段 | 対象 | 区分（指示 / Style / a11y） | 差分（新規 / 後退 / 前から） | 基準 | 現状 | 修正案 | 証拠 |
|---|---|---|---|---|---|---|---|---|

### 確かめた使う側
- 部品・ページ（5件まで）。確かめなかった件数

### 指摘にしないもの
- 好みの範囲 / 既知の ISSUES（ID）/ 範囲外

### 見ていないもの
- 幅・Theme・Mode・状態・ページと理由
```
