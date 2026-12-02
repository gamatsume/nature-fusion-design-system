---
name: nf-release
description: Nature Fusion Design System の公開の手順（指揮官用）。フェーズや修正の区切りで、完了前の確認 → 文章の推敲 → commit・push → dist の更新 → 本番の確認 → koon への連絡 → 課題リストの更新を行うときに使う。
---

# 公開（指揮官）

1. `npm run check:all` — 全部 ✓。✗ があれば制作役に戻す（ログの場所は出力にある）。
2. 文章：変えたページを `yomiyasu` で推敲（WRITING_RULES「公開前の推敲」）→ `npm run lint:docs` → `doc-checker` で見直し。直したら 1 の該当の検査（`typecheck`・`site:build`・`check:pages`）を流し直す。
3. `CHANGELOG.md` の Unreleased：値を変えたら「値の変更：名前 = 前 → 後」で書く（koon の照合先）。
4. commit（メールは GitHub の noreply、末尾に Co-Authored-By）→ `git push origin main`。
5. `npm run release:dist` — 「no change」なら dist は据え置き（koon への連絡は不要）。変わったら `git push origin dist`（release:dist は push しない）。
6. `npm run check:prod`（push した版の `site-dist` が要る。1 の `site:build` の後に変えたら `npm run site:build` し直す。Chrome が要る）— 配信を待って本番の全ページのエラーを数える。0 でなければ制作役に戻し、同じ種類を事前の検査で拾えるようにする。
7. dist が変わったら koon のセッションに連絡：dist のコミット、koon に効く変更（値の前後・追加の名前）、`docs/handoff/koon-dashboard.md` の該当の節。koon の更新はオーナーの指示で koon のセッションが行う。
8. 課題リスト（Obsidian、指揮官だけが書く）の状態を「完了（公開済み <commit>）」に。採点が要る区切りなら審査員に頼み、採点の記録に足す。

報告はオーナーに日本語で短く：公開したもの、commit と dist、確認の結果、残り。
