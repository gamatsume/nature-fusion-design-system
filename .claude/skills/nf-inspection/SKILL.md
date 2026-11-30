---
name: nf-inspection
description: Nature Fusion Design System の検査役のチェック手順。作られたコンポーネントが Style（トークン）に合っているか、アクセシビリティが OK か、指示通りかを判定する。編集はしない。
---

# 検査（検査役）

ファイルは編集しない。チェックし、指摘を返す。

## 1. 指示通りか

- 指揮官の指示書の項目を1つずつ照合する。未対応・余計な変更を挙げる。
- `git diff` で変更範囲を確認する。

## 2. Style 適合

- CSS に生の値がないか

  ```bash
  grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|[0-9]+px' src/components/**/*.css
  ```

  許容：nf-build の「例外」と同じ（1px / 2px の線、outline-offset、アイコンサイズ、高さ 36 / 44 / 48 / 56px）
- `npm run check:private` が 0 件か（ローカルの絶対パス・メールアドレス・キー）
- `npm run check:pages` が通るか（全ページ・デモを描画して実行時エラーがない）
- `npm run check:devtools-excluded` が通るか（本番ビルドに `site/src/devtools` が含まれない）
- `npm run check:theme-nesting` が通るか（全 Theme × Mode × 入れ子の計算値。ローカルの Chrome が必要）
- `--nf-ref-*` を直接使っていないか
- 文字はタイプスケール（`--nf-typescale-*`）、余白は `--nf-spacing-component-*`、角丸は `--nf-shape-*`
- ドキュメントの記述とコードの値が一致しているか

## 3. アクセシビリティ（WCAG 2.2 AA）

### 自動（axe）

ドキュメントサイトの各ページで、ブラウザの JavaScript 実行から（`<repo>` はリポジトリの絶対パス。`pwd` で確認）:

```js
const axe = (await import('/@fs/<repo>/node_modules/axe-core/axe.min.js')).default ?? window.axe;
const r = await axe.run(document.querySelector('main'), { runOnly: ['wcag2a','wcag2aa','wcag21aa','wcag22aa'] });
r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes[0].html.slice(0, 120) }));
```

ライト / ダークの両方で実行する。

### 手動

| 項目 | 基準 |
|---|---|
| キーボード | Tab で到達、Enter / Space / 矢印 / Esc が WAI-ARIA APG どおり |
| フォーカス | 見える。コントラスト 3:1 以上。隠れない |
| 名前 | すべての操作要素にアクセシブルネーム |
| コントラスト | 文字 4.5:1 以上（本システムの fill / on-fill は 7:1 以上）、UI 部品・境界 3:1 以上 |
| ターゲット | 24×24px 以上（推奨 44px） |
| 状態 | checked / expanded / selected / invalid / disabled が支援技術に伝わる |
| モーション | `prefers-reduced-motion` で動きを止める |

## 判定

- 重さ：`必須` = 直さないと完了しない / `提案` = 指揮官が対応か ISSUES 行きかを決める
- `OK`：必須の指摘なし
- `要修正`：必須が1件以上

## 出力形式

```
## 判定: OK | 要修正（必須 n 件）

### axe
| ページ | ライト | ダーク |
|---|---|---|

### 指摘
| # | 対象 | 区分（指示 / Style / a11y） | 基準 | 現状 | 修正案 | 重さ |
|---|---|---|---|---|---|---|
```
