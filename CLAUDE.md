# CLAUDE.md（Claude の作業メモ）

毎日の自動更新は、スケジュールタスクの指示に従う。ここには、枠（利用量）を節約しながら作業するための地図とこつを書く。ほかの AI の決まりは AGENTS.md。

## 公開先

- GitHub Pages（https://kaisetu.github.io/rebirth-odds/）：main に push すると自動で更新。
- itch.io：main の `index.html` か `game/` が変わると GitHub Actions が自動でアップロード（`.github/workflows/itch.yml`。`index.html` と `game/` を送る）。
- artifact（https://claude.ai/artifact/XwUeSNcJmAqNYxbQKgMcVr）：公開の前に artifact の中身を全部読み直す決まりがあり、1回に約25万トークンかかる。前回の公開のあとで `index.html` か `game/` が変わっていれば、毎日の更新で公開する（`game/` のファイルも publish の `files` で一緒に送る）。メインの作業の文脈を圧迫しないよう、読み直しと公開は general-purpose のサブエージェントに任せる（url を path なしで read → 保存されたファイルを最後の行まで Read → publish → version を報告）。artifact 側は `index.html` を自分の外枠でもう一度包むので、取り込むときは1行目（`<body>` まで）と最後の余分な `</body></html>` を取り除く。

## 宣伝（くわしくは promo/README.md）

- 自動：共有カード（`store/og-1200x630.jpg`、`index.html` の head の og:image・構造化データ）、結果画面の「シェア」（`function shareResult`）、IndexNow（`.github/workflows/indexnow.yml`、毎日 19:37）、SNS 投稿（`promo/next-post.txt` が main で変わると `.github/workflows/announce.yml` が Secret のあるサービスに投稿）。
- 毎日の更新ですること：遊ぶ人に見える変更があった日だけ `promo/next-post.txt` を書きかえる（1日1回まで、日本語120文字以内＋`#生まれる確率`＋改行＋公開ページの URL、出典のある数値だけ）。`index.html` か `game/` を変えた日は `sitemap.xml` の lastmod をその日にする。Buffer か Typefully のコネクタが使えるときは、同じ文を X など（Bluesky・Mastodon 以外）にも投稿する。
- できないこと：itch.io のページの文章・タグ（API がない。`store/itch-io.md` を kaisetu さんが貼るか、デスクトップアプリのブラウザで）、リポジトリの About（設定の書き込みはプロキシで禁止）、Reddit・Hacker News への投稿（本人が出す決まり）。

## ほかの AI（くわしくは AGENTS.md）

- ChatGPT は 2026-12-02 から、ai/chatgpt- のブランチとプルリクエストで index.html を含む内容の追加・改良もし、「動作確認」（`.github/workflows/check.yml`）が通れば自分でマージする。Perplexity は今までどおり proposals/ と game/ の表。
- 毎日の更新では、前の日からほかの AI が main に入れた変更を `git log` で確かめ、CHANGELOG.md に「（作業：ChatGPT）」として記録し、データの出典と「データについて」の日英を確かめる。
- main への push が、権限ではなく main が先に進んでいたために拒否されたときは、`git pull --rebase` してから push し直す（プルリクエストにはしない）。

## ファイルを分けるとき

- ゲームは複数のファイルに分けてよい（2026-12-01 に1ファイルの決まりを解除）。分けたファイルは `game/` に置き、`index.html` から `<script src>` や `<link>` で読み込む。`fetch` は使わない（file:// で開いても動くように）。外部のサイトからは読み込まない。
- ほかの AI が直せるよう、1つ10KB 以下を目安にする。関数を使わない表（国別データ、身長、死因の名前など）から分けると安全。
- 2026-12-01 に、関数を使わない表（死因の名前、国・地域、人間の死因の名前、身長）を `game/` の5つのファイル（各10KB 以下）に分けた。
- 2026-12-02 に、生き物の表（69種類）も `game/species-*.js` の9つのファイル（各10KB 以下）に分けた（2026-12-07 に `species-animals-6.js` が増えて72種類・10ファイル。2026-12-09 に `species-plants-2.js`［トウモロコシ・ダイズ］と `species-animals-7.js`［養殖サケ］が増えて75種類・12ファイル。2026-12-10 に細菌の残りの枠 `seaoth`・`deepoth`・`soiloth`［id は保存データに使われているので変えない］の大半を、名前のある14行に分けて `species-bacteria-sea-2.js`・`species-bacteria-deep-2.js`・`species-bacteria-soil-2.js` が増え、89種類・15ファイル。同日、作物の `species-plants-3.js`［オオムギ・ソルガム・ナタネ・ヒマワリ］が増えて93種類・16ファイル）。道具（`st()`・`cell()`・`DAY`・`C_SEA` など）は `game/species-base.js`（`window.RO_SP`）に置き、各ファイルが `RO_SP.list` に行を足す。`index.html` は `var E = RO_SP.list` で使う。`<script>` の読み込み順がそのまま図鑑とくじの並び。分ける前後で表の中身が同じことは、JSON の一致で確かめた。新しい生き物は近いなかまのファイルに行を足す（10KB を超えるなら新しいファイルを作り、`index.html` の `<script>` に足す）。出典の略号（`SRCN`）と「データについて」の文章は `index.html` にある。
- 分けたあとは `tools/check.js` と `simulate` で結果が変わらないことを確かめる。artifact に公開するときは `game/` のファイルも publish の `files` で一緒に送る。

