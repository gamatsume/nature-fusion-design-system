# Production Flow

コンポーネント・トークン・スタイルを作る／直すときの進め方。Theme の作り分けは [THEME_STRUCTURE.md](THEME_STRUCTURE.md) の方針に従う。

## 役割

| 役割 | 担当 | エージェント | スキル |
|---|---|---|---|
| 指揮官 | メインの Claude | — | [nf-production](.claude/skills/nf-production/SKILL.md) |
| 制作役 | コーディング | `nf-producer` | [nf-build](.claude/skills/nf-build/SKILL.md) |
| アートディレクター | 美しさ・デザイン4原則 | `nf-art-director` | [nf-art-direction](.claude/skills/nf-art-direction/SKILL.md) |
| 検査役 | Style 適合・アクセシビリティ・指示通りか | `nf-inspector` | [nf-inspection](.claude/skills/nf-inspection/SKILL.md) |
| ユーザー | 魅力・愛着・再訪・使いやすさ（ページ・デモのみ） | `nf-user` | [nf-user-review](.claude/skills/nf-user-review/SKILL.md) |
| 審査員 | アワード水準のクオリティ・UI の破綻と直感性・新しい発見（ページ・デモのみ） | `nf-judge` | [nf-judging](.claude/skills/nf-judging/SKILL.md) |

- 指揮官はコードを書かない。指示・判定・課題管理だけ。
- アートディレクター・検査役・ユーザー・審査員はファイルを編集しない。指摘だけ。
- ユーザー・審査員は、ページ単位の成果物（デモページ・サイトのレイアウトサンプル）があるときだけ立てる。

## 流れ

```
指揮官：指示書
  ↓
制作役：実装
  ↓
アートディレクター ⇄ 制作役   （FB ラリー 5回まで）
  ↓
検査役 ⇄ 制作役               （FB ラリー 5回まで）
  ↓
ユーザー ⇄ 制作役             （ページ・デモのみ。FB ラリー 5回まで）
  ↓
審査員 ⇄ 制作役               （ページ・デモのみ。FB ラリー 5回まで）
  ↓
指揮官：完了判定・積み残しを ISSUES.md へ
```

- FB ラリー 1回 = レビュー → 修正。
- 指摘の段：

  | 段 | 中身 | 扱い | 旧 |
  |---|---|---|---|
  | `床` | 壊れている：a11y・はみ出し・重なり・実行時エラー・コントラスト・指示との食い違い・デザインの4原則の違反（整列のずれなど。アートディレクターが測って挙げる） | 必ず直す。見送れない | `必須` |
  | `反射` | AIっぽさ・型どおり（[WRITING_RULES.md](WRITING_RULES.md) の「AIっぽさ（文）」、nf-art-direction の「AIっぽさ（見た目）」） | 直すか、見送りの理由を [ISSUES.md](ISSUES.md) の「見送り」に残す | — |
  | `仕上げ` | 好み・磨き | 提案。指揮官が対応か ISSUES 行きかを決める | `提案` |

- 判定（報告の最初の1語）：`出せる`（床0・反射は直したか理由つき）／`直す`（床、または理由のない反射が残る）／`作り直し`（構成・方向から作り直す）。`直す`・`作り直し` のまま5回に達したら打ち切り。
- 検査役の修正でアートディレクターの指摘が崩れた場合も、検査役のラリー内で直す。

## 指摘と報告

レビュー役（アートディレクター・検査役・ユーザー・審査員）の報告の形。

1. 最初の1語で判定：`出せる`／`直す`／`作り直し`
2. 指摘は8件まで、重い順（床 → 反射 → 仕上げ）。9件目からは件数だけ。同じ症状は1行にまとめ、場所を並べる
3. 各指摘に証拠の強さ：`測った`（値・スクリーンショット・axe・操作で確かめた）／`導いた`（コード・トークンから確かに言える）／`推した`（印象・推測）。床は `測った` か `導いた` で言う
4. 指摘にしないもの：好みの範囲（Theme・トークンが決めている値と方向）、既知の ISSUES（ID）、範囲外（指示書の外）
5. 見ていないもの：見なかった幅・Theme・Mode・状態・ページと、その理由

見送り（反射を直さないとき）：ISSUES.md の「見送り」に1行。段・根拠・理由（24字以上、その対象の言葉を含む。ほかの行の使い回しは見送りにならない）。次の回のレビュー役は、行があり理由が立つかを見て、立てば「指摘にしないもの」に入れる。

## 完了条件

- すべてのレビュー（アートディレクター・検査役。ページ・デモではユーザー・審査員も）が `出せる`、または積み残しを [ISSUES.md](ISSUES.md) に登録済み
- `npm run check:all` が通る（中身は下の「検査の一覧」）
- `npm run lint:docs` エラー0、`doc-checker` の指摘反映済み

