# Issues

FB ラリーの積み残し（上限打ち切り・未対応の提案）。解決したら行を消す。

| ID | 対象 | 指摘元 | 内容 | 保留理由 |
|---|---|---|---|---|
| NF-014 | DS に足す汎用部品（デモ制作で判明） | 制作役 | `[data-theme="base"]` の明示リセット / Media（Figure）/ Tag・Badge / Section heading / Stat / Reveal ユーティリティ / トグルボタン / Hero の「文字＋画像の分割」バリアント | 今回はデモ側（site/src/demos）で実装。DS への追加は別途判断 |
| NF-015 | site/index.html の描画前スクリプト | 制作役 | 「ocean → dark」を直書きしている | 複数 Mode の Theme が増えたら themeModes から生成する |
| NF-016 | デモ Kikyo の夜の表示 | 制作役 | 面に藍を混ぜる着色が、ポータルで出る Dialog・ドロワーに及ばない（DS の通常の面のまま） | 提案。DS の Theme 単位の上書きとして扱うかを判断 |
| NF-017 | デモの初回表示 | 制作役 | lazy 読み込み中の Suspense の fallback が空で、dev では数秒白紙になる | 本番ビルドでは短い。読み込み中の表示を追加 |
| NF-018 | Effect：Kagerou（陽炎） | 制作役 | 歪み（displacement）の表現が必要で未実装 | 任意。particleField とは別のプリミティブが要る |
| NF-019 | 要素スコープの base（ocean のページ内） | 制作役 | 色以外のトークン（motion など）が ocean の値を引き継ぐ | NF-014 の `[data-theme="base"]` 明示リセットと同時に対応 |
| NF-020 | ドキュメントの見出し | 制作役 | 見出しに id がなく、節へのリンク（例：Ocean の Effect の色）が張れない | MDX の見出しに id を自動付与する仕組みを追加 |
