# Issues

FB ラリーの積み残し（上限打ち切り・未対応の提案）。解決したら行を消す。

| ID | 対象 | 指摘元 | 内容 | 保留理由 |
|---|---|---|---|---|
| NF-014 | DS に足す汎用部品（デモ制作で判明） | 制作役 | `[data-theme="base"]` の明示リセット / Media（Figure）/ Tag・Badge / Section heading / Stat / Reveal ユーティリティ / トグルボタン / Hero の「文字＋画像の分割」バリアント | 今回はデモ側（site/src/demos）で実装。DS への追加は別途判断 |
| NF-015 | site/index.html の描画前スクリプト | 制作役 | 「ocean → dark」を直書きしている | 複数 Mode の Theme が増えたら themeModes から生成する |
| NF-016 | デモ Kikyo の夜の表示 | 制作役 | 面に藍を混ぜる着色が、ポータルで出る Dialog・ドロワーに及ばない（DS の通常の面のまま） | 提案。DS の Theme 単位の上書きとして扱うかを判断 |
| NF-017 | デモの初回表示 | 制作役 | lazy 読み込み中の Suspense の fallback が空で、dev では数秒白紙になる | 本番ビルドでは短い。読み込み中の表示を追加 |
