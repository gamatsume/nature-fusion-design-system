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
- `npm run check:all` が通る（中身は下の「検査の一覧」）
- `npm run lint:docs` エラー0、`doc-checker` の指摘反映済み

## 検査の一覧

`npm run check:all` が順に流す。1つだけ流すときは `npm run <名前>`。

| 検査 | 中身 |
|---|---|
| `tokens` | トークンの再生成（先頭に流す） |
| `check:private` | 個人情報・秘密情報（ローカルの絶対パス、メールアドレス、キー）。pre-commit でも実行 |
| `check:contrast` | トークンの色のコントラスト |
| `check:effects` | 全 Effect の既定値・プリセット × Playground の全背景と、各 Theme の既定の Effect × その Theme の Mode で、本文のコントラスト 4.5:1 |
| `check:icons` | `src/icons` の外のインラインの `<svg>`（許可リスト以外）と、アイコンの線の太さの種類 |
| `typecheck`・`lint:docs` | 型と、WRITING_RULES の機械で拾える規則 |
| `check:deprecated-names` | 手書きのファイル（`src`・`site/src`・`README.md`・`.claude/skills`）の旧名（`tokens/aliases.json`）の使用。0が条件 |
| `check:demo-motion` | デモ（`site/src/demos`）の transition・animation の時間と緩急の直書き。0が条件（`none` は対象外） |
| `site:build`・`check:pages` | 全ページを描画して実行時エラー・見出しの id・リンク・frontmatter を検査（pre-commit には入れない） |
| `check:devtools-excluded` | 本番ビルドに `site/src/devtools` が含まれない |
| `check:theme-nesting` | 全 Theme × Mode × 入れ子の計算値。新旧の名前の値の一致（375・768・1024・1280px） |
| `check:tap-targets` | `site:build` の後に、全ページ × 全 Theme を幅 375px・タッチで開き、操作要素の当たり判定を測る（44px 未満0。例外は `scripts/tap-target-exceptions.json` で 24px 以上） |
| `build`・`build-storybook` | 配布物と Storybook のビルド |
| `npm audit` | 本番の依存の脆弱性 |

## デプロイ後の確認（指揮官）

push すると Cloudflare Workers が自動でビルド・配信する（https://nature-fusion-design-system.ga-matsu-me.workers.dev）。

1. `npm run check:prod`：本番の `index.html` が参照する JS がローカルの `site-dist/index.html` と同じになるまで待ち、本番の全ページを開いて、実行時エラー・コンソールのエラー・「Unexpected Application Error」を数える
2. エラーがあれば、制作役に修正を頼み、原因の種類を `check:pages` などの事前チェックで拾えるようにする
