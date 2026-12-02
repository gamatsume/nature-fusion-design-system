# Issues

FB ラリーの積み残し（上限打ち切り・未対応の提案）。解決したら行を消す。

| ID | 対象 | 指摘元 | 内容 | 保留理由 |
|---|---|---|---|---|
| V3-02-d | Calendar | ユーザー役 | 点の凡例は `legend` で出せるようにした（V7-03）。残り：点の大きさ（4px、375 dark で見えにくい）と、dark で primary と error の点の色が近い | V7-03 第2波（トークン）で `--nf-calendar-dot-size` を 5〜6px に、dark の点の色を分ける |
| V3-06-a | Sheet | AD（提案） | ドラッグ中に幕を薄くする（進み具合に合わせる） | Base UI の `--drawer-swipe-progress` が段（snapPoints）のあるとき常に 1 で、進み具合を取れない |
| V3-11-b | 目次の見本（Kikyo・Base） | ユーザー役 | 見本の目次とサイトの右側の目次が同じ画面に2つ並ぶ | 見本の枠の見せ方（サイトの文書の型）を決めてから |
| V3-09-a | アクセシビリティ | 審査員（P3） | 手動テスト（VoiceOver・TalkBack・実機の SP）の実施の記録がない。今は手順の公開だけ | 実機と支援技術での確認が要る。オーナーの端末で行う |
| V4-01-a | Hidamari のロゴの印 | AD（提案） | ロゴの印（桔梗の5弁）が小さい大きさで星に見える | P6 のロゴ（Q-03）で決める |
| V7-02-c | Theme の入れ子（`NatureTheme scope="element"`） | 制作役（P7 C1） | 入れ子の Theme は、自分が上書きしない値（例：Ocean の中で Moss のボタン 28px・角丸 6px）を外側の Theme から引き継ぐ。Themes の概要の「入れ子」の表の説明とずれる。check:theme-nesting が拾っていない | 比較の見本は `data-theme="base"` で包んで回避。DS 側の直し（Theme の全値を各 Theme で出す、または表の説明を直す）は V7-03 で |
| V7-02-f | Themes「並べて見る」の骨格の行（C1、Moss） | ユーザー役（提案） | Moss だけ内側の余白が詰まり、見本が上に寄る | V7-02-c（入れ子の引き継ぎ）と一緒に V7-03 で |
| V7-02-k | Ocean の見出しの階層 | アートディレクター（P7 第2波） | Whale Song pc で H2 は 40/500、カードの H3 は 21/700。H3 のほうが太く、「静か」が H2 だけにかかっている | V7-03 で H3（title）を 500〜600 にそろえるか、由来の行で理由を書く |
| V7-02-l | Ocean のドキュメントの本文 | アートディレクター（P7 第2波） | /themes/overview pc で、段落（body-md 18px）と表・箇条（14px）の差が大きい | V7-03 でドキュメントの本文を Theme の body-md から切り離すか、表の文字を1段上げる |
| V7-02-t | Icon の太さの連動 | 審査員（P7 第2波） | `--nf-icon-weight` は本文の太さに連動するが、3 Theme とも 400 で差が見えない（F 3 のまま） | 隣の文字の太さに連動させる・/assets/icons に3 Theme の比較・Shape との規則 |
| V7-03-a | Calendar の凡例の名前 | 検査役（V7-03） | `legend` の `aria-label="凡例"` が日本語で固定。`labels` で差し替えられない | 公開 API を増やすときに `CalendarLabels` へ `legend` を足す |
| V7-03-b | Playground の axe の要確認 | アートディレクター（V7-03） | `pre[aria-labelledby]` が2件（aria-prohibited-attr）、「値をランダム」のボタンの名前と表示の文字のずれ（label-content-name-mismatch）。どちらも V7-03 の前から | pre は figure と figcaption か aria-label なしの形に。ボタンの名前を表示の文字から始める |
| V7-03-c | Playground のプレビュー（375） | ユーザー役（V7-03） | 開いたままだとスクロール中も上の約 1/3（約 260px）を占め、下の項目や読み込みの結果にかぶる | 初回に「たたむ」の手がかりを出すか、既定の高さを下げる |
