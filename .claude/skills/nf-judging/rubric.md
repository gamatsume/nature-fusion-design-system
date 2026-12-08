# DS 評価ルーブリック（要約）

出典：`DS評価リサーチ.md` §2（Obsidian: NDS V1制作）。(b) フェーズの終わりの DS の採点で使う。観点は A〜J の10個、各 1〜5 点。

## 共通の段階

| 点 | 定義 |
|---|---|
| 1 | 未着手、または「準備中」のみ |
| 2 | 部分的にある。規則や文書がなく、作り手の頭の中にある |
| 3 | 公開 DS の最低限。規則と一覧が文書化され、実装と一致している |
| 4 | 根拠（なぜ）と使い分けがあり、上位の原則と下位の実装が相互にリンクしている |
| 5 | 参考 DS の上位と並ぶ。独自の視点があり、他の DS が参照する価値がある |

2 点以下は「何が足りないか」を1行で書けば足りる。3〜5 点の条件は下表の項目を1つずつ数える。

## 観点ごとの基準

### A 思想と一貫性（追跡可能性）
- 何を見る：原則があるか。原則 → Style → アイコン → Effect → コンポーネント → Theme → デモ・アセットの各層に「どの原則から来たか」が書かれているか。
- 3 点：原則が本文で書かれている（命題＋行動指針）。各分野の冒頭が上位の原則を参照している。
- 4 点：各分野が原則 ID を参照している（ページの frontmatter `principles:`）。分野ごとの原則がある。原則は3つまでの短い規則で、値は表に1回だけ書かれている（問いの見出しは置かない：WRITING_RULES の R11）。
- 5 点：原則 → 観察 → 言葉 → トークン → 部品の「翻訳の連鎖」が全層で実際に追える。
- 根拠：[Apple 原則](https://developer.apple.com/jp/design/human-interface-guidelines/design-principles) / [Uber Motion](https://base.uber.com/6d2425e9f/p/116184-motion) / [Carbon Motion](https://carbondesignsystem.com/elements/motion/overview/)

### B 世界観と空気感
- 何を見る：ドキュメントサイト自体が世界観を体現しているか（写真・余白・文字・動き・言葉）。デモに「その Theme にしかない体験」があるか。
- 3 点：トップと各 Theme で世界観が一目で分かる。サイト全体とデモに一貫している。**実物のアセット（写真・映像・図版）がある**。
- 4 点：写真・文字・余白・動き・言葉が同じ方向を向いている。
- 5 点：見た瞬間にその DS だと分かる。単体で作品として成立する。
- 根拠：[Porsche](https://designsystem.porsche.com/v4/must-know/theme/) / [Uber Design language](https://base.uber.com/6d2425e9f/p/76be65-design-language) / [SmartHR](https://smarthr.design/)
- 暫定の採点の扱いは SKILL.md の「画像が届く前の暫定の採点」を見る。

### C トークン設計
- 何を見る：階層（primitive / semantic / component）、命名規則、モード・テーマ・ブレークポイント対応、素材・光などの表現のトークン。
- 3 点：2〜3層の範囲が文書化されている。命名規則が1枚で説明できる。モード・テーマに対応している。
- 4 点：component 層と、表現トークン（素材・光・動きのスキーム）がある。
- 5 点：層の設計そのものが思想を表し、他 DS の手本になる。
- 根拠：[M3 tokens](https://m3.material.io/foundations/design-tokens/overview) / [Primer](https://primer.style/product/primitives/token-names/) / [Atlassian](https://atlassian.design/foundations/tokens/design-tokens) / [Uber Dimensions](https://base.uber.com/6d2425e9f/p/598458-dimensions)

### D コンポーネントの網羅と品質
- 何を見る：ウェブサイトに必要な部品の網羅、状態（hover・focus・disabled・error）、使いどころ・使わないところ、関連部品。
- 3 点：主要部品（フォーム一式・通知・ツールチップ・ナビ・オーバーレイ）があり、全ページが同じ型。状態と使いどころがそろう。
- 4 点：関連部品・パターン・注意が必要なケースまである。
- 5 点：パターン・テンプレートまで含み、実利用で検証済み。
- 根拠：[デジタル庁 ボタン](https://design.digital.go.jp/dads/components/button/) / [GOV.UK Button](https://design-system.service.gov.uk/components/button/)

### E モーション
- 何を見る：動きの原則、トークン、遷移パターン、振り付け、reduced motion、Theme ごとの性格。
- 3 点：原則と遷移パターンがある。トークンが部品とデモで実際に使われている。reduced motion に対応している。
- 4 点：振り付け（choreography）と、Theme ごとのスキームがある。
- 5 点：物理モデルなど独自の動きの言語があり、ブランドの性格を表す。
- 根拠：[M3 Motion](https://m3.material.io/styles/motion/overview/how-it-works) / [Carbon](https://carbondesignsystem.com/elements/motion/overview/) / [Uber](https://base.uber.com/6d2425e9f/p/116184-motion) / [Apple](https://developer.apple.com/design/human-interface-guidelines/motion)

### F アイコン
- 何を見る：セット・グリッド・線幅・角・サイズ・配置・代替テキスト。文字や Shape との整合。
- 3 点：アイコンページがあり、規則（グリッド・線幅・サイズ）とセットが公開され、部品がそのセットだけを使う。
- 4 点：文字・Shape・Motion と連動する（可変軸、アニメーション）。
- 5 点：独自の造形言語を持ち、イラストへ拡張される。
- 根拠：[M3 Icons](https://m3.material.io/styles/icons/applying-icons) / [デジタル庁 アイコン](https://design.digital.go.jp/dads/foundations/icon/)

### G テーマ
- 何を見る：数より「深さ」。色だけでなく、文字・形・動き・素材・既定の部品・Effect・アセットまで変わるか。
- 3 点：各 Theme に世界観の定義がある。色以外に2つ以上の分野の差がある。
- 4 点：文字・形・動き・素材・既定部品・Effect まで変わる。
- 5 点：Theme ごとに体験が別物で、なおかつ同じ DS と分かる。
- 根拠：[Porsche Theme](https://designsystem.porsche.com/v4/must-know/theme/) / [M3 motion schemes](https://m3.material.io/styles/motion/overview/how-it-works) / [Fluent Material](https://fluent2.microsoft.design/material)

### H ドキュメントの質
- 何を見る：About・はじめに・原則・ガイドライン・変更履歴。ページの型。根拠（なぜ）。
- 3 点：About・はじめに・変更履歴がある。部品ページの型がそろっている。
- 4 点：根拠・リサーチ・別名・状態・改訂番号が書かれている。
- 5 点：学習の教材として外部から参照される水準。
- 根拠：[デジタル庁](https://design.digital.go.jp/dads/) / [GOV.UK](https://design-system.service.gov.uk/) / [Uber](https://base.uber.com/6d2425e9f/p/598458-dimensions)

### I アクセシビリティ
- 何を見る：WCAG 2.2 AA（JIS X 8341-3）への準拠の示し方、部品ごとの達成基準、ターゲットサイズ、動き・点滅、テスト範囲。
- 3 点：適合目標を明記。部品ごとにアクセシビリティ節がある。コントラストとターゲットサイズの基準がある。自動テストの範囲を公開している。
- 4 点：達成基準の紐づけ、手動テスト、保証範囲と利用者の責任の区別がある。
- 5 点：適合レポート・ユーザーテスト・JIS 対応まで公開している。
- 根拠：[デジタル庁 ボタン a11y](https://design.digital.go.jp/dads/components/button/accessibility/) / [Porsche a11y](https://designsystem.porsche.com/v4/must-know/accessibility/introduction/)

### J 堅牢性・配布
- 何を見る：パッケージ配布、バージョン管理、変更履歴、Figma 同期、テスト、ブラウザ対応。
- 3 点：パッケージで配布し、semver の版・変更履歴・テストがある。Figma ライブラリがある。
- 4 点：Figma 同期・Code Connect・移行ガイドがある。
- 5 点：複数フレームワーク・長期サポート・ロードマップがある。
- 根拠：[Porsche（Versioning・Browser compatibility）](https://designsystem.porsche.com/v4/must-know/theme/) / [デジタル庁（Figma・GitHub・Storybook）](https://design.digital.go.jp/dads/)

## 1 点・2 点の目安（観点別）

| 観点 | 1 | 2 |
|---|---|---|
| A | 原則なし | スローガンだけ |
| B | 汎用の見た目 | 一部のデモに世界観 |
| C | ハードコード | 生の値の一覧 |
| D | 数点 | 基本部品のみ。型がばらばら |
| E | 動きなし | 個別に動きがある |
| F | なし／準備中 | 部品内に散在 |
| G | Theme が1つ | 色の差し替えのみ |
| H | ほぼなし | 一覧と値だけ |
| I | 方針なし | 自動チェックのみ |
| J | 配布なし | 手作業の配布 |

## 参考 DS の一次情報（広く確認したいとき）
Uber Base：https://base.uber.com/6d2425e9f/p/47a65e-system-principles / GOV.UK 原則：https://www.gov.uk/guidance/government-design-principles / Primer：https://primer.style/product/getting-started/foundations/ / Spectrum：https://spectrum.adobe.com/page/principles/ / デジタル庁：https://design.digital.go.jp/dads/ / SmartHR：https://smarthr.design/foundation/