## 検査の一覧

`npm run check:all` が順に流す。1つだけ流すときは `npm run <名前>`。

| 検査 | 中身 |
|---|---|
| `tokens` | トークンの再生成（先頭に流す） |
| `check:ai-docs` | 生成物（`ai/`・`site/public/llms*.txt`・`skills/use-nfds/references`）が tokens・`ai/themes.json`・部品のページ・`src/index.ts` と一致。古いときは `npm run ai:docs` |
| `check:private` | 個人情報・秘密情報（ローカルの絶対パス、メールアドレス、キー）。pre-commit でも実行 |
| `check:contrast` | トークンの色のコントラスト |
| `check:effects` | 全 Effect の既定値・プリセット × Playground の全背景と、各 Theme の既定の Effect × その Theme の Mode で、本文のコントラスト 4.5:1 |
| `check:icons` | `src/icons` の外のインラインの `<svg>`（許可リスト以外）と、アイコンの線の太さの種類 |
| `typecheck`・`lint:docs` | 型と、WRITING_RULES の機械で拾える規則 |
| `check:deprecated-names` | 手書きのファイル（`src`・`site/src`・`README.md`・`.claude/skills`）の旧名（`tokens/aliases.json`）の使用。0が条件 |
| `check:demo-motion` | デモ（`site/src/demos`）の transition・animation の時間と緩急の直書き。0が条件（`none` は対象外） |
| `check:hover-gating` | `src/components`・`site/src` の CSS の `:hover` が `@media (hover: hover)` の中にある。外が0（例外は `scripts/hover-gating-exceptions.json`、理由24字以上） |
| `site:build`・`check:pages` | 全ページを描画して実行時エラー・見出しの id・リンク・スキップリンクの行き先・frontmatter を検査（pre-commit には入れない） |
| `check:devtools-excluded` | 本番ビルドに `site/src/devtools` が含まれない |
| `check:theme-nesting` | 全 Theme × Mode × 入れ子の計算値。新旧の名前の値の一致（375・768・1024・1280px） |
| `check:tap-targets` | `site:build` の後に、全ページ × 全 Theme を幅 375px・タッチで開き、操作要素の当たり判定を測る（44px 未満0。例外は `scripts/tap-target-exceptions.json` で 24px 以上） |
| `check:a11y` | 全ページ × 全 Theme × Mode を幅 1280px で開き、axe-core を流す。serious・critical が0（例外は `scripts/a11y-exceptions.json`、理由24字以上） |
| `check:scroll-regions` | Table のページの見本（要素の `caption`・隠した `caption`・絞り込み）で、スクロールする領域の名前と、スクロールしないときに領域でなくなることを確かめる。全ページ（base light、1280・375px）で、名前のない region がないこと、Table がスクロールするときだけフォーカスを受けることも確かめる |
| `check:footer-stage` | 検査用のページ（`scripts/fixtures/footer-stage-bottom.tsx`。最後に Ocean の Footer `layout="stage"` がある）を esbuild で束ねて開き、画面の向きを変えても ResizeObserver の警告が出ないことを確かめる。4 回の回転、80ms ごとの 16 回の回転、文字の大きさの変更のあと、帯と場面の大きさが測った値と合うこと、予約したフレームがあるうちに外したら取り消されることも確かめる。768px 以上で場面の高さが帯の値で決まる場合で、文書サイトの見本では起きない |
| `check:webgl-color` | 検査用のページ（`scripts/fixtures/webgl-color.ts`）で、`webglField` の `rgb(role)` の値を、同じ色を 1×1 の canvas に塗って読んだ値と比べる。全 Theme・Mode の色の役割は、2D の canvas を使わずに同じ値になること。透過・関数・広い色域・色の名前・不正な値は、canvas で読んだ値のままであることを、動いているときと静止の1フレームの両方で確かめる |
| `check:shinkai-resume` | 検査用のページ（`scripts/fixtures/shinkai-resume.tsx`）を全 Theme・全モードで開き、動きを止めた状態で開いた Shinkai が、再開で動き、停止で止まることを描画の回数で確かめる。「戻る」で戻ったとき（bfcache）の両方向と、OS の動きを減らす設定も見る。祖先に `data-motion="paused"` がある見本と `still` は、どの状態でも静止のまま |
| `check:motion-bfcache` | 検査用のページ（`scripts/fixtures/motion-bfcache.tsx`）で、動きの停止を選んでからほかのページで変え、「戻る」で戻ったとき（bfcache）に、保存した選択・`<html data-motion>`・ボタンのラベル・`useMotionPaused` がそろうことを確かめる。`motionScript` だけ・独自の保存キー・`MotionPreference` だけ・両方・重ねた場合の 5 通りで、止める・動かすの両方向を見る。保存できないとき、別のタブ、外したあとのリスナー、OS の動きを減らす設定も見る |
| `check:webgl-still` | 検査用のページ（`scripts/fixtures/webgl-still.tsx`）を Ocean と Base で開き、Shinkai と Bubble Net の静止と動きを、開いたあとに切り替える。祖先の `data-motion="paused"`（入れ子の片方だけの解除を含む）・`still`・ページの停止・OS の動きを減らす設定を組み合わせ、描画の回数で確かめる。切り替えで Canvas・context・プログラムを作り直さないこと、外したあとに監視・context・描画が残らないことも見る |
| `check:webgl-lost` | 検査用のページ（`scripts/fixtures/webgl-lost.tsx`）を Ocean と Base で開き、Shinkai の 3 つの絵・Bubble Net・`webglField` だけの見本で WebGL の context を失わせる。大きさの変更や表示の切り替えのあとも要素の背景が見えることを、画素で確かめる。復帰後に描画が再開し、1 フレームの描画の回数が増えないこと、Canvas に付けてあった `visibility` が戻ることも見る。続けて 2 回失う・`setup` の失敗・失っている間の一時停止・要素を外す場合を含む |
| `check:calendar-day-id` | 検査用のページ（`scripts/fixtures/calendar-day-id.tsx`。期間の Calendar と ErrorSummary）を esbuild で束ねて開き、Calendar の `dayId` を確かめる。見せている月の日にだけ id が付くこと、満室の夜（月をまたぐ期間）と休館日をはさむ期間で、エラーの要約のリンクからその日にフォーカスが移ること、その日が表の Tab の入り口になり、矢印で次の日に進めることを見る。`dayId` を付けた 2 台を並べても、id が重ならないことを見る。キーボードだけで客室と日付を選んで確認し、エラーのリンクから日付を選び直してもう一度確認するまで、選んだ客室が変わらないことも見る（1280・320px、320px で文字 32px）。横のはみ出しも見る |
| `check:header-anchor` | 検査用のページ（`scripts/fixtures/header-anchor.tsx`）を esbuild で束ねて開き、Header のメニューでページ内リンクを選んだあとのフォーカスを確かめる。standard（ドロワー・全画面・`both`）・ocean・mist × 375×667・1280×800 で、キーボードとマウスの両方で選ぶ。行き先（見出し・区画・見出しのない箱・入力欄・日本語の id）にフォーカスがあり、着地の位置がリンクだけのときと同じで、次の Tab が行き先の中の操作に着くこと。Esc・閉じるボタン・行き先のないリンク・新しいタブで開くリンクでは、メニューボタンへ戻ることも見る |
| `check:select-list` | 検査用のページ（`scripts/fixtures/select-list.tsx`。上に Header、ルートの上下に `scroll-padding`）で、選択肢が 8 つの Select を開き、↓・↑・End・Home で移る。1 回ごとに、選択肢の全体が一覧と画面に入ること、ページが動かないこと、一覧が画面からはみ出さず欄から 4px にあることを見る。欄の高さの位置を変えた 5 通りと Dialog の中を、568×320・320×568・1280×800 × 文字 100%・200% で確かめる。開いたままページを送っても一覧が欄に付いてくること、Enter で選べて Escape で閉じ、フォーカスが欄に戻ることも見る |
| `check:form-errors` | 「フォームのエラー」のページ（/guides/forms）の 2 つの見本（Base・Moss）を、320×568・1280×800 でキーボードだけで操作する。送信に失敗するたびにまとめへフォーカスが移ること、まとめの項目が欄の順で、欄の下と同じ文であること、リンクで欄に移ることを見る。全部直したあとと送信できたあとに欄をもう一度誤った値に変えても、1 文字ごとにフォーカスが欄に残り、次の送信までエラーが出ないことも見る。ページに表示するコードが、まとめを今のエラーから欄の順で作ることも確かめる |
| `check:site-menu` | サイトの 1024px 未満のメニューを、4 Theme × 375×667・568×320 × ページの上端と下へ送った位置で開き、キーボードで確かめる。Esc・メニューボタン・開いているページのリンクで閉じると、フォーカスがメニューボタンに戻ることを見る。最後の項目を Tab で過ぎたときと、別のページのリンクを選んだときに閉じることも見る。どの場合も、次の Tab で着いた本文の操作が、固定のヘッダーやメニューに隠れないこと。動きの軽減あり・なしの両方で、キーを押した直後と、スクロールが止まったあとを分けて見る。Tab を続けて押す間も、本文のフォーカスが毎回すぐ画面に出ること。滑らかなスクロールは、Tab のあと 40ms は切れたままで、Enter ですぐ戻ること |
| `check:demo-focus` | 全画面のデモ 5 本を、375×667・568×320・1280×800 × 動きの軽減あり・なしで開く。先頭から Tab を 40 回押し（短いページは終わりから先頭へ戻る）、フォーカスが毎回すぐ画面に出ることを見る。滑り込む Header の中だけは、500ms までに出ればよい。ページ内リンクは、動きの軽減なしで滑らかに、ありですぐに移動すること。その移動の途中で Tab を押しても、フォーカスがすぐ画面に出ること。Whale Song の 5 ページは、375×667・568×320 × 文字 100%・200% で一周し、下に固定した深度計がフォーカスの全体を隠さないことも見る。操作の結果が出ても、次に押すボタンやタブが動かないことも見る（Kokeniwa のフィードと、Kikyo・Hidamari のダイアログ。4 つの画面の大きさ × 文字 100%・200%） |
| `check:focus-scroll` | 検査用のページ（`scripts/fixtures/focus-scroll.tsx`）を esbuild で束ねて開き、Tab と Shift+Tab で送られてきたリンク・ボタン・入力欄・選択欄のフォーカスの輪が、画面の端や固定のヘッダーで欠けないことを確かめる。4 Theme × 320×568・568×320・375×667（タッチ）× 文字 100%・200% と、Header・App Header（`sticky`）を置いた場合。アンカー・Error Summary・Accordion の着地の位置が余白のないときと同じこと、利用側の `scroll-margin` が勝つことも見る。Textarea は、空欄と 30 行・カーソルの位置・行数・`autoResize`・スクロールする枠の中を組み合わせ、欄の全体とカーソルの行が見えること、選択範囲が残ること、入力・クリック・`focus()` では動かないことを見る。iframe（同じオリジンと別のオリジン）の外から Tab で入った場合も見る。Table の領域は、余白を含めて画面に入りきらないものを除いて数える。横に送る表では、Tab と Space で横の位置が余白のないときと同じことを見る。見出しにボタンのある表では、行を送った深さと表の上端の位置を変えて、見出しのボタンが欠けないこと、固定した見出しなら行が余分に送られないことを見る。Error Summary は、一覧の下のボタンで送信したあと、フォーカスが移って見出しが画面に見えることを見る（入る高さなら全体） |
| `check:ime-search` | アイコンのページ（/assets/icons）の検索欄に、日本語を変換しながら入れる（1280・640・320px）。変換中は件数（`role="status"`）が変わらず、確定で 1 回だけ絞り込むこと、変換を取り消すと元の検索のままになることを確かめる。入力欄の文字・フォーカス・横のはみ出しも見る |
| `check:forced-colors` | 強制カラー（Windows のハイコントラスト。Chrome でまねる）で、塗りや薄い色だけで表す状態が消えないことを確かめる。Checkbox のチェック・Button と ToggleButton の押された状態とそのフォーカスの輪（Canvas に対して 3:1 以上）・Pager の端の矢印・Alert などの tone のアイコン（3:1 以上）と文字（4.5:1 以上）を、Checkbox・ToggleButton・Button・Pager・Alert・Banner・Toast・Empty State のページで、全 Theme・全モードを白地と黒地のシステムの色の両方で測る |
| `check:overflow` | 全ページ（base。ほかの Theme は代表のページ）を幅 320・390・768・1024・1440・1920px で開き、横スクロールが0 |
| `check:align` | 全ページ（base）と各 Theme のページ（その Theme）を幅 375（タッチの SP として開く）・1280px で開き、続けて並ぶ見出し・本文・リスト・表・カード・枠と、縦積みの表の値の列の左端のずれ（2px 以上）が0。`data-nf-offgrid` の中は数えない（THEME_STRUCTURE.md「整列」） |
| `check:perf` | トップ・各デモ・Playground の転送量・画像・JS・CSS・書体の系統数・LCP・CLS・WebGL の数。警告の線を超えたら WARN、失敗の線を超えたら失敗（線は `scripts/check-perf.mjs` の `BUDGET`） |
| `build`・`build-storybook` | 配布物と Storybook のビルド |
| `npm audit` | 本番の依存の脆弱性 |

## デプロイ後の確認（指揮官）

push すると Cloudflare Workers が自動でビルド・配信する（https://nature-fusion-design-system.ga-matsu-me.workers.dev）。

1. `npm run check:prod`：本番の `index.html` が参照する JS がローカルの `site-dist/index.html` と同じになるまで待ち、本番の全ページを開いて、実行時エラー・コンソールのエラー・「Unexpected Application Error」を数える
2. エラーがあれば、制作役に修正を頼み、原因の種類を `check:pages` などの事前チェックで拾えるようにする
