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
- 完了前に `npm run check:all` を通す（全検査を順に流し、1行ずつ結果を出す。失敗した検査だけログの末尾を出す）。各検査の中身は [PRODUCTION_FLOW.md](PRODUCTION_FLOW.md) の「検査の一覧」。`check:pages`・`check:theme-nesting`・`check:tap-targets`・`check:a11y`・`check:footer-stage`・`check:shinkai-resume`・`check:webgl-still`・`check:webgl-lost`・`check:webgl-color`・`check:motion-bfcache`・`check:focus-scroll`・`check:calendar-day-id`・`check:header-anchor`・`check:select-list`・`check:form-errors`・`check:site-menu`・`check:demo-focus`・`check:ime-search`・`check:overflow`・`check:align`・`check:perf`・`check:prod` はローカルの Chrome が要る（`CHROME_PATH`）。
- push の後は `npm run check:prod`（push した版で `site:build` した `site-dist` と本番を比べて配信を待ち、全ページのエラーを見る）。

## 制作フロー

コンポーネント・トークン・スタイルの追加・修正・全体チェックは [PRODUCTION_FLOW.md](PRODUCTION_FLOW.md) で進める（スキル `nf-production`）。

- 指揮官（メイン）→ 制作役 `nf-producer` → アートディレクター `nf-art-director` → 検査役 `nf-inspector`
- ページ・デモでは続けて ユーザー `nf-user` → 審査員 `nf-judge`
- FB ラリーは各5回まで。積み残しは [ISSUES.md](ISSUES.md)。

Theme を作る・直すときは、先に [THEME_STRUCTURE.md](THEME_STRUCTURE.md)（Theme を構造で分ける方針）を読む。
