# 変更履歴

形式：[Keep a Changelog](https://keepachangelog.com/ja/1.1.0/)。版：[Semantic Versioning](https://semver.org/lang/ja/)。

## 互換の約束

| 場面 | 約束 |
|---|---|
| 名前を変える | 旧い名前を別名として残し、移行の表を書く。対象 = トークン・クラス・props・保存キー・URL |
| 別名を消す | 移行の表を出した後の版。この履歴の「削除」に書く |
| 値を変える | 変えた値の一覧をこの履歴に書く |
| `dist` を固定 | git 依存で `dist` を固定して使う利用者は、差分をこの履歴で確かめてから指す先を上げる |

## Unreleased

### 追加
- Calendar の `dayId`：日のボタンに id を付ける。ErrorSummary のリンクからその日に戻れる（Codex N-007）。検査 `check:calendar-day-id` を足した
- `.nf-page-title` の `data-kind="doc"`：資料のページ（手引き・ドキュメントの章や記事の一覧、記事）の h1。大きさは `data-kind="detail"` と同じ（pc で display-md）。一覧・人の型（display-xl）では、長い名前が折り返して検索や最初の記事が初めの画面に入らないため（Codex N-002）
- Ocean：空と海（部分の light）。ページは dark のまま、Ocean の中の要素に `data-mode="light"` を付けると、その中だけが白い地の配色になる（[空と海](/themes/ocean#空と海)）
  - 地 = `surface` white・`surface-container-low` 250-98・`surface-container` 250-95・`surface-container-high` 250-85。文字 = 250-15、`on-surface-variant` = 250-35、`outline` = 250-55
  - 強調 = `primary` 270-35・`primary-container` 270-95。`secondary` 250-35、`tertiary` 190-35、`data` 235-35、`link-visited` 300-35
  - 影と面：`--nf-light-intensity` 0.35・`--nf-material-opacity` 86%・`--nf-material-edge-color` white・`--nf-material-grain` = 250-15 の粒
  - Theme の JSON の `$scopeModes`：Mode が1つの Theme が、ページの一部でだけ取る Mode。`<html>`・OS の設定・Mode Toggle では切り替わらない（`themeModes` は `["dark"]` のまま）。`tokens.ts` に `themeScopeModes`・`themeScopeTokens`
  - `check:contrast`・`check:theme-nesting` が部分の Mode も確かめる（Theme の中の light・dark の重なりの場合を追加）
- Navigation の子の項目（`NavigationItem` の `items`、1段まで）
  - ドロワー・全画面のメニュー = 親の下に字下げした一覧（細い線の右、高さ 44px）。バー = 出さない
  - 子が現在のページ = 親に `aria-current="true"`（太字。バーでは 3px の線も）
- Moss 用の部品（ほかの Theme での見た目は保証しない）
  - [App Shell](/dashboard/app-shell)：ナビ・ヘッダー・本文・状態の行の骨組み
  - [Nav Rail](/dashboard/nav-rail)：左の縦の帯 / 画面の下の帯のナビ。トークン `--nf-nav-rail-width`（168px、1280px 以上）・`--nf-nav-rail-compact-width`（84px、768〜1279px）
  - [Status Bar](/dashboard/status-bar)（`StatusItem`）：細い状態の行
- Utakata：スクロールに合わせて、語がぼけた塊から結び、上へ溶けて消える一文（[Utakata](/components/utakata)）
  - `blur`・`drift`（既定 = トークン `--nf-utakata-blur` 0.18em・`--nf-utakata-drift` 0.25em）、`appear`・`vanish`（`false` = 消えない）・`stagger`
  - 動きを減らす設定・ページの動きを止める操作・JavaScript なし：くっきり表示のまま止まる
- Header の `menu="both"`（pc でもナビの横にメニューボタン → ドロワー）と `menuIcon`（`lines`・`horizon` = 細く長い2本線。hover・フォーカスで上下の長さが入れ替わる）
- Shinkai の `glints`（melt だけ。`false` = 光源のまわりの小さな光（溶けてつながる玉・したたる 2 つ・暖かいぼけの玉）を描かない。光の筋・芯・粒は残る）
- Utakata の `tide`・`tideDuration`（`drive="rise"` だけ）：結んだあとも語が溶けては結ぶをくり返す
  - 1回 = `tideDuration` 秒（既定 = `current` × 30、Ocean 12 秒）。画面の外・動きを減らす設定・ページの動きを止める操作では止まる
- Utakata の `flow`・`flowSpeed`（`drive="rise"` だけ）：一文を左へ途切れずに流し、画面の左右の端で切る
  - 1行・画面の幅（`--nf-bleed-width`）。文は1回だけ読み、並べた文は `aria-hidden`。止めたときはくっきりした1行
  - Footer の stage：flow の一文は 768px 未満でも1行のまま沈める
- Footer の `scenePlacement`（stage だけ。`top`・`floor`）：`floor` = `scene` をフッターのいちばん下（最下段の下）に沈め、上の端も下の端も溶かす
- Header の `menuButtonVariant`（`outlined`・`plain`・`tonal`）と `menuClassName`（ドロワー・全画面のメニューのクラス）。ボタンの文字の span にクラス `nf-header__menu-label` を付けた
- Footer の `compactLayout`（`columns`・`stack`）・`density`（`default`・`airy`）・`wordmark`・`ambient`（`none`・`bubbles`）
- `--nf-motion-ambient-duration`：ゆっくり繰り返す背景の動きの1周（Base 12s・Ocean 15s）
- ページの組み（PC）の型（[ページの組み](/guides/page-layout)）
  - `--nf-grid-offset`：2本目の軸の前に空ける列の数（Base・Ocean・Mist の pc 4、Moss の pc 1・wide 2。pc 未満は 0）。`--nf-grid-column`（1列の幅）・`--nf-grid-offset-inset`（2本目の軸の位置）
  - `axis`：Stack（`start`・`offset`）、Section（`start`・`offset`・`side`）、Prose（`start`・`offset`）。クラス `.nf-axis-offset`
  - `bleed`：Prose（`first`・`all`）・Media（`boolean`）。クラス `.nf-bleed`、幅の変数 `--nf-bleed-width`
  - `.nf-page-title`：ページの h1。一覧・人 = pc で display-xl、作品（`data-kind="detail"`）= pc で display-md
- Mist：Kasumi（霞）。画面に入ったところから霧が晴れる、1段の柱（[Kasumi](/components/kasumi)）
  - `KasumiLayer` の `ground`・`width`・`size`。子要素の `data-kasumi-plain` = 霧に入れない
  - トークン `--nf-kasumi-text-width`・`media-width`・`layer-min-height`・`layer-short-min-height`
- Mist：Header・Footer・Hero の `variant="mist"`
  - Header = ロゴとメニューボタンだけ。下へのスクロールで退く
  - Footer = 1段。Hero = 文字だけで、順に現れる
  - トークン `--nf-header-mist-menu-button-min-width`・`--nf-hero-mist-text-width`・`--nf-hero-mist-title-compact-size`
- デモ Asagiri（朝霧、石庭の小さな美術館。Theme mist）
- Footer `ocean` の場面（[Footer](/components/footer)）。既定の見た目は変わらない
  - `layout`（`stack`・`stage`。既定 `stack`）：`stage` = 帯の背後に水の場面を敷く
  - `scene`・`effect`（場面の中身と Effect）、`logoVisibility`（`visible`・`hidden`。`hidden` = ロゴを隠し、フォーカスで出す。効くのは standard・ocean（stack・stage）で、moss・mist では効かない）、`credit`・`mark`
  - `linkHover`（`underline`・`bubble`）：リンクに触れたときの見え方。ocean だけで効き、stage の既定 = `bubble`、stack の既定 = `underline`
  - `BubblesIcon`（`mark` 用）
  - 場面の高さの割合は CSS の部品の中の変数。トークンにはしていない
- Header の `surface`（`default`・`transparent`・`veil`。既定 `default`）
  - 効くのは `standard`・`ocean`
  - `veil` = スクロールに合わせて帳が敷かれる。`animation-timeline: scroll()` のあるブラウザだけ
- Utakata の `drive`（`scroll`・`rise`。既定 `scroll`）と `fit`（`none`・`width`。既定 `none`）
  - トークン `--nf-utakata-rise-blur`・`--nf-utakata-rise-drift`・`--nf-utakata-fit-compact-size`
- モーション：`riseOnView`・`useRiseOnView`（画面に入ったときに一度だけ溶けた状態から結ぶ）と `--nf-rise`（`@property`、0〜1）・`--nf-rise-duration`（現在の動きの長さ × 12。Ocean 4.8s、Base・Mist 2.4s、Moss 1.8s）（[Motion](/styles/motion)）
- Effect：[Shinkai](/effects/shinkai)（深海。Beta）。深海から水面の光を見上げる
  - `pattern`・`src`・`rise`・`still`・`allowTouch`・`allowReducedMotion`
  - `pattern`：`melt`（既定）・`deep`（網目の光と扇の筋）・`photo`（水中の写真 `src` に効果をかける）
  - `webglField` の上に作り、catalog（Playground・`ThemeEffect`）には出さない
- Shinkai の `pattern="melt"`：水中の写真の場面を、写真なしで描き直す。光がとろとろと溶けて揺らぐ（既定。下の「変えた値」）
- `effectColorRoles` に `secondary-container`・`surface-container-low`（melt の色）
- Effect：`saturate`（彩度を上げる。上限 3 倍）
- 色の決まり（[Effect の概要](/effects/overview)）
  - Effect の色はトークンの役割から読み、明るさを保って彩度だけ上げてよい（上限 ×3）
  - 深い色のトークンは足さない
- 動きの長さの決め方：rise の長さ = 現在の動きの長さ × 12（Ocean 4.8s）
- `--nf-size-menu-button`：Header のメニュー・閉じるボタンの高さ（48px。Moss = `--nf-size-control-s` 28px。押せる範囲は 48 × 48px のまま）
- `--nf-icon-info-fill`：info のアイコンの円の塗り（既定 1。Mist = 0 で線のアイコン）
- Footer の ocean・stage の場面の高さの割合（値はこれまでと同じ）
  - `--nf-footer-scene-min` 0.36・`--nf-footer-scene-max` 0.54・`--nf-footer-scene-compact` 0.96
- DepthSection の `size`（`screen`・`content`。`content` = 中身の高さ）、Footer ocean の `seabed`（海底の輪郭）、`CalendarLabels.legend`（凡例の名前）。`CalendarLabels` は必須の項目が1つ増えた（型を全部書いて作っている場合は足す）
- 整列の検査 `check:align`（375・1280 で左端のずれを数える。`check:all` に入れた）
  - グリッドから外す部品は `data-nf-offgrid` で宣言する（THEME_STRUCTURE.md「整列」）
  - いまの宣言は Ocean の DepthGauge（pc の `floating`）だけ
- アイコン `PauseIcon`・`PlayIcon`（`@nf/icons`。縦長のキーライン。アイコンは 47 個に）

### 変更
- Header の `drawerActions`：設定の部品（Switch・チェックボックス・ラジオ・セレクト）を操作してもメニューを閉じない。リンク・ボタンは今までどおり閉じる
- Effect `DeepWater` の名前を `Shinkai`（深海）に変えた（dist fa0c3c3 で koon に渡した名前）
  - `DeepWater`・`DeepWaterProps`・`DeepWaterPattern` とクラス `.nf-deep-water` は、別名として残す（`@deprecated`。V2 で消す）
  - サイトの `/effects/deep-water` は `/effects/shinkai` へ転送する
- Moss：Header の既定 = `variant="moss"`（1段の低い帯、44px。ドロワー・全画面メニューなし）、Footer の既定 = `variant="moss"`（細い1行、36px）。`variant="standard"` で今までの作りに戻る
- Pager：最新へ戻るボタン（`resetLabel`）を ‹ の左に移した。DOM の順も同じ
- Dashboard Grid：並び替え中の取っ手と ‹ › を、区画の中央から枠の上端の帯（右端）に移した
- Moss：デモ[苔庭の手帳](/demos/kokeniwa)を App Shell・Nav Rail・Status Bar で組み直した。「今朝の庭」の帯は格子の中の Panel にした
  - 区画の順を Nav Rail の順（ホーム → 予定 → 習慣 → サブスク → ノート）にそろえた。今日のマストと苔の区画は `primary`、今週と格言は `quiet`
  - 状態の行：pc は同期の時刻だけ。1024px 未満はフィード・マスト・乾きの要約（375px 未満はフィードなし）
  - 「デモ一覧へ」は、pc では状態の行の右端、1024px 未満ではページの上の段
  - 現在地は、区画が画面の上 1/3 に入ったら移る
- Panel：`quiet` の左右の余白を `default` と同じにした（今までは 4px ずれた）
- Dashboard Grid：詰めた並び（`fillColumns`）を、描く前に測るようにした。読み込みのあとに区画が動かない
- Mist の既定コンポーネント：Header・Footer・Hero = `mist`（前は `standard`）。`variant="standard"` で前の作りに戻る
- Section Heading の眉（`eyebrow`）と Anchor Nav の題：大文字と広い字間（`--nf-letter-spacing-wider`）をやめた（オーナーの決定 O-01）
- Ocean の既定の Header・Footer・Hero を、深く潜る物語の構造に作り直した。`variant="standard"` で Base の作りに戻る（[Ocean › 構造](/themes/ocean#構造)）
  - Header `ocean`：56px（`--nf-header-ocean-height`）、面と線なし、ロゴとメニューボタンだけ（ナビは常に全画面のメニュー）。下へのスクロールで隠れ、上へで戻る。`menu`・`material`・`actions` を使わない
  - Footer `ocean`：ロゴ・リンク1行（`groups` を平らに）・著作権表示。`description`・`compactLayout`・`density` を使わない
  - Hero `ocean`：高さ 100svh（床 560px。`--nf-hero-ocean-height`・`--nf-hero-ocean-min-height`）、題は下寄せ。追加の props：`id`・`diveHref`・`diveLabel`
  - Ocean 用の部品：[Depth Section](/ocean/depth-section)・[Depth Gauge](/ocean/depth-gauge)。トークン `--nf-depth-section-min-height`・`--nf-depth-section-gauge-room`・`--nf-depth-gauge-tick`
  - 共通の Header.css・Hero.css・Footer.css から、使わなくなった Ocean の古い作り（素材のバー、ドロワーの塗り、深海の Hero、波線の Footer）を消した
  - AI 用ドキュメント・`check:pages`・`lint:docs` が `/ocean/*` のページも見る
- Ocean の地の文字色を、青みのない白（gray-98）にした（[Ocean「波頭の泡」](/themes/ocean#obs-ocean-whitecap)）
  - `--nf-color-surface-on-fill`・`surface-container-low`・`surface-container`・`surface-container-high`・`surface-overlay` の `on-fill`：250-95（`surface-container-high` は 250-98）→ gray-98
  - `on-surface-variant` は 250-75 のまま。強い文字は白、弱い文字は海の青

- 値の変更（R-1211b）
  - `--nf-calendar-count-size`：0.5625rem → 0.6875rem（11px で固定）。丸に収まらないとき（Moss の 28px の丸、狭い箱、文字を大きくしたとき）は点で出す。件数は日の名前で読み上げる
  - Calendar：点・件数のある月は、全部の日の数字を上げて行の上端をそろえる（点 0.1em、件数 0.3em）
  - Card `plain` の hover：画像に重ねる色 8% → 12%
  - Header：Moss の `standard` のメニュー・閉じるボタンの高さ 48px → 28px（`icon` も 28px の正方形）
  - Header：枠の太さ 1px → `--nf-size-line-surface`（Mist では枠なし）
  - Header：344px 未満の箱では、ラベル付きのボタンがアイコンだけになる。`.nf-header` は inline-size のコンテナ
  - Mist：info のアイコンが線になる
  - Footer ocean の `ambient="bubbles"`：3つ → 5つ、小さく薄く
  - DepthGauge（pc の `floating`）：現在の区画の名前を常に小さく出す
  - Shinkai：縦長の場（幅 / 高さ < 1.2）では、下の帯の筋と粒を弱め、下の沈みを強めた
  - Accordion：見出しと中身の字を、周りの本文の列にそろえた（trigger・panel に `margin-inline: -space-component-s`）。hover の面とフォーカスの輪は字の外に出る。trigger の角 = `--nf-shape-corner-s`
  - Dialog：本文がスクロールするときだけ、本文に `tabIndex=0`・`role="region"`・題の名前を付ける（キーボードでスクロールできる）
- [Effect の概要](/effects/overview)を読み手で分けた：一覧（SP は行、PC は Card。押すと Dialog）→ 使う前の決まり → 実装（エンジニア向け。Tabs と共通ルールの Accordion）
- サイトのトップの「構造」
  - 名前の下の日本語の説明を外した。名前は headline、見出し「構造」は本文の大きさのラベル
  - 見本は枠に入った小さな標本にし、どの幅でも名前・見本・矢印の列をそろえた
  - Demos と Assets はどの幅でも1行ずつ。320px では見本を隠す（Moss を除く）
- サイトのトップ（Ocean）の横長で低い画面
  - 写真を最初の画面の高さにして、クジラを入れた
  - スクリムをリードの右端まで保つ（文字は AA）
- Theme のページ：情景のカードに、何の図かを1行付けた。SP ではカードを 200px にした
- サイトの SP の縦積みの表：ラベルの列を 5rem にそろえ、ラベルを値の1行目（見本の行は見本の中央）に置く
- サイトの細部
  - Playground の SP の高さと「たたむ」の印
  - コードの右端のフェード
  - 目次の隠し方（フォーカスがあるあいだは隠さない）
  - 文字を大きくしたときのヘッダーのボタン
- `check:overflow` の 320・390、`check:tap-targets` の 375 は、タッチの SP として開く（スクロールバーは計測中だけ隠す）
- デモの操作（R-1211b）
  - 1024px 未満では、「デモ一覧へ」と「動きを止める」をページの上の段に置く。pc は右下に浮かせる
  - 上の段の地はページの地。ヘッダーとは線と余白で分け、字はヘッダーの線にそろえる
  - 「デモ一覧へ」はリンク。360px 未満では止めるボタンをアイコンだけにする
- デモの段組み（R-1211b）
  - 一覧の「原則」の節を消した。768px 以上では5枚目を2列分の幅にする
  - 桔梗・陽だまり・苔庭の段組みを、DS のグリッドと container に置き換えた
  - Whale Song の下層ページ：Hero を低くし、区画を中身の高さにした。Footer に海底の輪郭を出す
  - 陽だまり：Hero の文字と絵を分けた。360px 未満ではロゴの英字を隠す
- タッチのとき、本文のリンクは本文の行の高さで折れる（表のセルの中は今までどおり）
- `check:overflow` の 320・390 は、タッチと mobile を模して開く
- サイト：1023px 以下のヘッダーで、検索ボタンの面をメニューボタンにそろえた。地 = `surface`、枠 = `line-surface`、hover 8%・pressed 12% の重ね、Mist では一段暗い `surface-container` の地。メニューボタンにも hover・pressed の重ねを足した
- サイト：Effect の一覧と Dialog の Shinkai の見本を、光源と筋のまわりで切り取った
  - タッチのとき、Dialog の Shinkai は止まった1枚

#### 名前の移行

| 旧い名前 | 新しい名前 |
|---|---|
| `DeepWater`・`DeepWaterProps`・`DeepWaterPattern` | `Shinkai`・`ShinkaiProps`・`ShinkaiPattern` |
| クラス `.nf-deep-water` | `.nf-shinkai` |
| `/effects/deep-water` | `/effects/shinkai` |

#### 変えた値

| 値 | 前 | 後 |
|---|---|---|
| Shinkai（DeepWater）の既定の `pattern` | `deep` | `melt` |

### 修正
- Header：メニューからページ内リンク（`#id`）を選ぶと、フォーカスがメニューボタンへ戻り、次の Tab でページの先頭側へ引き戻されていた。行き先（`section` などは中の見出し）へフォーカスを移し、次の Tab はそこから続く。キーボードで選んだときは、行き先にフォーカスの輪が出る。Esc・閉じるボタン・別のページへのリンクは前と同じ（Codex N-005）。検査 `check:header-anchor` を足した
- Depth Gauge のページ：`floating` のとき、pc 未満でページの側が取る `scroll-padding-bottom` と、その例を足した（Codex N-005）
- Select：低い画面で一覧の高さに枠と余白が入っておらず、矢印キーで移った選択肢の下が切れることがあった。`scroll-padding` のあるページでは、ページも一緒に動いていた。一覧の高さから枠と余白を引き、位置を画面に固定した（`position: fixed`）。選択肢の全体が見え、ページは動かない（Codex N-005）。検査 `check:select-list` を足した
- 「フォームのエラー」のページ：見本で、エラーを全部直したあとに欄をまた誤った値に変えると、入力中のフォーカスがエラーのまとめへ移っていた。全部直ったら、次の送信までエラーを出さない（Codex N-005）。ページに表示するコードも同じ形に直した。検査 `check:form-errors` を足した
- Whale Song のデモのツアー予約：上と同じ直しを入れた。月を選ぶまでは、選べない「日」のエラーを出さない。「02」と入れた人数は「2名」と出す。受付の見出しに重なっていた Toast はやめた（Codex N-005）
- サイトのメニュー（1024px 未満）：Tab でメニューの最後を過ぎても閉じず、本文に移ったフォーカスがメニューの下に隠れていた。フォーカスがヘッダーの外へ出たら閉じる。開いているページのリンクを選んだときも閉じて、メニューボタンへフォーカスを戻す（Codex N-005）。検査 `check:site-menu` を足した
- サイト：Tab で移ったフォーカスが、ページの滑らかなスクロールが終わるまで画面の外に残り、Tab を押し続けると見えないまま進んでいた。Tab のときだけ、すぐにスクロールする。ページ内リンクは滑らかなまま（Codex N-005）。`check:site-menu` は動きの軽減あり・なしの両方で、キーを押した直後とスクロールが止まったあとを分けて見る
- 全画面のデモ（`/demos/*`）：上と同じ直しを `DemoShell` に入れた。Tab で移ったフォーカスがすぐ画面に出る。ページ内リンクは滑らかなまま（Codex N-005）。検査 `check:demo-focus` を足した
- Whale Song のデモ（1024px 未満）：Tab で移ったフォーカスが、画面の下に固定した深度計の下に隠れることがあった。深度計の高さの分だけ手前で止める（`scroll-padding-bottom`。Codex N-005）。`check:demo-focus` が深度計との重なりも見る
- サイト：Tab がページの端から反対の端へ一周するとき、フォーカスが滑らかなスクロールを待つことがあった。`DemoShell` と同じく、Tab のあと 150ms（ほかのキーを押すまで）はすぐにスクロールする（Codex N-005）
- 全画面のデモ：操作の結果の知らせが出るとき、次に押すボタンやタブが動いていた（Codex N-005）。苔庭の手帳のフィードでは「更新」を押すとすぐに知らせの場所を取り、1.2 秒後の結果を同じ高さで差し替える。Kikyo と陽だまりのダイアログでは結果の 1 行の場所を初めから空けておく。検査は `check:demo-focus` に足した
- Header のページ：`skipTo` に渡す値を「`#` ＋ 本文の `id`」と明記し、例に `<main id="main">` を足した（Codex N-005）。`#` のない `main` は別のページへのリンクになる。`check:pages` が、`#` の抜けと、ページにない行き先を拾う
- ErrorSummary：一覧が画面より高いとき（狭い画面・文字 200%）、送信で移ったフォーカスのあとに一覧の終わりが見え、見出しが画面の上に隠れていた。画面に入りきらないときは見出しから見せる。入るときの位置は前と同じ。`check:focus-scroll` に検査を足した
- 強制カラー（Windows のハイコントラスト）で見えなくなる状態を直した（Codex N-005）。検査 `check:forced-colors` を足した
  - Checkbox のチェック：塗りが枠の上に重なり、枠が消えていた。今はシステムの選択色（`Highlight`）で塗る
  - 押された Button・ToggleButton：ほかのボタンと同じ見た目だった。今は `Highlight` で塗る
    - 押されたボタンのフォーカスの輪も、ほかのボタンと同じ `Highlight` にした
    - 塗りのために付けた `forced-color-adjust: none` で、輪が Theme の色のまま残っていた。白地で ocean を見ると 1.48:1
  - Pager の端の矢印：使える矢印と同じ色だった。今は使えない色（`GrayText`）
  - Alert・Banner・Toast・Empty State・ErrorSummary の tone のアイコン：Theme の色のまま残り、Mist の `error` は背景と同じ色で見えなかった。今は文字と同じ `CanvasText`。検査にアイコン（3:1 以上）と文字（4.5:1 以上）を足した
- Table：`sticky` の表で、キーボードでフォーカスした行が固定の見出しの下に隠れないようにした（`scroll-padding-top`。Codex N-005）。見出しの行にボタンや入力欄があるときは、その高さの分を空ける
- アイコンのページ：検索欄に日本語を変換しながら入れると、変換中も一覧が絞り込まれていた。今は確定したときに 1 回だけ絞り込む（Codex N-005）。検査 `check:ime-search` を足した
- Footer（Ocean の `stage`）：画面を回すと、ブラウザが ResizeObserver の警告を出していた。今は測った値を次のフレームでまとめて書き込み、警告は出ない（Codex N-006）。検査 `check:footer-stage` を足した
- `webglField`：最初に色を読むとき、2D の canvas の描画と読み取りで画面が止まることがあった。今は `#rgb`・`#rrggbb` を計算で読み、ほかの書式は今までどおり canvas で読む（全 Theme の色の役割は前者。値は同じ。Codex N-008）。検査 `check:webgl-color` を足した
- Shinkai：動きを止めた状態で開いたページでは、「動かす」を押しても静止したままだった不具合を直した（Codex N-010）。`<html>` 以外の祖先に付けた `data-motion="paused"` と `still` は今までどおり静止のまま。検査 `check:shinkai-resume` を足した
- Shinkai・`webglField`：祖先に `data-motion="paused"` をあとから付けたり外したりしても、Shinkai が静止と動きを切り替える（Codex N-011）。今までは開いたときに 1 回だけ読んでいた。`useWebglField` の `still` は変わっても Canvas と context を作り直さない。検査 `check:webgl-still` を足した
- `motionScript`・`MotionPreference`：ほかのページで「動きを止める」を切り替えてから「戻る」で戻ると、`motionScript` だけのページには変えた選択が反映されなかった。今はブラウザがページを復元したとき（bfcache）に保存した選択を読み直す（Codex N-009）。検査 `check:motion-bfcache` を足した
- `webglField`・Shinkai：WebGL の context を失っている間に大きさが変わると、背景が白くなる不具合を直した（Codex N-012）。復帰するまで Canvas を隠し、要素の CSS の背景を見せる。Canvas に付けてあった `visibility` は復帰で元に戻す。検査 `check:webgl-lost` を足した
- リンク・ボタン・入力欄・選択欄・Checkbox・Radio・Switch・Pager：Tab で移動すると、フォーカスの輪が画面の端で 2〜4px 欠けることがあった。フォーカスしている間だけ上下に `scroll-margin-block`（`--nf-space-component-s`）を持たせた（Codex N-013）。検査 `check:focus-scroll` を足した
  - 詳細度は 0。利用側で `scroll-margin` を指定していれば、その値になる
  - `#id` で開いた要素（`:target`）には付かない。アンカーの着地の位置は変わらない
- Table：スクロールする表の領域にもフォーカスしている間だけ同じ余白を持たせた（Codex N-013）。表の中を操作したときの横の位置は変わらない
  - 表が画面より高いと、輪は画面に入りきらない。`maxHeight` を `min(22rem, 70dvh)` のように、画面の高さでも抑える
- Table（`stickyHeader`）：行から Shift+Tab で見出しの並べ替えボタンに戻ると、ボタンが画面の端で欠けたり、画面の外に残ったりすることがあった（Codex N-013）。固定した見出しの下に行を出すための `scroll-padding-top` が、見出しのボタンにも効いていた。見出しの中にキーボードのフォーカスがある間は 0 にした。表の行が余分に送られることもなくなった
  - 行へ移ると元の余白に戻る。`style` で指定した `scroll-padding-top` はそのまま優先される
- Textarea：Tab で入ると、欄の一部が画面の外に残ることがあった（文字 200% の 8 行の欄で最大 139px）。ブラウザは欄ではなくカーソルの行を見える位置に合わせ、`scroll-margin` は働かない。今は Tab で入ったときだけ、欄の全体が見える位置までスクロールする（Codex N-014）。`check:focus-scroll` に Textarea の検査を足した
  - クリック・タップ・`focus()`・入力中には働かない。欄が画面より高いときは、ブラウザが合わせた位置のまま
  - iframe の中の最初の欄に、外のページから Tab で入ったときも同じ。Tab のキーを離したときにスクロールする。外の文書は参照しない
- Table：スクロールする領域の名前を、`caption` の id を指す `aria-labelledby` にした。`caption` が要素（`<span>` など）のときも名前が付く。今までは文字のときだけ `aria-label` で付けていた（N-001）
- Table のページ：「スクロールする表の名前」の見本で、ボタンと表の間隔が定義のないトークン（`--nf-space-layout-s`）のため 0 になっていた。`--nf-space-2xs` にし、ボタンを前に出す `z-index` を外した。タッチの画面でボタンの見えない範囲（44px）が表に隠れない間隔の決め方を書いた（N-003）
- `webglField`：`maxFps` が 30 のとき最初のフレームが描かれない不具合を直した（60fps の動きは変わらない）

- Header のドロワーで、Tab がドロワーの外へ出ないことを確かめた（H-HDR-01）
- `nav.ts` の Section の `description`（使われていなかった）を消した

- 足さないと決めたもの（依頼6。要る場面が出たら足す）
  - Shinkai・`webglField` を catalog・Playground に載せる（写真の URL の型が要る）
  - Utakata `fit="width"` の JavaScript なしの幅合わせ（いまは `--nf-utakata-fit-compact-size` で読める）
  - Footer の `logoVisibility="hidden"` を moss・mist に広げる（いまは standard・ocean だけ）
  - photo の光の筋の位置の prop（`beam`）、Header ocean の全画面メニューの `linkHover`・`bubble`
  - Hero の高さの選択肢（Whale Song の下層ページは、デモの側で `--nf-hero-ocean-height` を下げた）

### 移動
- `webglField`・`useWebglField` を playground から `src/effects` へ移し、export した（[webglField](/effects/webgl-field)）。中身は同じ（上の修正を除く）で、サイトのトップの KV（bubble-net）の見た目は変わらない

## 0.3.0 - 2026-12-10

### 追加
- 関係で選ぶ余白 `--nf-rhythm-*`（[Rhythm](/styles/rhythm)）
  - `tight`（まとまりの中）・`group`（同じ階層どうし）・`lead`（ページの題 → 本文）・`section`（節どうし）
  - 値と画面幅での縮み方は Theme が決める。Base = `2xs`・`m`・`xl`・`section` は pc 未満で `3xl`、pc で `4xl`
  - Moss = `section` は `3xl`。画面幅で縮まない。Ocean = 下の「変更」
- Stack：子を縦に並べ、`gap`（`tight`・`group`・`lead`・`section`。既定 `group`）で離す。`as` で `ul`・`ol` など
- Section の `gap`：本文の子どうしの関係。省略時は今までどおり
- Prose の `textMediaGap`・`mediaGap`・`measure`（クラスでは `data-text-media`・`data-media-gap`・`data-measure`）
  - 画像 = 直下の画像のブロック（要素が画像だけの `<p>`・`.nf-prose-media`・`figure`・`picture`・`img`・`video`）。省略時は今までどおり
  - `measure`：文 = `--nf-prose-measure`（40rem）まで、画像 = Prose の全幅（画像の元の大きさまで）
- nfds-lint の `--prefer-rhythm`（`nfds-lint.json` では `preferRhythm`）
  - ページの CSS の margin・padding・gap にある `var(--nf-space-<段>)` を警告（`space-step`）
  - 警告は終了コードに数えない。既定では検査しない
- Theme `mist`（[Mist](/themes/mist)：霧に包まれた灰色の庭。light / dark）
  - 色 = 無彩色の gray・white・black だけ。状態 = アイコンの形・文字・濃さで区別
  - 余白 = 全段で、ほかの Theme のいちばん広い値以上。角 4px、Effect なし
  - `outline-variant` = 地とのコントラスト比が light・dark とも約 1.4（light 85・dark 15）
  - 新しいトークン。既定 = 今の値で、Base・Moss・Ocean の見た目は変わらない
    - 線：`--nf-size-line-surface`・`--nf-size-line-rule`（1px。Mist = 0）
    - 面：`--nf-color-card-fill`・`--nf-color-outline-disabled`・`--nf-color-*-container-icon`
    - 入力欄：`--nf-size-field-error-icon`（エラー文の記号）・`--nf-size-control-focus-offset`
    - Header・Footer：`--nf-size-header-*`・`--nf-size-footer-link-column-min`
    - Card：`--nf-size-card-padding`（Mist = 24px）。primitive に `--nf-ref-dimension-96`
    - Banner：`--nf-size-banner-stack-gap`（縦に並べた間。既定 0、Mist = `space-4xs`）
    - Calendar：`--nf-size-calendar-error-dot-hole`（error の点の穴。既定 0% = 塗り、Mist = 45% = 輪）
  - Footer の上と著作権表示の上の線も `--nf-size-line-rule`（Mist = 0）
- Header の `menuButton`：`'icon'` = メニュー・閉じるボタンをアイコンだけの正方形に（48 × 48px、`--nf-header-menu-button-icon-size`。角 = `--nf-shape-menu-button`）
  - 名前 = `aria-label`（`menuLabel`・`closeLabel`）。`menu="always"` の閉じるボタンはメニューボタンと同じ位置・同じ大きさ
  - 既定 = `'label'`（今までの「≡ メニュー」）。見た目の変更なし
- Card の `variant="plain"`：枠線・面・影なし。余白と並び（画像 → 分類 → 見出し → 本文）でまとめる
  - 画像の角 = `--nf-shape-card`。リンク付きの hover = 見出しの下線＋画像に `surface-on-fill` 8%（`@media (hover: hover)` の中だけ）。カードは動かない
  - フォーカスの outline = 画像と文字の外形（offset `--nf-space-component-s`）。並べる余白 = 列 `--nf-space-xs`・行 `--nf-size-card-plain-row-gap`（新しいトークン。Base・Ocean = `space-s`、Moss = `space-m`）
  - 既定 = `standard`。見た目の変更なし
- サイトのトップの情景に写真の層（Ocean から。H-03 のザトウクジラ）
  - Theme のページの Ocean のカードにも同じ写真
  - PC：文字の側を `--nf-color-scene-sky` で沈める。タブレット・SP：写真は上の帯、文字はその下
  - 部品・トークンは変更なし
- Calendar の `legend`：表の下に予定の点の凡例（`tone` ごとの名前）。既定はなし
- 素材の粒 `--nf-material-grain`（Base = 紙・Moss = 霧・Ocean = 砂）
  - ノイズのタイル。不透明度 = 平均 3% 以下、1x の画面 = 0.8 倍
  - 使う面：Header（`material`・ocean）・AppHeader（`sticky` ＋ `material`）・Dialog・Sheet
  - `prefers-reduced-transparency: reduce`・印刷で外れる
  - 見た目の変更：Dialog・Sheet の面に既定で粒（Moss = 霧の細かい粒）。外す = `--nf-material-grain: none`
  - Header（standard）・AppHeader は `material` なしなら不透明・粒なし。Toast（tone の面）は粒なし
  - サイトの地 `--site-bg` に `scene-light` 3%
- 404：Layout のまま、季節の一行（4行）とホーム・Components への戻り先、検索の ⌘K。`/demos/*`・`/components/*` の未知の URL も同じ。声の規則を WRITING_RULES.md に追加
- Ocean の文字に情景の差：見出しを大きく・静かに、本文を大きく（由来 = Ocean の観察「深い・静か」「大きい」）
  - 値の変更（Ocean）
    - `--nf-typescale-headline-size` = 32px → 40px（tablet 以上。SP は 24px のまま）、`--nf-typescale-headline-weight` = 700 → 500
    - `--nf-typescale-headline-sm-size` = 32px → 40px（tablet 以上）、`--nf-typescale-headline-sm-weight` = 700 → 500
    - `--nf-typescale-body-md-size` = 16px → 18px（tablet 以上）
- アンカーの移動の距離の規則：画面の高さ × 2 を超える移動 = すぐに移動し、着地の強調だけ（`anchorScrollSmooth`・`ANCHOR_SMOOTH_MAX_VIEWPORTS`。`useAnchorLanding`・AnchorNav が使う）
- アイコンの線を、囲む文字の太さに連動（/assets/icons に3 Theme の比較）
  - トークン `--nf-icon-weight`：初期値 = 本文（`--nf-typescale-body-md-weight`）
  - `weight` なしのアイコンが従う：400–500 → regular、600–700 → semibold
  - 文字の太さに置き換える場所：`.nf-typescale-*`（src/icons/icon.css）
  - 同じく部品のラベル：Button・Accordion・Tabs・Tag・EmptyState・Carousel
  - 同じく：Select の選択中の項目
  - 同じく：Header のメニュー、tone の操作ボタン（Alert・Banner・Toast）
  - 同じく見出し：Navigation（現在地 = bold）・Card・Dialog
  - Alert の題は 500 なので見た目は変わらない
  - トークン `--nf-icon-line-cap`・`--nf-icon-line-join`：Shape の `inner` が丸いあいだ = round
  - 見た目の変更：文字 600–700 の横のアイコンが semibold になる
  - 該当：Base・Moss の見出し、Card・Dialog の見出し、Navigation の現在地
  - 部品のラベル（500）と本文の横は変わらない。Moss の部品も同じ
- `Reveal` の `stagger`（0〜5）と `staggerStyle(index)`：Reveal に時差
  - 1段 = `shimmer` ÷ 3、最大5段（`swell` の時間以内）
  - Theme の `shimmer` から Moss は短く・Ocean は長く。reduced motion・一時停止は 0
- Themes の概要に「並べて見る」：同じ内容を3つの Theme で並べる。対象 = 情景と Effect・見出しと本文・ボタン・カード
  - 1つずつ（タブ）と light / dark の切り替え。値はトークンと `defineTheme` から
- Demos：カードのサムネイルがデモの最初の画面に広がる遷移（戻ると縮んでカードへ）。View Transitions のないブラウザ・reduced motion・一時停止 = すぐに切り替え。読み込み中のサムネイル = その Theme の情景の色と一行
- サイト内の検索：ヘッダーの「検索」・⌘K（Ctrl+K）・`/`。対象 = ページ名・部品の別名・見出し・トークン名（表の行へ移動）
  - 部分一致。かな・カナ・全角半角を区別しない。索引はビルド時
- 部品ごとの由来（V5-06）：部品ページと Icons の「由来：」= 値 ← 観察の言葉 → トークン（1〜2項目）。観察ノートの各観察に id（`#obs-…`）。リンクで着くと強調
  - 着地の強調の広がり = `--nf-landing-spread`（既定 `--nf-space-component-xs`。見た目は変わらない）
- 観察 → 言葉 → 値のリンク（V5-05）
  - 部品ページ（Components・Dashboard）の「根拠」に「由来」の1行。動き = 名前、形・文字・色・影・素材 = 分野と Theme の観察ノート
  - Icons の「角と線の端」に由来の行
  - Principles の「体現しているもの」に Motion・Material の観察ノートと観察の実験室
  - Motion のページに「媒質の物理」：5つの名前 × Base（空気）・Ocean（水）・Moss（地面）。値はトークンから
  - Themes の概要の「6分野の比較」をトークンと `defineTheme` から作る（行に「動き：current」）
  - 観察ノート：Base に空気の振る舞い、Moss に摩擦・湿った葉の照り・低い起伏
- `AccordionItem` の `headingLevel`（2〜6。既定 3）
- 昇格の実例（V5-05）：Playground の試作 Friction（地面の摩擦）→ Moss の `current`
  - Primitive `--nf-ref-easing-out-friction` = `cubic-bezier(0.33, 0.67, 0.67, 1)`（一定の減速）
  - 値の変更：Moss の `--nf-motion-current-easing` = `in-out` → `out-friction`（Base・Ocean は変えない）
    - 変わる動き（Moss）：Tabs・Accordion・Switch・Select
    - 同：Toast・Carousel・Komorebi（dark）
- 観察の実験室（V5-02）：Effect と作品の段階（試作 → Beta → Theme の既定）・つながり先
  - データ = `site/src/playground/lab.ts`。表示 = Playground・Effect のページ・作品のページ
  - 段階の基準 = Playground のページ
- 昇格の実例（V5-04）：Playground の試作 Terminal（水の中の終端速度）→ Ocean の `settle`
  - Primitive `--nf-ref-easing-in-terminal` = `cubic-bezier(0.16, 0, 0.42, 0.32)`
  - 値の変更：Ocean の `--nf-motion-settle-easing` = `in-out-gentle` → `in-terminal`（Base・Moss は変えない）
  - 値の変更：ページ遷移の入りの遅れ = `settle` × 0.5 → × 0.75（全 Theme。古いページとの二重写りをなくす）
- Theme の差を6分野に（V4-05）：Themes の概要に「6分野の比較」（文字・形・動き・素材・既定の部品・Effect）
  - トークン `--nf-letter-spacing-heading`・`--nf-font-feature-heading`（部品の題）。Ocean = 0.04em・`"palt"`
    - 対象：Hero・Section Heading・Card・Dialog
    - 対象：Sheet・Header のドロワーとメニュー
  - トークン `--nf-shape-drawer` = corner-l（Header のドロワー・Sheet の、ページ側の角）
    - 値の変更：Header のドロワーの角 0 → corner-l（Base 16・Moss 8・Ocean 24）
  - Ocean の形：card 24・corner-m 16・corner-l 24（Primitive `--nf-ref-radius-24`）
  - Moss の既定の Effect = Hotaru（`defineTheme` の `effectProps`：`primary`・0.4・0.8・12匹・0.4）、dark のみ（`effectModes`）。`check:effects` に各 Theme の既定の Effect × 描く Mode
- デモの動き（V4-04）：4つのデモにアンカーの移動（`DemoShell` で `useAnchorLanding`）。`landOnAnchor` は区切り（`section`・`article`・`aside`）をその見出しに着地させる。Motion のページに「デモの動き」の表
  - デモの Dialog の入り = `swell`（`surface` の上書きをやめた）。Reveal の時差 = `shimmer` ÷ 3・5段まで・横に並ぶ幅だけ
  - Whale Song：ページ遷移 = 型どおり（出 `settle`・入 `surface`）
  - Whale Song：別ページの `#` = 遷移のあとで着地、財団についての深海の鯨 = 止まった絵
  - Kikyo の紋 = Hero を通る間だけ回る。Section Heading の題 = 文字の幅（`width: fit-content`）
  - 検査 `npm run check:demo-motion`：デモの transition・animation の時間と緩急の直書き0
  - Kokeniwa の SP（767px 以下）：予定タスクを予定の直後に（保存した並び順も）
- デモ Kokeniwa（V4-03）
  - 予定：`TabsList` で月 ⇄ 一覧、`Calendar` で選んだ日 → 予定タスク
  - 苔の区画とメモの詳細：`Sheet`・`Switch`・`Textarea`。メモの削除：`ConfirmDialog`
  - フィードの同期の失敗：`Alert` と再試行
  - 記録・保存の `Toast`（取り消す）、並び替えの `Tooltip`
- デモ Whale Song の複数ページ（V4-02）：トップ・研究・尾びれの図鑑・ウォッチング・財団について（`/demos/whale-song/*`）。`Header menu="always"`、ページの間 = `startViewTransition`（沈んで浮かぶ）、図鑑の `Tabs`・`Sheet`、予約のフォーム（`ErrorSummary`・`Checkbox`・`Toast`）
  - ハッシュつきの URL で直接開くと、その節へ。旧い1ページの `#support` などは移った先のページへ
- デモ Hidamari（陽だまり、V4-01）：Base の1ページのギャラリー `/demos/hidamari`。観察 → 言葉（Style）→ Effect → 部品 → Theme → デモ
- SP の当たり判定（V3-09）：`pointer: coarse` で全操作要素 44 × 44px（見えない範囲。見た目は変えない）
  - 2.5.8 の例外（24px 以上）
    - 文中のリンク
    - Date Grid・Activity Grid・Calendar の日
  - 検査 `npm run check:tap-targets`（例外 `scripts/tap-target-exceptions.json`）
- Alert・Banner（Beta）。ガイド「フォームのエラー」
  - 4つの重さ（`info`・`success`・`warning`・`error`。色＋塗りのアイコンの形）・`live`（`alert` / `status` / `off`）
  - Banner：閉じるボタン。`ErrorSummary`：送信時のエラーのまとめ（欄へのリンク・フォーカス）
- Toast（Beta）：`ToastProvider`・`useToast()`・`toast()`・`createToaster()`。キュー（上限3）・tone と文字数で決まる時間・F6 で領域へ。開いている Sheet・Dialog のフッターを覆わない
  - 同じ id は置き換え（渡さない項目は既定に戻る）。`toast.update` は渡した項目だけを変える
- Empty State：`tone="error"`・`onRetry`・`retryLabel`・`live`。Select：`description`・`id`。Checkbox：`description`・`error`（`required` で `*`）
- Sheet（Beta。Base UI Drawer の上）：`side`（`auto` = SP 下・768px 以上 右）、下の段 `detent`（`half` / `full`。ドラッグと段のボタン）、`SheetClose`
  - 入り `swell`・段の切り替え `surface`（Ocean はスプリング）・出 `settle`。トークン `--nf-sheet-*`（幅・つまみ）
- Calendar（Beta）：月の送り、単一・期間の選択、予定の印（点・件数）、選べない日、`locale`（`Intl`）
  - キー操作 = APG の Grid。SP の日の当たり判定 = 高さ 44px。Date Grid のページに使い分け
- Header：`menu="always"`（全幅でメニューボタン → 全画面のメニュー。項目は `surface` の時差）・`closeLabel`。既定 `responsive` は今までどおり
- Header：ルートに `scroll-padding-top`（`--nf-header-height` + `--nf-space-component-m`。2.4.11）。ドロワー・メニューは囲む `NatureTheme scope="element"` の Theme を引き継ぐ
- Tooltip・Switch・Textarea（Base UI の上）。`Tooltip`（`content`・`side`・`delay`）・`TooltipGroup`（隣はすぐ開く）・`TOOLTIP_DELAY`、`Switch`（`description`・`placement`）、`Textarea`（`rows`・`autoResize`・`maxRows`・`showCount`）。トークン `--nf-switch-travel`・`--nf-switch-thumb-gap`・`--nf-tooltip-max-width`
  - Textarea：文字数 = 入力欄の下の1行目の右、説明・エラー = 左。DOM = `.nf-textarea__footer` > `.nf-textarea__messages`（説明・エラー）＋ `.nf-textarea__count`

- Anchor Nav（Beta）：ページ内の目次。現在地（`aria-current="location"`）・縦・横・`auto`・`landOnAnchor` の着地、判定のフック `useAnchorSpy`、トークン `--nf-anchor-nav-width`
- Section（Beta）：1ページの節の枠。番号と線・Section Heading・余白の段（`spacing` = `l` / `xl`）
- Tabs：`TabsList`（一覧だけ。外の内容を `value` / `onValueChange` で切り替え）・`TabsRoot`・`TabsPanel`。`Tabs`（`items`）はそのまま
- Dialog：`size`（`s` 400px・`m` 560px 既定・`l` 800px・`full`。`--nf-dialog-width-s` / `-l`）
- `ConfirmDialog`：確認用（`alertdialog`。初めのフォーカス = キャンセル、確定の色 = `error`）
- アイコンの仕組み `src/icons`：1アイコン = 1ファイル（24 グリッドの形）。
  - 共通の枠 `<Icon>`：`size` 16 / 20 / 24・`weight` regular / semibold・`filled`・`label`
  - export：`Icon`・`iconList` と13個（名前は今までと同じ。新しく `SortIcon`）
- Icons のページ（Beta）：グリッド・線の太さ・角・配置4種・状態・モチーフとの分離・一覧
- アイコン18個
  - 場所・人：home・calendar・bell・user・settings
  - もの：clock・lock・eye・search・monitor
  - 状態：info・success・warning・error
  - 操作：dice・shuffle・reset・link
  - 塗りの中の線は塗りのとき抜く（`cut`）。情報・成功・警告・エラーは外形でも分ける（円・円・三角・八角形）
- アイコン13個（単純な形）
  - 矢印：arrow-up・arrow-down・arrow-left・arrow-right
  - 足す・取り込む：plus・download・copy・edit
  - 整理・表示：trash・filter・expand・collapse・refresh
  - trash は塗りのとき縦線を抜く（`cut`）。collapse は expand と同じ四隅で内向き、refresh は reset の左右反転（向きで区別）
- Icons のページの一覧：格子の表示と、選んだアイコンの詳細。検索（名前・意味・別名）
- 線の多い形（`dense`）は 16 の semibold でも regular（1.5）で描く
- `npm run check:icons`：仕組みの外のインラインの `<svg>`（許可リスト以外）と、線の太さの種類を検査
- 動きの一時停止（WCAG 2.2.2）：`MotionPreference`（保存キー `storageKey`、既定 `nf-motion`）・`MotionPauseToggle`（「動きを止める」/「動かす」）・`useMotionPaused`・`useMotionPreference`・`setMotionPaused`・`isMotionPaused`・`subscribeMotionPaused`。状態 = `<html data-motion="paused">`
- `/server`：`motionScript()`・`buildMotionScript()`（保存した一時停止を描画前に反映）
- `/effects`：`motionOffQueries`・`isMotionPaused`・`subscribeMotionPaused`
- Motion Pause Toggle のページ（Beta）。サイトのヘッダー（表示のポップオーバー・SP のメニュー）とデモ（Kikyo・Whale Song）に置いた
- 重なりのトークン `--nf-layer-*`（z-index）。値は今までと同じ
  - `sticky` 40（Header）・`header` 50（AppHeader）
  - `overlay` 100（モーダルの幕）・`dialog` 101（Dialog・Header のドロワー）
  - `popover` 110（Select）
  - Tailwind：`z-nf-sticky`・`z-nf-header`・`z-nf-overlay`・`z-nf-dialog`・`z-nf-popover`
- `--nf-size-dialog-width`：Dialog の幅 560px（`--nf-ref-dimension-560`。値は今までと同じ）
- Moss の文字とサイズの段。既存の段の値は変えない（この変更だけを比べたとき、koon-dashboard の見た目は変わらない。0.3.0 全体の差は下の「アイコンの見た目」・「変えた値」と `/dev` の一覧の行の増加：文字 12→18段、余白 19→25段）
  - primitive：`font-size` 11・15・18・20・40・48、`line-height` 145（1.45）、`dimension` 14
  - Theme にしかない段：ほかの Theme では下の表の「ほかの Theme」の段と同じ値

| トークン | Moss（大きさ / 行間 / 太さ） | ほかの Theme |
|---|---|---|
| `typescale-display-xl` | 48（SP・tablet）/ 64（pc）/ 1.2 / 700 | = `display-lg` |
| `typescale-headline-sm` | 20 / 1.3 / 600 | = `headline` |
| `typescale-title-xl` | 18 / 1.3 / 700 | = `title-lg` |
| `typescale-title-sm` | 15 / 1.45 / 600 | = `title-md` |
| `typescale-body-xs` | 11 / 1.45 / 400 | = `body-sm` |
| `typescale-label-xs` | 11 / 1.3 / 500 | = `label-sm` |
| `size-control-xs` | 24 | = `control-s`（36） |
| `size-control-l` | 40 | = `control-m`（48） |
| `size-icon-xs` | 12 | = `icon-s`（16） |

- アイコンの大きさ `--nf-size-icon-s / -m / -l`：Base・Ocean 16 / 20 / 24、Moss 14 / 16 / 20
- Tailwind：`text-nf-display-xl`・`text-nf-headline-sm`・`text-nf-title-xl`・`text-nf-title-sm`・`text-nf-body-xs`・`text-nf-label-xs`、`h-nf-control-xs`・`h-nf-control-l`、`size-nf-icon-xs / -s / -m / -l`
- 動きの遷移の仕組み `src/motion`
  - `useAnchorLanding`・`startAnchorLanding`・`landOnAnchor`：ページ内リンクのスクロールの動きと、着地した見出しの強調
  - `startViewTransition`・`VIEW_TRANSITION_ATTRIBUTE`：View Transitions（ページ = `settle` → `surface`、名前つきの要素 = `swell`）。API のないブラウザ・reduced-motion・一時停止 = すぐに切り替え
  - `motionAllowed`
- Motion のページ
  - 原則：目的・時間・振り付け・表現は1ページに1回
  - 名前と目的・Theme ごとの動き・遷移のパターンと見本・由来（観察ノート5件）
- イージング `--nf-ref-easing-spring-buoyant`：`linear()` によるスプリングの近似。`linear()` のないブラウザでは `out-buoyant`
- サイト：ページ内の目次（1280px 以上）、アンカーの移動の動き、ページ遷移（View Transitions）
- 素材のトークン `--nf-material-*`（`tokens/semantic/material.json`）。使ってよいのは操作の層（Header・AppHeader・Dialog・Sheet・Toast・Popover）だけ

| トークン | Base | Moss | Ocean |
|---|---|---|---|
| `material-blur` | 12px | 8px | 20px |
| `material-opacity` | L 86% / D 80% | 92% | 78% |
| `material-edge-color` | L white / D `surface-on-fill` 22% | L white / D `surface-on-fill` 14% | `tertiary-fill` 36% |
| `material-edge` | 光の来る側の内側 1px（`--nf-light-angle` 27deg） | 同（27deg） | 同（8deg） |
| `material-scrim-blur` | 2px | 4px | 6px |

- 情景の色 `--nf-color-scene-*`（Theme × Mode ごと）
  - 名前：light・sky・beam・dust・leaf・earth・glint
  - 値 = サイトのトップの絵の色。Tailwind には出さない
- Header：`material`（`standard` のバーを素材に）。AppHeader：`material`（`sticky` のときだけ。既定 `false` = 今までどおり不透明）
- Material のページ（Style。Beta）：原則・使ってよい場所・見本・由来（観察ノート3件）。Color のページに「情景」の表
- `npm run check:contrast`：情景の上の文字（トークンにする前の値以上）と、素材の帯の上の文字（背後が最も濃いとき。本文 7:1・補足とリンク 4.5:1）
- Calendar のラベル `labels.eventsByTone`
- トークンの値の中の参照：`color-mix(in oklab, {color.surface.fill} 72%, transparent)` のように、CSS の値の中に `{参照}` を書ける

### 変更
- Theme `stone` の名前を `mist` に変えた（2026-12-08 にサイトへ出した名前。`data-theme="stone"` と `stoneTheme` は使えない）
  - 由来を「霧に包まれた庭」に書き直した。トークンの値は変えていない
  - サイトの `/themes/stone` は `/themes/mist` へ転送する
- Panel：枠の太さ = `--nf-size-line-surface`、footer の上の線 = `--nf-size-line-rule`
  - Mist では枠と footer の線が消える。Base・Moss・Ocean の見た目は変わらない
- サイトの版の番号：トップと About は package.json の `version` を読む
- `--nf-shape-menu-button` = `corner-m`（Base 12px・Ocean 16px・Moss 6px・Mist 4px）。Header のメニュー・閉じるボタンと、サイトのヘッダーのメニュー・検索のボタンが角丸の四角になる
  - Ocean の上書き（50%）は消した
- サイトのトップの「構造」の一覧
  - 説明を短くした（例：Style =「色・文字・形・動き」、Components =「画面の部品」、Demos =「サイトの見本」）
  - SP（767px 以下）：行の上下の余白を1段ずつ広げた（Base 12px → 24・32px。広い Theme（Mist）は Base の値で止める）
  - SP の見本を幅 control-s × 8/3（Base 96px）の1列にそろえた
    - Effect の帯はこの幅いっぱいに、色の丸・Demos の箱は等しい間で並べる。ロゴの文字は2行
- サイトのトップの注：「React と Base UI で作り、…」の行を消した。状態の行は Beta の印と版だけにした
- Ocean の余白（`--nf-space-*`）を Base から分ける（[由来](/themes/ocean#obs-ocean-mass)）。Ocean のページの間が変わる
  - 塊の中を詰める：`3xs` = 6 → 8px、`2xs` = 8 → 12px（Base 12 → 16px）
  - 塊の間を長く：`l` = 84 → 96px、`xl` = 104 → 136px（左から SP → pc）
  - 同じく：`2xl` = 136 → 168px、`3xl` = 168 → 212px
  - `--nf-rhythm-section` = SP `3xl`・tablet 以上 `4xl`（Base は pc 未満で `3xl`）
- Prose の中の `figure`：外側の余白 = 段落と同じ（ブラウザ既定の左右 40px をやめる）。`figcaption` = body-sm・`on-surface-variant`
- サイトのトップの「構造」の整列（題・線・ラベル・説明・見本・矢印を左右の2本の線に）
  - 1023px 以下 = SP の組み方。1280px から、トップのヘッダーを構造の列に揃える
  - 題・リード・注・ロゴ・ラベルの頭の字の左の余白を打ち消す
  - 大きな文字（200% など）：行が入らないときは見本を隠し、2段の組み方に。SP のロゴは語の区切りで省略し、メニューボタンはアイコンだけに
- サイトのヘッダー：入らない項目は「その他」へ（Principles・Playground も）。「その他」の一覧は中でスクロールし、続きがあると分かる高さで切る
  - タッチ端末で、中身のない「その他」が出ていたのを修正。SP のメニューの Playground の上の線をほかの線に揃えた
- サイト全体を Beta に
  - トップの Hero の注の下と About の冒頭に、Beta の印と一文
    - 一文 = 版（0.2.0）と、変わりうるもの（部品・トークンの名前・値・見た目）。About は変更履歴へのリンクつき
  - Beta の印の形を1つに：ヘッダー・題・カード・表とも、角 4px・1px の線だけ（`currentColor`）・太さ 500。`StatusBadge` の塗りのピルと、stable・draft・planned の塗りの CSS を削除
  - ステータスをすべて Beta に
    - Logo のページ = planned → beta
    - Playground の段階の印（`LabStageBadge`）= いまの状態は Beta
    - 経緯の表と「段階」の表 = 当時の段階名（`history`）
    - 経緯の表の段階の印：試作 = 破線、Theme の既定 = 線＋薄い地
- サイトのページの整理
  - 題の下の「受け継ぐ原則」「上の層」の表示と `Lineage` を削除（frontmatter の `principles`・`from` は残す）
  - Components の概要：冒頭の「原則」の節とインストールの節を削除し、リードの一文に。インストールは Getting started の「入れ方」（旧アンカーは転送）
  - About・Logo にリード。About の免責は冒頭の Beta の段落を指す
  - リード（`.doc-lead`）と About の Beta の段落を文節で折り返す（`word-break: auto-phrase`。リードは `text-wrap: balance`）
- 見た目の変更（全 Theme）
  - Header：pc で、ロゴ・ナビ・操作が1行に入らないとき、ナビをメニューに畳む（1行に入るときは今までどおり）
  - Card：見出しと本文を文節で折り返す（`word-break: auto-phrase`）
    - 見出し = `text-wrap: pretty`、本文 = `balance`（文末の1〜2字を残さない）
  - Themes の「並べて見る」：40rem 以上は 2 × 2。各見本の上に Theme の名前
    - 本文の見本は文節で折り返し、行の長さを揃える。Effect のない Mist の情景は、石が一つと札
  - サイト：Banner の tone の見本の順 = error・warning・info・success
  - サイト：Header の見本の本文を `--nf-grid-margin` に揃えた（全 Theme）
  - サイト：トップの Demos の見本は狭い行（16.9em 以下）で3枚
    - Ocean の 1280px は Mist を足す前と同じ3枚
  - Field.Error：エラー文の頭に記号の要素（`--nf-size-field-error-icon`）
    - 対象 = TextField・Textarea・Select・Checkbox
    - Base・Moss・Ocean = 幅 0 で、見た目は同じ
  - Playground の「動きを減らす」の帯の Button：帯の文字色と枠（ToneAction と同じ見た目）
  - Playground の操作の帯：ボタンの言葉を折らず、入らないときはボタンごと次の行へ
    - SP（360px 未満）は「ランダム」を1行目に
  - Do / Don't：見出しの前に ✓ と ✕ のアイコン（色だけで分けない）
  - サイト：メニュー（ドロワー）の Theme の切り替えを 2 × 2 に（4つが画面に入る）
  - サイト：ヘッダーの余白と本文の横の余白（`--site-main-pad`）に Base の値の上限。Base・Moss・Ocean の値は同じ
  - サイト：Themes の概要の表の順を、「並べて見る」と同じ Base・Ocean・Moss・Mist に
  - サイト：トップの SP（767px 以下）の横の余白は 24px まで。360px 未満は Footer の余白も 24px
  - サイト：メニューの Theme の 2 × 2 の外の角 = ボタンの半径＋内側の余白＋線（モードの切り替えと同じ）
  - サイト：Logo の「準備中」の箱の角 = `--nf-shape-card`（Moss・Ocean の角も変わる）
  - サイト：部品のページの「使いどころ」の「使わない」の頭を ✕ のアイコンに
  - サイト：ヘッダーのバーで、いま見ている節を「その他」へ送らずに残す
  - サイト：表示の切り替えの「動き」のラベルを、テーマ・モードと同じく切り替えの行の中央に
- サイトの Mist の見た目
  - ヘッダーの検索・メニューのボタンを線の代わりに地（`surface-container`）で示す
  - Theme のページの見本（Hero の言葉、6枚のカード、カードごとに違う6つの絵）
  - トップの線をなくし、地の濃さで分ける（行の高さは同じ）
    - 対象 = 段の区切り、Demos と Assets の間、Guidelines と Playground の間
  - 次の線をなくし、地を1段濃くする
    - 表示の切り替え（Theme・モード）、Playground の「ランダム」の組
  - トップの最初の段の上端の明るい縁（内側の 1px）を出さない（`line-rule` の太さで描く）
- Calendar：`legend` を渡すと、日の名前に凡例の名前ごとの件数（例「予定1件、期限1件：…」）
  - 凡例に名前のない tone の予定がある日は、今までどおり `events`（tone を分けない件数）
- AI 向けの `ai/DESIGN.*.md`：card の地・内側の余白・枠を、Theme の実際の値（`card-fill`・`card-padding`・`line-surface`）に
- Header：1行に入る幅に戻ってドロワーが閉じたとき、フォーカスはバーのナビの現在地のリンク（なければ先頭）へ
- 見た目の変更（Calendar）
  - 予定の点のある日の数字を上げない（点のない日とそろう）。`eventDisplay="count"` は今までどおり
  - 月の送り：日が押した側から横に入る（次 = 右から）。reduced motion・一時停止では動かない
  - 予定の点：`--nf-calendar-dot-size` = 4px → 5px、点の位置 = 円の下から 12% → 8%
  - 選択中の日（点あり）：点 = 円の下から 11%、数字 = 0.1em 上
  - dark の点
    - `primary` = `--nf-color-data-fill`（同じ色相の tone 65）の彩度 2 倍（`oklch(from …)`。相対色のないブラウザは `data-fill` のまま）
      - Base 300-85 → 300-65
      - Moss 130-75 → 130-65
      - Ocean 235-85 → 235-65
    - `neutral` = `outline` と `outline-variant` の中間（約 tone 50。Base・Moss gray 75 → 約 50、Ocean 250-75 → 約 250-50）
    - light と `error` は同じ
- 入れ子の Theme（`data-theme` の要素・`NatureTheme scope="element"`）：どれかの Theme が変えるトークンを、各 Theme の要素がすべて出す。外側の Theme の値を引き継がない（例：Ocean の中の Moss のボタン = 28px・角丸 6px）。`<html data-theme>` だけで使うときの値は同じ
  - 見た目の変更：別の Theme の中に置いた Theme の要素が、自分の Theme の値になる
  - Koon で Moss の中に `data-theme="base"`・`"ocean"` の要素を置いていれば、その中が変わる
- 値の変更（Ocean）：`--nf-typescale-title-lg-weight`・`-title-md-weight` = 700 → 500（`title-xl`・`title-sm` も従う。部品の題 = Card・Dialog など）
- 利用者への影響（上の3項目）
  - Base・Moss の既定の値：次の2つのほかは同じ
    - Calendar の点（大きさ・位置・dark の色）
    - アイコン（regular → semibold）
      - Card・Dialog の見出しの中
      - Navigation の現在地の中
  - Moss で Card・Dialog の見出しや Navigation にアイコンを置いていれば、線が太くなる
  - Ocean：Card・Dialog などの題が 500 になる
  - 互換：入れ子の Theme の要素は、外側の Theme の値を引き継がなくなる。外側の値に頼っていた入れ子は、その要素に値を直接書く
- 見た目の変更（Toast）：説明のない Toast は1行（題の横に操作）
  - 条件：768px 未満で、Sheet・Dialog の操作の帯の上へ移ったとき
- 見た目の変更（AnchorNav の横）：端のぼかしの幅 = `--nf-grid-margin` ＋ `space-component-l`
- Checkbox・Radio・Switch・Toggle Button の選択 = 塗りが満ちる（`surface` の時間と緩急）。reduced motion・一時停止では即時
  - 向き：Ocean = 下から（`current` の緩急）、Base・Moss = 中心から。チェックの表示 = `shimmer` の後
  - 値の変更：Switch の無効・オンのトラックの色（`surface-on-fill` 38% を `surface-container-fill` に重ねた色）
- 文章の整理：About の「作り方」の節、リンクのない出典の括弧、「参考：なし」の行を削除。全ページの文章を推敲（意味・値は変えない）
  - 部品ページの「参考：」の行は任意（出典があるときだけ）
- Kikyo の手順の時差 = `staggerStyle`（全幅・最大5段。従来は 1024px 以上・最大4段）

- Header（`menu="always"`）：開くときに途中のスムーズスクロールを止める。閉じるボタンは、メニューのボタンが画面の中にあるときだけその位置に出す（画面の外では頭の行に）
- Calendar：`--nf-calendar-count-size` 9px → 0.5625rem（既定で同じ 9px）。文字を大きくして丸に収まらないとき、件数は点に変わる
- Header（`menu="responsive"`）：ドロワーの閉じるボタンをアイコンだけ → アイコン＋文字（`closeLabel`、既定「閉じる」）に。見た目が変わる
- Moss の余白の下限（Moss の Theme のページ「Moss の密度の下限」）
  - トークン：SP の `grid-gutter` 8→12px、dark の `outline-variant` `#383C39`→`#4F5350`、`body-xs` の行間 1.45→1.5
  - Stat：縦に積む要素の間 2→4px、`size="s"` の折り返しの行 0→4px
  - DateGrid：行の間 4→6px、`part` の塗り 28→18%、凡例 4/8→6/12px
  - AppHeader：SP の行の間 4→8px。Panel：actions 4→6px、`quiet` に上下の細線、`quiet` の左右・空（inline）の上下の余白 = 12px（D2）。BarChart：棒の間 2→4px（`space-component-xs`）
  - ActivityGrid：light の塗っていない部分・0 の段を `surface-container-high` に（dark は `surface-container` のまま）
- ActivityGrid：途中の段を塗りの高さ（k ÷ levels）でも区別、記録なし = `outline` の枠
- DashboardGrid：並び替え中の取っ手をカードの上に重ねる（高さ・位置はふだんと同じ）。`editing` を渡すと取っ手は並び替え中だけ
- DateGrid：タッチで日の行 44px（`--nf-date-grid-row-coarse`）。凡例の「これから」を「数字だけ＝これからの日」に
- Moss の `error`・`error-container`：hue 10（薔薇）→ hue 40（錆の赤）。Badge `tone="error"`・欄のエラーの色が変わる
  - light：fill `#893749`→`#853E31`・container `#FFECEE`→`#FFEDEA`
  - dark：fill `#FFC7CE`→`#F7A392`・container `#6E1D34`→`#69241C`（on-fill も hue 40）
- サイトの右の目次：現在地の判定を `useAnchorSpy` に。ページの末尾では最後の見出しを現在地にする（今までは末尾でも上から4分の1の線で判定）
- サイトのトップ（Moss）の題の大きさ：`clamp(48px, 5vw, 64px)` → `--nf-typescale-display-xl-size`（48 / 64px）。1024〜1279px で 51〜63px → 64px。サイトだけの変更
- AppHeader・Hero のメディアクエリを SP の値から決める書き方（`min-width`）に直した。値と見た目は変わらない
- Dimension：例外の表から Dialog の最大幅と重なり（z-index）を外した（トークンにした）。Layer の表を追加
- Effect のプリミティブ（`pointerFollow`・`particleField`・`displacementField`・`pointerRipple`・`ambientTimer`）：`<html data-motion="paused">` の間は無効。`allowReducedMotion` でも解除しない
- Reveal：`<html data-motion="paused">` の間は最初から表示
- Accessibility：「保証する範囲」に 2.2.2（一時停止）を追加。「2.2.2 は適合の範囲に含めない」の注を変更
- Light：光の向きを1つにした。`--nf-light-angle` = 真上からの傾き、正 = 左上から（右下へ進む）。影・Effect・情景の光の帯が同じ向きに従う
- Elevation：影のずれ = 高さ × 0.5、光と逆の向き。x = sin(angle)、y = cos(angle)
- Elevation の前の式：y = 高さ × tan(angle)、x = 0
- Effect の向き：Komorebi・Inazuma・Kagerou が `--nf-light-angle` を読む
- Effect の強さ：Noctiluca・Hotaru・Komorebi・Kagerou が `--nf-light-intensity` を読む
- Effect の明るさ = 設計値 × (0.7 + 0.3 × intensity)。最大は今までと同じ
- Hero（ocean）の光の帯：傾きの向きを Theme の情景にそろえた（左上から）
- Dimension：Spacing と Size を1つにまとめた（サイト：Style → Dimension）。生の値は `--nf-ref-dimension-*` の1本の段。意味は `space`（余白）と `size`（寸法）に分けた
  - CSS 変数の名前が変わる。値は1つも変わらない
  - 旧い名前は別名として残す。削除する版は変更履歴の「削除」に書く
  - Tailwind のクラス名は変わらない。手書きで旧い名前を使っている箇所は任意で置き換え
  - `/styles/spacing`・`/styles/size` は `/styles/dimension` へ転送する。旧い見出しのリンクも転送する
  - `npm run check:deprecated-names`：手書きのファイルに旧い名前が残っていないことを検査（使用0が条件）
  - 手書きのファイル（コンポーネントの CSS・サイト・README・スキル）の旧い名前をすべて新しい名前に置き換えた
- `--nf-component-header-blur` → `--nf-material-blur`（別名として残す）
  - 旧い名前の値（前は 12px）：Base 12px・Moss 8px・Ocean 20px
- Header（ocean）：面 85% → `material-opacity`（78%）、ぼかし 12 → 20px、光の縁を追加
- Dialog・Header のドロワーの幕：背後をぼかす（`material-scrim-blur`）。色と不透明度は今までと同じ
- サイトのヘッダー：全ページで素材（今まではトップだけ半透明 72%）。SP のメニューの幕もぼかす
- サイトのトップ・Theme のページの情景：色を `--nf-color-scene-*` に置き換えた。見た目は変わらない（計算値が一致）。絵の寸法は例外のまま（`site/src/themeScene.css` の冒頭）
- koon-dashboard（Moss）：AppHeader の既定は不透明のまま
  - この変更だけを比べたとき、koon の12枚（トップ・/views・/dev）が一致
  - 0.3.0 全体ではアイコンの描き直しで全画面に差が出る

#### 名前の移行

| 旧い名前 | 新しい名前 |
|---|---|
| `--nf-spacing-4xs` | `--nf-space-4xs` |
| `--nf-spacing-3xs` | `--nf-space-3xs` |
| `--nf-spacing-2xs` | `--nf-space-2xs` |
| `--nf-spacing-xs` | `--nf-space-xs` |
| `--nf-spacing-s` | `--nf-space-s` |
| `--nf-spacing-m` | `--nf-space-m` |
| `--nf-spacing-l` | `--nf-space-l` |
| `--nf-spacing-xl` | `--nf-space-xl` |
| `--nf-spacing-2xl` | `--nf-space-2xl` |
| `--nf-spacing-3xl` | `--nf-space-3xl` |
| `--nf-spacing-4xl` | `--nf-space-4xl` |
| `--nf-spacing-component-xs` | `--nf-space-component-xs` |
| `--nf-spacing-component-s` | `--nf-space-component-s` |
| `--nf-spacing-component-m` | `--nf-space-component-m` |
| `--nf-spacing-component-l` | `--nf-space-component-l` |
| `--nf-spacing-component-xl` | `--nf-space-component-xl` |
| `--nf-component-control-s` | `--nf-size-control-s` |
| `--nf-component-control-m` | `--nf-size-control-m` |
| `--nf-component-control-item` | `--nf-size-control-item` |
| `--nf-component-indicator` | `--nf-size-indicator` |
| `--nf-component-drawer-width` | `--nf-size-drawer-width` |
| `--nf-component-hero-height` | `--nf-size-hero-height` |
| `--nf-component-hero-max-height` | `--nf-size-hero-max-height` |
| `--nf-component-footer-column-min` | `--nf-size-footer-column-min` |
| `--nf-component-effect-glow` | `--nf-size-effect-glow` |
| `--nf-component-effect-afterglow` | `--nf-size-effect-afterglow` |
| `--nf-component-effect-reveal` | `--nf-size-effect-reveal` |
| `--nf-component-effect-reveal-trail` | `--nf-size-effect-reveal-trail` |

| 旧い名前 | 新しい名前 |
|---|---|
| `--nf-ref-spacing-<n>`・`--nf-ref-size-<n>` | `--nf-ref-dimension-<n>`（生の値は1本の段。14・28・36・44・48・560 を足した。値は変わらない） |
| `tokens.spacing`・`vars.spacing`・`themeTokens.<theme>.spacing` | `tokens.space`・`vars.space`・`themeTokens.<theme>.space` |
| `tokens.component.control-*` ほか（`header-blur` 以外） | `tokens.size.*`（`vars.size.*`・`themeTokens.<theme>.size`） |
| `--nf-component-header-blur`・`tokens.component.header-blur` | `--nf-material-blur`・`tokens.material.blur` |
| `ref.spacing`・`ref.size` | `ref.dimension` |

#### 変えた値

| トークン | Theme・Mode | 前 | 後 |
|---|---|---|---|
| `--nf-elevation-level1` | Base | `0 4px 16px` | `2px 4px 16px` |
| `--nf-elevation-level2` | Base | `0 10px 40px` | `5px 9px 40px` |
| `--nf-elevation-level1` | Moss | `0 2px 8px` | `1px 2px 8px` |
| `--nf-elevation-level2` | Moss | `0 8px 32px` | `4px 7px 32px` |
| `--nf-elevation-level1` | Ocean | `0 1px 24px` | `1px 4px 24px` |
| `--nf-elevation-level2` | Ocean | `0 3px 60px` | `1px 10px 60px` |
| `--nf-elevation-level0` | 全 | `0 0px 0px` | `0px 0px 0px`（見た目は同じ） |
| `--nf-motion-*-from` / `-to` | 全 | 上の Elevation と同じ変化 | |
| `--nf-component-header-blur`（旧い名前。`--nf-material-blur` の別名） | Moss | 12px | 8px |
| `--nf-component-header-blur`（旧い名前。`--nf-material-blur` の別名） | Ocean | 12px | 20px |
| `--nf-motion-surface-easing` | Ocean | `out-buoyant` | `spring-buoyant`（`linear()` のないブラウザは `out-buoyant`） |

- 色（濃さ）・ぼかし・`--nf-light-*` の値は変えていない
- 動き：Base・Moss の時間・距離・緩急は変えていない。Ocean は `surface` の緩急だけ
- koon-dashboard（Moss）：トップ・/views・/dev は変化なし（影 = level0）。ノートのモーダル（level2）は影が右へ 4px・上へ 1px ずれる
- トークンを3層にした（primitive・semantic・component）。component = 1つの部品だけの寸法（`tokens/component/*.json` → `--nf-<部品>-*`）
  - 6個：`--nf-accordion-height`・`--nf-header-height`・`--nf-header-drawer-edge`・`--nf-dialog-edge`・`--nf-date-grid-ring-width`・`--nf-table-row-header-min-width`
  - 置き換えた CSS：Accordion・Header・Dialog・DateGrid・Table。全 Theme × Mode × 画面幅で計算値は同じ
  - `--nf-header-height` は名前も値も同じ（定義の場所が部品の CSS から `tokens.css` へ）
  - Primitive に `--nf-ref-dimension-56` を追加

#### アイコンの見た目

全アイコンを 24 グリッドで描き直した。線は画面の px で固定（縮めても細らない）。

| 部品 | 前 | 後 |
|---|---|---|
| Pager・DashboardGrid・Accordion・Select・Dialog・Carousel・Header の矢印と閉じる・メニュー | 線 1.75（16）/ 約 2.2（20） | 1.5 |
| Link の外部リンク | 0.9em（線 1.5 × 0.9em ≒ 1.35）、すき間 0.2em | 16（文字 21px 以上で 20）、線 1.5、すき間 `--nf-space-component-xs`（4px） |
| ModeToggle の太陽・月 | 線 1.5。太陽の円 半径 4.5 相当 | 線 1.5。太陽の円 半径 4・光の線を外へ |
| ModeToggle の月の形 | 細い三日月 | 口の広い三日月 |
| Checkbox・Checklist の check・minus | 線 2 | 線 2（semibold）。形は同じ位置 |
| DashboardGrid のつまみ（点） | 直径 2.5 | 直径 2.5（同じ） |

### 修正
- `effects.css`：Komorebi が dark（`data-mode` なし）のとき、reduced-motion でも止まらなかった
- ModeToggle：AppHeader の tools（タッチ・768px 未満）で、タップ領域がはみ出した
  - ボタン 30 × 28 から 44px のタップ領域
  - scrollWidth 36 / clientWidth 28 だった
  - アイコンだけのボタンの横の padding を広げ、幅を 46px にした
  - 見た目の変更：その幅で ModeToggle のボタンが 30 × 28 から 46 × 28 になる
  - 高さは隣のボタンと同じ。Koon の ModeToggle も同じ

## 0.2.0 - 2026-12-01

改修の第1段階（原則から各層へ）の公開。

### 追加

- 原則のページ：命題と原則2つ（行動の指針・やらないこと・問い・体現しているもの）
- About：作っている人・作り方・使ってよい範囲・免責・版
- Accessibility：適合目標（WCAG 2.2 AA）・保証する範囲・部品ごとの節
- Getting started と変更履歴のページ
- 継承の表示：各ページの冒頭に「受け継ぐ原則」と「上の層」（frontmatter `principles`・`from`）。未設定は `check:pages` のエラー
- Style の各ページの冒頭に原則
- 観察ノート（`<ObservationNote>`）：Theme 3つと Effect 8つの「由来」
- トップ：全画面の情景（現在の Theme）と命題、層の帯で表した階層（原則から下へ）
- `site/index.html` に description と OG
- 部品ページの型（概要／使い方／アクセシビリティ）。全部品と Effect に適用（サイト用 17・ダッシュボード用 15・Effect 13）

### 変更

- タイトル：Nature Fusion Design System。説明は「Nature, fused into design」
- 情報構造
  - ナビの順 = 階層の順（原則 → Style → アイコン → Effects → Components）
  - Dashboard の節 → Components の「ダッシュボード用」（URL `/dashboard/*` は同じ）
  - Guides → Guidelines。Playground は上部ナビの外
- Light：Motion のページから独立（`/styles/light`）
- 旧いアンカーの転送：`/styles/motion#light`・`#elevation`、部品と Effect の `#accessibility` → `#アクセシビリティ`、改名した見出し
- WRITING_RULES：例外の場所（About・原則の `voice: narrative`、観察ノート、Style の原則）。`lint:docs` は例外の内外を自己テスト
- `check:pages`：ナビの全リンク、内部リンクの `#id`、継承の設定、0.1.0 の見出しの id（`scripts/anchors-0.1.0.json`）を検査

## 0.1.0 - 2026-12-01

最初の版番号付きの配布。`dist` ブランチのビルド（`release: build of 7084368`）。

### 追加

- トークン：primitive（`--nf-ref-*`）と semantic（`--nf-*`）の2層
  - 色（M3 のカラーロール）・文字・余白・サイズ・形・光と Elevation・Grid
  - Motion：shimmer / surface / swell / settle / current
  - ブレークポイント：sp / tablet / pc / wide
- Mode（`data-mode`：light / dark）と Theme（`data-theme`）の2属性。入れ子の Mode は `@scope`
- Theme：base、ocean（夜の海。dark のみ）、moss（苔。ダッシュボード用の密度）
- 部品（下の表）
- 配布
  - `dist` ブランチ（ビルド済み、`prepare` なし）
  - `styles.css`・`tokens.css`・`tailwind.css`（`nf-` の名前だけを足す）
  - 入口 `/server`（`modeScript`・`tokens`・`tailwindTokens`）・`/effects`（Effect）
- `modeScript` と `ModeToggle` の `legacyStorageKey`（旧い保存キーの引き継ぎ）
- ドキュメントサイト・デモ3つ・Effect の Playground
- 検査：`lint:docs`・`check:private`・`check:contrast`・`check:effects`
  - `check:pages`・`check:theme-nesting`・`check:devtools-excluded`
- MIT ライセンス、サイトにサードパーティのライセンス一覧（`/licenses.txt`）

#### 部品

| 分類 | 部品 |
|---|---|
| サイト用 | Button・Toggle Button・Link・Text Field・Checkbox・Radio Group・Select・Accordion・Tabs・Dialog・Header・Navigation・Footer・Hero・Section Heading・Media・Card・Carousel・Reveal |
| ダッシュボード用 | App Header・Mode Toggle・Panel・Dashboard Grid・Pager・Badge / Tag・Table・Date Grid・Activity Grid・Bar Chart / Sparkline・Stat・Empty State・Meta Line・Checklist・Prose |
| Effect（Beta） | Noctiluca・Komorebi・Inazuma・Yuki・Shigure・Hotaru・Hanafubuki・Kagerou |