## 節約のこつ

- `index.html`（約210KB）を丸ごと読まない。下の目印を `grep -n` で探し、`sed -n` で必要な行だけ読む。
- 表（`game/`）を直したら、まず `node tools/check-data.js`（ブラウザなし・数秒。死因の記号・分かれ道の割合・出典の略号・国の英語名の綴りなどを確かめ、`ok: true` なら合格。GitHub Actions でも動く）。
- 動作確認は `node tools/check.js`（スマホ縦画面でアリ・細菌・人間を結果画面まで遊び、実績の保存も確かめ、JSON を出す。`ok: true` なら合格）。`--entries=`（`scope:bird` のように範囲でくじ引きもできる）・`--lang=en-US`・`--size=375x667`・`--shots=フォルダ` が使える。スクリーンショットは見た目を変えたときだけ、等倍で数枚。
- 確率・生存率を変えたときは `window.__inochikuji.simulate(id, 'none', 2000, 1)` で変更前と比べる。人間は `humanCheck(国の番号, 'M')`、身長は `humanHeight(国の番号, 'F', 年齢)`。
- 調べものは、まず WebSearch で一次資料を探し、読むページを絞る。
- 小さな改良はまとめて行う（準備と確認の手間は毎回同じ）。利用枠の範囲で、できるだけ多く。

## 1回の仕事量を増やすこつ

- 決まった手順の作業はサブエージェントに `model: "haiku"` で任せる（artifact の読み直しと公開、出典のページを読んで数値を抜き出すなど）。1回に約25万トークンかかる artifact の読み直しが、いちばん大きな節約になる。
- 改良を1〜3個終えるごとに `tools/check.js` で確かめ、コミットして push する。途中で利用枠が尽きても、終えた分は残る（artifact は、次の更新で前回の公開のあとの変更をまとめて公開する）。
- 1件あたりの枠が小さい「提案の取り込み」を先に多くこなす。出典の確認は、主要な数値（1年の出生数・生存率・大きさ）を出典で確かめ、残りは出典があることと値が妥当な範囲かを確かめる。
- 1回の更新で、合わせて5件以上を目標にする。
- 提案（proposals/ と kaisetu さんのプルリクエスト）がない日や、すべて判断し終えたあとは、残りの枠で TODO.md の項目と、自分で考えた設計の見直し・改良・コンテンツの追加（新しい生き物・データ・機能。データは出典つき）を行う。

## index.html の地図（grep の目印）

