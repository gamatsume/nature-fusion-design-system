---
name: use-nfds
description: Nature Fusion Design System（@nature-fusion/design-system）を使う側のリポジトリで、画面・部品・CSS を書くときの手順。NFDS の部品・トークン・Theme（base / moss / ocean / mist）・Effect を使う画面を作る・直す・見直すときに使う。
---

# NFDS を使う

対象：`@nature-fusion/design-system` を依存に持つリポジトリ。置き場所：`.claude/skills/use-nfds/`（このフォルダごと写す）。

## 手順

1. **Theme を決める** — [references/themes.md](references/themes.md)。既定は base。決めたら、その Theme の DESIGN.md を読む：`node_modules/@nature-fusion/design-system/ai/DESIGN.<theme>.md`。
2. **部品を探す** — [references/components.md](references/components.md) の「使う / 使わない」で選ぶ。部品があれば自分で作らない。
3. **足りない所だけ CSS を書く** — 色・余白・角丸・大きさは DESIGN.md の YAML の `var`（`var(--nf-*)`）。文字は `class`（`.nf-typescale-<role>`）か `--nf-typescale-<role>-size` / `-line-height` / `-weight`。
4. **やってはいけないことを確かめる** — [references/dont.md](references/dont.md)。
5. **lint を回す** — `npx nfds-lint src`（エラー 0 まで）。

## 規則（短く）

| 項目 | 規則 |
|---|---|
| CSS | `import '@nature-fusion/design-system/styles.css'` を入口で1回 |
| 値 | `--nf-*` だけ。`--nf-ref-*`・生の色・余白と角丸の px を書かない（1px / 2px の線、`@media` の幅は例外） |
| Theme | `<NatureTheme theme="…">` / `data-theme`。入れ子は外側を引き継がない |
| Mode | `data-mode` / OS の設定。Ocean のページは dark のみ（部分だけ light：中の要素に `data-mode="light"`） |
| 並べる間 | 値でなく関係で選ぶ：`Stack` / `Section` の `gap`、`Prose` の `textMediaGap`・`mediaGap`、CSS は `--nf-rhythm-tight / group / lead / section`。部品に外側の margin を付けない。`npx nfds-lint src --prefer-rhythm` で `--nf-space-<段>` を警告 |
| ページの組み（PC） | 列の番号や `calc` を書かず型を選ぶ：ページの h1 = `.nf-page-title`（作品の1件 = `data-kind="detail"`、資料 = `data-kind="doc"`）、文と一覧 = `axis="offset"`（`Stack`・`Prose`・`Section`。HTML は `.nf-axis-offset`）、節の見出しを左に残す = `Section` `axis="side"`、画面の端までの画像 = `Prose` `bleed="first"`・`Media` `bleed`・`.nf-bleed` |
| Effect | 本文の後ろ（`<Hero effect={<ThemeEffect />} />`。`ThemeEffect` = `@nature-fusion/design-system/effects`）。`MotionPauseToggle` を同じページに |
| hover | `@media (hover: hover)` の中（lint は CSS） |
| 動き | `transition: all` を書かない。時間と緩急は `--nf-motion-*` |

全文：リポジトリ直下の `AGENTS.md`（なければ `node_modules/@nature-fusion/design-system/AGENTS.md`）。

## lint の例外

```css
/* nfds-lint-disable-next-line ブランドのロゴの色（契約で固定） */
.logo { color: #1a1a1a; }
```

理由のない例外はエラー。当たり判定などで決まった px：`npx nfds-lint src --allow-px 44,48` か `nfds-lint.json` の `{ "allowPx": [44, 48] }`。
