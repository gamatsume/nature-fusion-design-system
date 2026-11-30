# Issues

FB ラリーの積み残し（上限打ち切り・未対応の提案）。解決したら行を消す。

| ID | 対象 | 指摘元 | 内容 | 保留理由 |
|---|---|---|---|---|
| NF-014 | DS に足す汎用部品（デモ制作で判明） | 制作役 | Media（Figure）/ Section heading / Reveal ユーティリティ / トグルボタン / Hero の「文字＋画像の分割」バリアント | 今回はデモ側（site/src/demos）で実装。DS への追加は別途判断 |
| NF-016 | デモ Kikyo の夜の表示 | 制作役 | 面に藍を混ぜる着色が、ポータルで出る Dialog・ドロワーに及ばない（DS の通常の面のまま） | 提案。DS の Theme 単位の上書きとして扱うかを判断 |
| NF-017 | デモの初回表示 | 制作役 | lazy 読み込み中の Suspense の fallback が空で、dev では数秒白紙になる | 本番ビルドでは短い。読み込み中の表示を追加 |
| NF-018 | Effect：Kagerou（陽炎） | 制作役 | 歪み（displacement）の表現が必要で未実装 | 任意。particleField とは別のプリミティブが要る |
| NF-020 | ドキュメントの見出し | 制作役 | 見出しに id がなく、節へのリンク（例：Ocean の Effect の色）が張れない | MDX の見出しに id を自動付与する仕組みを追加 |
| NF-021 | Theme × Mode のセレクタ（入れ子の Mode） | 検査役 | dark の中の light の中の `data-theme` 要素が dark になる（Theme × Mode のセレクタの詳細度が同じで後勝ち） | 対応：Theme 要素そのものに `data-mode` を付けると正しく出る（themes/overview に注記済み）。根本対応は `@scope` 等で近さを効かせる |
| NF-022 | DashboardGrid の 2〜3 列 | 審査員 | 2〜3 列のとき列の下端がそろわない（中身の量しだい） | 案：一番余りの大きい列の最後のカードを伸ばす仕組み、またはデモの末尾に全幅の帯を置く |
| NF-023 | DateGrid の onPickDay | 検査役 | 押せる日がすべて Tab の順番に入る（例：26日） | APG の Grid パターン（roving tabindex、矢印キーで日を移動）にする |
| NF-024 | 部品の候補：一定期間のマス目（GitHub の草のような表示） | koon 移行 | DateGrid の full / part / zero と違い、段階の数（levels）を数で受けて濃さを段階的に付ける。使い道は koon の習慣カードの17週×7日（119マス）で、今は koon 側の自前の実装。押す場合のキーボード（NF-023 と同じく roving tabindex）が要る | 急ぎではない |
