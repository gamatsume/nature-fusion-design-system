# Writing Rules

対象: ドキュメントサイト（`site/src/pages/**/*.mdx`、`site/src/nav.ts`、`site/src/Home.tsx`）、README、コードコメント。

## 原則

1. **親切すぎる説明を書かない** — 操作方法の案内、使い方の誘導、前置き、まとめ。
2. **説明的な説明を書かない** — 理由・効果・メリットの説明、見れば分かることの言い換え。

書くのは **定義・値・ルール・例外** だけ。

R2 の補足：用途（いつ・どこで使うか）は理由ではなく定義。表の「用途」列や「使う / 使わない」として書く。

例外：[例外の場所](#例外の場所) では、根拠・出典・文体の規則を緩める。

## ルール

| # | ルール | NG | OK |
|---|---|---|---|
| R1 | 操作方法を書かない | スウォッチをクリックすると CSS 変数をコピーできます。 | （削除） |
| R2 | 理由・効果・メリットを書かない | 同じトーンの色どうしは明るさがそろうので、コントラストを予測しやすくなっています。 | （削除） |
| R3 | 定義は1文・記号で詰める | 各列（パレット）は CIELCh（D65）の色相、各行はトーン = 明度 L\*（0 が黒、100 が白）です。 | パレット = CIELCh（D65）の色相、トーン = 明度 L\*。 |
| R4 | リード文は1文・30字以内。タイトルの言い換えなら書かない | ユーザーの操作を受け付けるボタン。 | 14パレット × 11トーンのプリミティブカラー。 |
| R5 | です・ます を使わない。常体か体言止め | 〜で出力されます。 | 出力単位：rem |
| R6 | 1段落2文まで。1文60字まで | | |
| R7 | 図・表・コードで分かることを文章で繰り返さない | 表の内容を本文でも列挙する | 表のみ |
| R8 | 準備中は「準備中」だけ。予定の説明を書かない | カラーパレットとセマンティックカラーを定義予定です。 | 準備中 |
| R9 | 内部メモを書かない — 出典（M3 等）・算出方法・内部データ形式・制作上の都合 | M3 のカラーロール。値は `{ light, dark }`（Figma Variables のモードと 1:1）。 | （削除） |

## 例外の場所

| 場所 | 判定（lint と doc-checker で共通） | 外す規則 | 残る規則 |
|---|---|---|---|
| About・原則のページ | MDX の frontmatter `voice: narrative`。置けるページ = `principles/about.mdx`・`principles/overview.mdx`（`scripts/lint-docs.mjs` の `NARRATIVE_PAGES`）。ほかのページに置くと lint のエラー | R2・R9（根拠・出典を書いてよい）、R5（です・ます可）、R6 | R1・R3・R4・R7・R8 |
| 観察ノート（由来） | Theme・Effect・Motion・Material のページ（`themes/*.mdx`・`effects/*.mdx`・`styles/motion.mdx`・`styles/material.mdx`）の `<ObservationNote>` の中、または見出し「由来」の節（次の同じ階層以上の見出しまで） | R2・R9（由来・根拠・出典を書いてよい） | R5（常体）・R6 ほか |
| 分野の原則 | Style・アイコンのページ（`styles/*.mdx`・`icons.mdx`）と、Effects・Components・Dashboard・Themes の overview、Assets（`assets/logo.mdx`）、Guidelines（`guides/*.mdx`）の見出し「原則」の節（中の「問い」を含む）。Demos の原則は `site/src/demos/DemosIndex.tsx`（lint の対象外） | R2・R9 | R5・R6 ほか |
| 部品ページの根拠 | 部品ページ（`components/*.mdx`・`dashboard/*.mdx`。overview を除く）の見出し「根拠」の節 | R2・R9（根拠・参考にした DS の URL を書いてよい） | R5・R6 ほか |

```mdx
---
voice: narrative
---
```

例外の外では、すべての規則が今までどおり。

## 観察ノート（由来）

型 = 観察（何を見たか）→ 言葉（どう名付けたか）→ 値（どのトークン・どの数値か）。

```mdx
## 由来

<ObservationNote>
  <NoteObservation>
    夜の海で、波や船がかき混ぜた水だけが青白く光る。
  </NoteObservation>
  <NoteWords>
    かき混ぜる → 光る → 遅れて消える。
  </NoteWords>
  <NoteValues>
    - [`follow`](#props) = `current`、[`trail`](#props) = `swell`
  </NoteValues>
</ObservationNote>
```

| 段 | 書くこと |
|---|---|
| 観察 | 見た自然の情景・現象。1〜2文 |
| 言葉 | 観察から取り出した言葉（例：ゆらぎ・まだら・遅れ）。値につながる理由はここに書いてよい |
| 値 | トークン名・params 名（定義のある節へのリンク）と、実際の値。推測で書かない |

置く場所：Theme・Effect・Motion・Material のページ。見出し「由来」の下。

## ページの型

| 型 | ページ | h2 | h3 |
|---|---|---|---|
| 参照のページ | 既定（Style・部品・Effect・Theme・ガイドなど） | 区切り：上に線と余白、小さい字のラベル（概要／使い方／アクセシビリティなど） | ブロックの題 |
| 読み物のページ | `<div className="doc-prose">` で包むページ：原則・About・Accessibility・変更履歴 | 題：上に線と余白 xl、大きい見出し | 小見出し |

## 禁止表現（`npm run lint:docs` で検出）

`クリックすると` `できます` `しやすく` `なっています` `ことができ` `しましょう` `してください` `〜です。` `〜ます。` `予定です` `ここにまとめ`

例外の場所では、外す規則の表現を検出しない（narrative：R2・R5・R6、観察ノート・分野の原則・部品ページの根拠：R2）。例外の内外の検出は `scripts/lint-docs-cases.mjs` で毎回確かめる。

## チェック

1. `npm run lint:docs` — 機械チェック（禁止表現、リード文の長さ、文の長さ、`voice: narrative` の置き場所）。最初に例外の内外の検出を自己テスト
2. `doc-checker` エージェント — R1〜R9 の判定（機械で拾えないもの）。例外の場所は同じ判定で外す
