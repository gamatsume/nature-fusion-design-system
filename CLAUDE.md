# Nature Fusion Design System

React + Base UI のデザインシステム。Nature, fused into design.

## 制作ルール

- 文章は [WRITING_RULES.md](WRITING_RULES.md) に従う。
- サイトを公開する前に、変えたページの文章をスキル `yomiyasu` で推敲する（[WRITING_RULES.md](WRITING_RULES.md) の「公開前の推敲」）。
- ドキュメント・README・コメントを書いたら、完了前に以下を通す:
  1. `npm run lint:docs`（エラー0）
  2. `doc-checker` エージェントでレビュー → 指摘を反映
- トークンは `tokens/*.json` だけを編集し、`npm run tokens` で再生成。`src/tokens/tokens.{css,ts}` は手で編集しない。
- 個人情報・秘密情報（ローカルの絶対パス、メールアドレス、キー・トークン）をファイルに書かない。`npm run check:private` で検査（pre-commit フックでも実行）。
- 完了前に `npm run check:private`、`npm run check:contrast`、`npm run check:effects`、`npm run check:icons`、`npm run typecheck`、`npm run site:build`、`npm run check:pages`、`npm run check:devtools-excluded`、`npm run check:theme-nesting`、`npm run check:deprecated-names`、`npm run check:tap-targets`、`npm run check:demo-motion`、`npm run build-storybook` を通す。`check:pages` は全ページを描画して実行時エラーを検出する（pre-commit には入れない）。`check:effects` は全 Effect の既定値・プリセット × Playground の全背景と、各 Theme の既定の Effect（`effectProps` の値）× その Theme の Mode で、本文のコントラスト 4.5:1 を検査する。`check:icons` は、アイコンの仕組み（`src/icons`）の外のインラインの `<svg>`（許可リスト以外）と、アイコンの線の太さの種類を検査する。`check:devtools-excluded` は本番ビルドに `site/src/devtools` が含まれないことを検査する。`check:theme-nesting` は全 Theme × Mode × 入れ子（dark > light > Theme など）の計算値を検査する（ローカルの Chrome が必要。`CHROME_PATH` で指定可）。新旧の名前（別名）の値の一致も、各ブロックの文字列と 375・768・1024・1280px の計算値で検査する。`check:tap-targets` は `site:build` の後に、全ページ × 全 Theme を幅 375px・タッチ（`pointer: coarse`）で開き、全操作要素の当たり判定を測る（44px 未満0。例外は `scripts/tap-target-exceptions.json` で 24px 以上）。`check:deprecated-names` は手書きのファイル（`src`・`site/src`・`README.md`・`.claude/skills`）の旧名（`tokens/aliases.json`）の使用を数える。V2-01c の後は使用0が条件（`REQUIRE_ZERO = true`）。`check:demo-motion` はデモ（`site/src/demos`）の transition・animation と自前の CSS 変数の、時間と緩急の直書き（Motion のトークン以外）を数える（0が条件。`none` は対象外）。

## 制作フロー

コンポーネント・トークン・スタイルの追加・修正・全体チェックは [PRODUCTION_FLOW.md](PRODUCTION_FLOW.md) で進める（スキル `nf-production`）。

- 指揮官（メイン）→ 制作役 `nf-producer` → アートディレクター `nf-art-director` → 検査役 `nf-inspector`
- ページ・デモでは続けて ユーザー `nf-user` → 審査員 `nf-judge`
- FB ラリーは各5回まで。積み残しは [ISSUES.md](ISSUES.md)。
