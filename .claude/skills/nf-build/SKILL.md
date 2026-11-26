---
name: nf-build
description: Nature Fusion Design System の制作役の手順。指揮官の指示書またはレビュー指摘を受けてコンポーネント・トークン・ドキュメントを実装・修正する。
---

# 制作（制作役）

## 前提

- `CLAUDE.md`、`WRITING_RULES.md` に従う。
- トークンは `tokens/**/*.json` だけを編集 → `npm run tokens`。生成物 `src/tokens/*` は触らない。
- 色・余白・文字・角丸はセマンティックトークン（`--nf-*`）だけを使う。`--nf-ref-*` と生の値は使わない。
  - 例外：1px / 2px の線、outline-offset、アイコンサイズ、高さ（s 36 / m 48 / 項目 44 / Accordion 56 / Header 64）
- 振る舞いとアクセシビリティは Base UI に任せる。独自に ARIA を足すのは Base UI が持たないものだけ。

## コンポーネントの構成

```
src/components/<Name>/
  <Name>.tsx          Base UI ラッパー。className は文字列のみ受け付ける
  <Name>.css          .nf-<name> 系クラス。状態は Base UI の data-* 属性で書く
  <Name>.stories.tsx  全バリアント・状態・ライト / ダーク
  index.ts
site/src/pages/components/<name>.mdx   ドキュメント（Preview / Props / ガイドライン / Accessibility）
site/src/nav.ts                         ページ登録
src/index.ts                            export
```

## 状態の表現

- hover / pressed：`color-mix()` で on-fill を重ねる（state layer）。hover 8–10%、pressed 12–16%
- focus：`:focus-visible` に 2px outline（`--nf-color-primary-fill`）、offset 2px
- disabled：on-surface 12%（面）/ 45%（文字）
- invalid：`--nf-color-error-fill`

## 実装後の確認

1. `npm run typecheck`
2. `npm run site:build`
3. 該当ページをブラウザで開き、ライト / ダーク・SP / pc で崩れがないか見る
4. 文章を書いたら `npm run lint:docs`

## 報告形式

```
## 変更
- ファイル — 内容

## 確認
- typecheck / site:build / 目視（ページ名）

## 指摘への対応（修正時）
| 指摘 | 対応 |
|---|---|

## 範囲外として残したもの
- 内容 — 理由
```
