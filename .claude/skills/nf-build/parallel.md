# 並行作業の決まり（制作役・レビュー役が同時に動くとき）

- git の commit / push はしない（指揮官が行う）。
- 共有のファイル（`src/index.ts` の export、`site/src/main.tsx` のルート、`site/src/nav.ts`、DemosIndex、`CHANGELOG.md`、`docs/handoff/*`、overview のページ、`scripts/check-pages.mjs` の STANDALONE、`scripts/check-tap-targets.mjs` の一覧）は、Edit で小さく足すだけ。全体を書き直さない。Edit が失敗したら読み直して足す。
- ほかの制作役の受け持ちのファイルには触らない。
- 出力先を分ける：`npm run site:build -- --outDir <自分の作業フォルダ>` で出し、`check:tap-targets` には `SITE_DIST=<同じフォルダ>` を渡す（共有の `site-dist` を上書きしない）。vite は自分のポートで `--force`。`check:all`・`check:prod` は共有の `site-dist` を使うので、指揮官だけが流す。
- 作業ファイル（スクリーンショット・ブラウザのプロファイル・ログ）は、リポジトリの外の、指揮官が指定した作業フォルダに置く。リポジトリの中に置かない。
- プロセスを止めるときは、自分で起動したときに控えた PID だけを kill する。`pgrep` / `pkill` / `killall` でパターンに当たったものを止めない。
- ブラウザは自分専用の headless Chrome（CDP。`--user-data-dir` は作業フォルダの中）。アプリのブラウザのペイン（`mcp__Claude_Browser__*`）は全員で共有の1枚なので使わない。
- 外部のメモ（Obsidian など）は読むだけ。
- 報告は日本語で3〜6行：作ったもの、公開 API、指示との違い、通った確認、聞きたいこと。長いログは貼らず、作業フォルダのファイルの場所を書く。
