# Issues

FB ラリーの積み残し（上限打ち切り・未対応の提案）。解決したら行を消す。

| ID | 対象 | 指摘元 | 内容 | 保留理由 |
|---|---|---|---|---|
| V3-02-a | Calendar | AD（提案） | 月の送りの向き（前・次）を日の入りの動きで表す（横から入る） | 動きの言語に横向きの入りがない。Motion の型を決めてから |
| V3-02-c | Calendar・文字 | 検査（提案） | 文字の最小の扱い：Moss の 28px の丸の中の件数（`eventDisplay="count"`）が 9px（`--nf-calendar-count-size`）。Typography の最小の段より小さい。文字の最小の規則を決める | 28px の丸に数字と件数を収める寸法。規則を決めてから |
| V3-02-d | Calendar | ユーザー役 | 予定の点（375 dark）が小さく見えにくい。点の色の意味がページに書かれていない | 点の寸法と色の凡例を Calendar の担当で決める |
| V3-06-a | Sheet | AD（提案） | ドラッグ中に幕を薄くする（進み具合に合わせる） | Base UI の `--drawer-swipe-progress` が段（snapPoints）のあるとき常に 1 で、進み具合を取れない |
| V3-10-a | デモ（Whale Song ほか） | AD | ハッシュつきの URL（`/demos/whale-song#volunteer`）で直接開くと、その節へスクロールしない | P4 のデモで直す |
| V3-11-a | AnchorNav | AD（提案） | 横の目次の端のぼかしの幅（`AnchorNav.css`）。375 の Base で、先頭のときに次の項目が見えないことがある。帯を `grid-margin` + `space-component-l` にする案 | AD の3回目で OK。提案として残す |
| V3-11-b | 目次の見本（Kikyo・Base） | ユーザー役 | 見本の目次とサイトの右側の目次が同じ画面に2つ並ぶ | 見本の枠の見せ方（サイトの文書の型）を決めてから |