- CSS：`/* ---------- life HUD`、`/* lottery */`、`.zm {`（細い当たりの拡大）、`/* result */`、`/* zukan & data */`
- 画面：`<section id="title"`、`"lottery"`、`"result"`、`"about"`
- 文章（日英）：`var STR = JA ?`（画面）、`var STR2 = JA`（1行の短い文）、`var RW = JA ?`（結果の一覧）、`function buildAbout`（データについて・β版の更新履歴）
- `game/` の表（`window.RO_DATA` に入り、`index.html` の `var RO_DATA` から使う）：`game/causes.js`・`game/causes-2.js`・`game/causes-3.js`（死因の名前と絵。causes.js が10KB に近いので、足す死因は causes-3.js などの新しいファイルに書く）、`game/humans-countries-1.js`・`-2.js`（210の国・地域）、`game/humans-causes.js`（人間の死因の名前）、`game/humans-height.js`（WHO の中央値・国別の19歳の身長）。`index.html` の `<script src="game/…">` で読み込む
- 生き物：`var KING`、`var GROUP`、`var E = RO_SP.list`（行は `game/species-*.js`、道具は `game/species-base.js`。110種類。w＝1年の出生数、st＝段階 `st(名前, 実時間, 生存率, ゲーム秒, {c 死因, act 守れる, off, end, fork, loop, rep, sz 大きさ, look, env})`）、`var SCOPES`
- 実績・記録（2026-12-08〜、大きな変更の第1段）：`game/meta-ach-1.js`・`meta-ach-2.js`（実績の表。`A('記号', 名前[日,英], 条件[日,英], f, { life, p, sec })`。記号は保存されるので変えない。足すときは meta-ach-2.js か新しいファイルへ）、`game/meta.js`（保存 `inochikuji.meta`・判定・記録・つぎの目標。10KB に近い）、`game/meta-css.js`・`game/meta-ui.js`（シート・ボタン・一行・結果の枠は自分で作って足す）。`index.html` のつなぎは `function metaCall`（`boot` の `init`、`finishLife` の `onLife`、`showResult` の `renderResult`、`refreshRecs` の `renderTitle`）だけ。確認は `window.__inochikuji.meta()`（`tools/check.js` も見る）。
- 一生の出来事（2026-12-09〜、大きな変更の第2段）：`game/events.js`・`events-2.js`・`events-3.js`（出来事の表。`V.at('すみか')(id, 演出, 種類, 日, 英, {k, e, ag, w})`。id は保存されるので変えない。足すときは近いファイルか新しいファイルへ）、`events-4.js`（近づくものの文 `V.warn` と守り方 `V.hold`）、`events-fx.js`（キャンバスの演出20種）、`events-ui.js`（動き。`window.RO_EV`。10KB に近い）、`events-story.js`（結果画面「この一生の物語」）、`events-ach.js`（実績7・記録。meta.js のあとに読む）。`index.html` のつなぎは `function evCall`（`update` の `tick`、`render()` の `draw`、`finishLife` の `end`、`showResult` の `renderResult`、`refreshHold` の `holdText`、`boot` の `init`）だけ。出来事は見せ方だけで、乱数は `Math.random`（`rnd` は使わない＝simulate が変わらない）。確認は `window.__inochikuji.events()`・`fireEvent()`（`tools/check.js` も使う）。
- 演出（2026-12-10〜、大きな変更の第3段）：`game/fx.js`（`window.RO_FX`・窓口・当選と結果画面の順次表示）、`fx-css.js`（見た目）、`fx-dive.js`（転生の降下：くじが終わったあと `#lottery` に全画面の `#fxDive` をかさねる。タップで飛ばせる。1〜3回めは約2.4秒、4回めからは約1.5秒。動きを減らす設定では出さない）、`fx-life.js`（段階の切りかわり・最期）、`fx-sound.js`（効果音・すみかごとの環境音。`SFX.api()` から音の窓口を借りる）。`index.html` のつなぎは `function fxCall`（`boot` の `init`、`startRebirth`/`startLife`/`toTitle` の `reset`、`revealStart`＝くじが終わったとき `dive`、`showReveal` の `revealed`、`enterStage` の `stage`、`render` の `backEnv`・`pop`・`draw`、`die` の `dead`、`showResult` の `result`、`pauseGame`/`resumeGame` の `pause`、`toggleSound` の `sound`）と `function fxCreature`（生き物の絵を好きな canvas に描く）だけ。見せ方だけで、乱数は `rnd` を使わない（simulate は変わらない）。確認は `tools/check.js`（降下が出るか・11の場面が描けるか・結果の順次表示が付くか）。
- 人間：`var HC = RO_DATA`（列の説明は game/humans-countries-1.js）、`function humanCauses`（年齢帯・所得ごとの死因の割合）、`function humanModel`、`function humanHeight`、`var HAGES`（年齢の段階）
- くじ：`function drawBirth`、`function rowOptions`、`function buildLotRow`、`function zoomHtml`、`function lotteryStep`、`function showReveal`
- 一生：`function newLife`、`function enterStage`、`function stepLife`、`function completeStage`、`function die(`
- 結果：`function kindStats`、`function lotPathHtml`、`function lines(`、`function resultRows`、`function showResult`、`function shareResult`（シェア。`SHARE_URL`）
- 描画：`var ENV`、`function drawLook`、`function stageSize`、`function drawOrganism`、`function render()`
- 保存：`function saveRec`（`inochikuji.rec`・`inochikuji.sound` の名前と形は変えない）
- 自動チェック用：`window.__inochikuji = {`

## 記録

- CHANGELOG.md に日付と変更点。TODO.md は終わった項目を消し、次の候補を足す。
- ゲーム内の「β版・更新履歴」には、データ（生き物・確率・出典・大きさなど）の追加・修正だけを日英で書く。
