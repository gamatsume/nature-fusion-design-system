# Nature Fusion Design System

React + Base UI のデザインシステム。Nature, fused into design.

## 制作ルール

- 文章は [WRITING_RULES.md](WRITING_RULES.md) に従う。
- ドキュメント・README・コメントを書いたら、完了前に以下を通す:
  1. `npm run lint:docs`（エラー0）
  2. `doc-checker` エージェントでレビュー → 指摘を反映
- トークンは `tokens/*.json` だけを編集し、`npm run tokens` で再生成。`src/tokens/tokens.{css,ts}` は手で編集しない。
- 個人情報・秘密情報（ローカルの絶対パス、メールアドレス、キー・トークン）をファイルに書かない。`npm run check:private` で検査（pre-commit フックでも実行）。
- 完了前に `npm run check:private`、`npm run check:contrast`、`npm run check:effects`、`npm run typecheck`、`npm run site:build`、`npm run check:pages`、`npm run check:devtools-excluded`、`npm run check:theme-nesting`、`npm run build-storybook` を通す。`check:pages` は全ページを描画して実行時エラーを検出する（pre-commit には入れない）。`check:effects` は全 Effect の既定値・プリセット × Playground の全背景で本文のコントラスト 4.5:1 を検査する。`check:devtools-excluded` は本番ビルドに `site/src/devtools` が含まれないことを検査する。`check:theme-nesting` は全 Theme × Mode × 入れ子（dark > light > Theme など）の計算値を検査する（ローカルの Chrome が必要。`CHROME_PATH` で指定可）。

## 制作フロー

コンポーネント・トークン・スタイルの追加・修正・全体チェックは [PRODUCTION_FLOW.md](PRODUCTION_FLOW.md) で進める（スキル `nf-production`）。

- 指揮官（メイン）→ 制作役 `nf-producer` → アートディレクター `nf-art-director` → 検査役 `nf-inspector`
- ページ・デモでは続けて ユーザー `nf-user` → 審査員 `nf-judge`
- FB ラリーは各5回まで。積み残しは [ISSUES.md](ISSUES.md)。
