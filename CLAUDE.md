# Nature Fusion Design System

React + Base UI のウェブサイト用デザインシステム。

## 制作ルール

- 文章は [WRITING_RULES.md](WRITING_RULES.md) に従う。
- ドキュメント・README・コメントを書いたら、完了前に以下を通す:
  1. `npm run lint:docs`（エラー0）
  2. `doc-checker` エージェントでレビュー → 指摘を反映
- トークンは `tokens/*.json` だけを編集し、`npm run tokens` で再生成。`src/tokens/tokens.{css,ts}` は手で編集しない。
- 完了前に `npm run typecheck` と `npm run site:build` を通す。
