# Issues

FB ラリー上限（5回）で残った課題。解決したら行を消す。

| ID | 対象 | 指摘元 | 内容 | 保留理由 |
|---|---|---|---|---|
| NF-001 | Link（ダーク） | アートディレクター | `:visited`（secondary 270.85）と未訪問（primary 300.85）の明るさが同じで区別しにくい | 下線で識別可能。訪問済みの扱いを決めてから対応 |
| NF-002 | サイト SP メニュー | アートディレクター | テーマ切替がページ一覧の直後に区切りなく続く | 提案。区切りの付け方（包む要素 / 疑似要素）が未決 |
| NF-003 | Select popup（ダーク） | アートディレクター | popup（gray.15）が container-low（gray.15）に重なると境目が outline-variant の線だけ | 提案。overlay を gray.25 にすると highlighted 行に別段が必要 |
| NF-004 | サイト pc ヘッダー | アートディレクター | セクションリンク 40px とテーマ切替 46px の高さ不一致 | 提案 |
| NF-005 | トークン surface-variant | アートディレクター | 両テーマで surface-container-low と同値。役割の統合を検討 | 提案。Figma 側の役割と合わせて判断 |
| NF-006 | Select / Dialog の影 | 検査役 | `box-shadow` が直書き（elevation トークンなし） | elevation トークン設計時に置き換え |
