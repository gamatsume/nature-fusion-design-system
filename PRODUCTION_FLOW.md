# Production Flow

コンポーネント・トークン・スタイルを作る／直すときの進め方。

## 役割

| 役割 | 担当 | エージェント | スキル |
|---|---|---|---|
| 指揮官 | メインの Claude | — | [nf-production](.claude/skills/nf-production/SKILL.md) |
| 制作役 | コーディング | `nf-producer` | [nf-build](.claude/skills/nf-build/SKILL.md) |
| アートディレクター | 美しさ・デザイン4原則 | `nf-art-director` | [nf-art-direction](.claude/skills/nf-art-direction/SKILL.md) |
| 検査役 | Style 適合・アクセシビリティ・指示通りか | `nf-inspector` | [nf-inspection](.claude/skills/nf-inspection/SKILL.md) |
| ユーザー | 魅力・愛着・再訪・使いやすさ（ページ・デモのみ） | `nf-user` | [nf-user-review](.claude/skills/nf-user-review/SKILL.md) |
| 審査員 | アワード水準のクオリティ・UI の破綻と直感性・新しい発見（ページ・デモのみ） | `nf-judge` | [nf-judging](.claude/skills/nf-judging/SKILL.md) |

- 指揮官はコードを書かない。指示・判定・課題管理だけ。
- アートディレクター・検査役・ユーザー・審査員はファイルを編集しない。指摘だけ。
- ユーザー・審査員は、ページ単位の成果物（デモページ・サイトのレイアウトサンプル）があるときだけ立てる。

## 流れ

```
指揮官：指示書
  ↓
制作役：実装
  ↓
アートディレクター ⇄ 制作役   （FB ラリー 5回まで）
  ↓
検査役 ⇄ 制作役               （FB ラリー 5回まで）
  ↓
ユーザー ⇄ 制作役             （ページ・デモのみ。FB ラリー 5回まで）
  ↓
審査員 ⇄ 制作役               （ページ・デモのみ。FB ラリー 5回まで）
  ↓
指揮官：完了判定・積み残しを ISSUES.md へ
```

- FB ラリー 1回 = レビュー → 修正。
- 指摘の重さ：`必須`（直さないと完了しない）/ `提案`（指揮官が対応か ISSUES 行きかを決める）。
- 判定は `OK`（必須0件）/ `要修正`。`要修正` が残ったまま5回に達したら打ち切り。
- 検査役の修正でアートディレクターの指摘が崩れた場合も、検査役のラリー内で直す。

## 完了条件

- すべてのレビュー（アートディレクター・検査役。ページ・デモではユーザー・審査員も）が `OK`、または積み残しを [ISSUES.md](ISSUES.md) に登録済み
- `npm run check:private` / `npm run check:contrast` / `npm run check:effects` / `npm run check:icons` / `npm run typecheck` / `npm run site:build` / `npm run check:pages` / `npm run check:devtools-excluded` / `npm run check:theme-nesting`（ローカルの Chrome が必要）/ `npm run check:deprecated-names` / `npm run build-storybook` が通る
- `npm run lint:docs` エラー0、`doc-checker` の指摘反映済み

## デプロイ後の確認（指揮官）

push すると Cloudflare Workers が自動でビルド・配信する（https://nature-fusion-design-system.ga-matsu-me.workers.dev）。

1. 配信を待つ：本番の `index.html` が参照する JS のファイル名が、ローカルの `site-dist/index.html` と同じになるまで待つ
2. 本番の全ページ（`npm run check:pages` と同じ一覧）をブラウザで開き、コンソールのエラーと「Unexpected Application Error」がないことを確認する
3. エラーがあれば、制作役に修正を頼み、原因の種類を `check:pages` などの事前チェックで拾えるようにする
