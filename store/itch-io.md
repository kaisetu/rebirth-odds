# itch.io のページの設定シート

ゲーム本体（`index.html` と `game/`）は、main が変わるたびに GitHub から itch.io へ自動でアップロードされます（`.github/workflows/itch.yml`、送り先は `store/itch-target.txt`、Secret `BUTLER_API_KEY` 登録済み）。

ページの文章・タグ・画像・埋め込みの設定・devlog は、itch.io に変えるための API がないため（itch.io の管理者の説明：butler で送れるのはファイルだけ）、自動では変えられません。次のどちらかで、1回だけ設定してください。

- **A. 貼り付ける（10分ほど）**：itch.io のダッシュボード →「Edit game」を開き、下の順に入れる。GitHub でこのファイルを開くと、枠の右上にコピーのボタンが出ます。
- **B. Claude に操作してもらう**：パソコンで Claude デスクトップアプリ（Mac・Windows）を開いたまま、Cowork で新しいタスクを始めて、下の文を送る（スマホの Claude から送っても、デスクトップアプリが開いていれば動く）。itch.io が横のブラウザ（内蔵ブラウザ）に開いたら、自分でログインする（Chrome などで itch.io にログイン済みなら「Import cookies」で取り込める）。初めて itch.io を操作する前に許可を求められるので、許可する。ログインは次からも覚えている。パスワードはチャットに書かない。毎日の自動更新（クラウドで動くスケジュールタスク）からは、このブラウザは使えない。

```
https://github.com/kaisetu/rebirth-odds/blob/main/store/itch-io.md を読んで、そのとおりに itch.io の「生まれる確率」（https://kaisetu.itch.io/odds-of-being-born）の編集ページを設定してください。支払い・受け取り・税の設定には触らないでください。保存する前に、変える項目を一覧で見せてください。
```

## 1. 基本

- Title：`生まれる確率 (Odds of Being Born)`
- Short description or tagline（一覧や検索に出る短い説明。itch.io は英語の利用者が多いので英語を先に）：

```
Be reborn as 1 of ~1.8×10³⁰ lives born on Earth each year, with real-world odds. 生まれる確率
```

- Classification：Games、Kind of project：**HTML**
- Release status：**In development**（毎日更新しているため）
- Pricing：今の設定（無料＋投げ銭）のまま

## 2. アップロードと埋め込み

- Uploads：自動で入る `html` のファイルに「**This file will be played in the browser**」のチェックが入っていることを確かめる。
- Embed options：**Embed in page**、Viewport dimensions は **400 × 720**
- **Mobile friendly** にチェック、Orientation は **Portrait**
- Frame options：**Fullscreen button** をオン、Enable scrollbars はオフ

## 3. 説明文（Description）

```
Bacteria, archaea, protists, fungi, plants, animals and humans. Be reborn as one of the ~1.8×10³⁰ lives born on Earth each year, drawn with the real-world share of births, and live that life.

• The lottery bars are drawn to scale. When you land on a tiny sliver, the bar zooms in to show its true width. You will almost always be a bacterium (about 94%); a human comes up about once in 1.3×10²².
• When danger comes, hold to protect yourself. You stop growing while you hold, and hiding too long means starving.
• When your life ends you get the real numbers: how many of those born like you survive that long, lifespan, causes of death and more. Humans are drawn by country (210 countries and regions) with real life expectancy and height. Sources are listed in the game.
• Share your result from the result screen.

Made for phones in portrait (also playable with a mouse and keyboard). Japanese and English. Free, no sign-up, no ads.
Made with Claude (AI), which improves it every day.

―――

細菌・古細菌・原生生物・菌類・植物・動物・人間。地球で1年に生まれる約1.8×10³⁰の命の中から、現実の出生数の比率どおりにひとつに生まれ変わり、その一生を生きるゲームです。

・くじの帯は実際の割合どおりの長さです。ごく細い当たりは、針のまわりを拡大して本当の幅を見せます。細菌に生まれる確率は約94%、人間は約1.3×10²²分の1。
・危険が近づいたら長押しで身を守ります。守っているあいだは成長が止まり、守りすぎると飢えます。
・一生が終わると、同じように生まれたもののうち何割がそこまで生き延びるか、寿命、死因の内訳など、現実の数値が出ます。人間は210の国・地域ごとの平均寿命や身長で生きます。出典はゲーム内の「データについて」にまとめています。
・結果は「シェア」で共有できます。

スマホの縦画面向け（PC ではマウスとキーボードでも遊べます）。日本語と英語に対応。無料・登録不要・広告なし。
AI（Claude）が作り、毎日改良しています。
```

## 4. 分類とタグ

- Genre：**Simulation**
- Tags（10個まで。入力すると候補が出るので、近いものを選ぶ）：`simulation` `educational` `science` `biology` `life-simulation` `reincarnation` `one-button` `short` `animals` `nature`
- AI generation disclosure（生成 AI の使用の申告）：**Yes** を選び、Graphics・Sound・Text and dialogue・Code にチェック（絵も音も文章も、Claude が書いたコードで作っているため）。ページに「AI Generated」のタグが付きます。

## 5. 詳しい情報（Metadata）

- Languages：Japanese、English
- Inputs：Mouse、Keyboard、Touchscreen
- Accessibility：One button
- Average session：A few minutes
- Links：Source code → `https://github.com/kaisetu/rebirth-odds`、Homepage → `https://kaisetu.github.io/rebirth-odds/`
- Community：**Comments** をオン
- Visibility & access：**Public**

## 6. 画像

- Cover image：`store/cover-630x500.png`
- Screenshots：`store/screen-1-title.png` 〜 `store/screen-5-result.png`
- （任意）Edit theme の色：Background `#060a14`、Text `#f1f4fb`、Links `#ffd479`、Buttons `#8ff0c8`

## 7. 最初の devlog（任意。itch.io でフォローした人のフィードに出ます）

タイトル：

```
Odds of Being Born is out: reincarnation with real-world odds
```

本文：上の「説明文」の英語の部分に、続けて次の1行を足す。

```
It is updated almost every day (new species, data fixes). Corrections to the data are welcome in the comments.
```

## ほかの投げ銭ページ・広告・検索

- Ko-fi・OFUSE などの投げ銭ページを作ったら、その URL を伝えてもらえれば「開発を応援する」リンクを差しかえます（リンクを置くだけで、ゲームは外部と通信しないまま）。
- 広告（Google AdSense など）は外部のスクリプトを読み込むため入れていません。GitHub Pages は事業用のサイトの運営には使えない決まりです。
- Google Search Console：所有権の確認は済み。残りは「サイトマップ」に `sitemap.xml` を送信し、「URL 検査」でインデックス登録をリクエストすること。宣伝のほかの仕組みと文面は `promo/README.md`。
