# 公開・収益化の準備キット

アカウント作成と受け取り口座の登録だけは kaisetu さんの作業です。それ以外（文章・画像・ゲーム本体）はこのフォルダとリポジトリにそろえてあります。

## 1. itch.io に公開して投げ銭を受ける

itch.io はインディーゲームの公開サイトで、サイト内の一覧や検索から見つけてもらえます。ブラウザで遊べる（HTML5 の）ゲームは、支払いを投げ銭（寄付）としてだけ受け付けます。itch.io の取り分は初期値 10% で、作者が変えられます（itch.io の案内より）。

1. https://itch.io でアカウントを作り、支払いの受け取り方法（PayPal など）を登録する。
2. 「Upload new project」で次のように入力する。
   - Title：`生まれる確率 (Odds of Being Born)`
   - Short description：下の「短い説明」をコピー
   - Kind of project：**HTML**
   - Uploads：リポジトリの `index.html` を1つだけアップロードし、「This file will be played in the browser」にチェック
   - Embed options：**Embed in page**、画面の大きさは縦長（例：幅 400 × 高さ 720）、**Mobile Friendly** にチェック、**Fullscreen button** をオン
   - Pricing：無料のまま投げ銭（寄付）を受け付ける設定を選ぶ
   - Description：下の「説明文」をコピー
   - Genre：Simulation、Tags：`simulation, science, biology, probability, educational, life, japanese, mobile`
   - Cover image：`store/cover-630x500.png`、Screenshots：`store/screen-1-title.png` 〜 `store/screen-5-result.png`
3. 公開したページの URL を Issue に書く（または会話で伝える）と、ゲームのタイトル画面に「開発を応援する」リンクを出します（`index.html` の `SUPPORT_URL` に入れるだけで表示されます）。

### 短い説明

- 日本語：地球で1年に生まれる約1.8×10³⁰の命から、現実の確率でひとつに転生して一生を生きる
- English: Be reborn as one of the ~1.8×10³⁰ lives born on Earth each year — with real-world odds

### 説明文（日本語）

細菌・古細菌・原生生物・菌類・植物・動物・人間。地球で1年に生まれる約1.8×10³⁰の命の中から、現実の出生数の比率どおりにひとつに生まれ変わり、その一生を生きるゲームです。

- 「転生する」で生まれ先が決まります。くじの帯は実際の割合どおりの長さです。
- 危険が近づいたら長押しで身を守ります。守っているあいだは成長が止まり、守りすぎると飢えます。
- 一生が終わると、同じように生まれたもののうち何割がそこまで生き延びるか、寿命、死因の内訳など、現実の数値が出ます。数値の出典はゲーム内の「データ出典」にまとめています。

スマホの縦画面向け（PC ではマウスとキーボードでも遊べます）。日本語と英語に対応。無料・登録不要。

### Description (English)

Bacteria, archaea, protists, fungi, plants, animals and humans. Be reborn as one of the ~1.8×10³⁰ lives born on Earth each year, drawn with the real-world share of births, and live that life.

- Tap Reborn to draw your next life. Each lottery bar is split by the real shares.
- When danger comes, hold to protect yourself — you stop growing while you hold, and hiding too long means starving.
- When your life ends you get real numbers: how many of those born like you survive that long, lifespan, causes of death and more. Sources are listed in the game.

Made for phones in portrait (also playable with a mouse and keyboard). Japanese and English. Free, no sign-up.

## 2. ほかの投げ銭ページ（Ko-fi・OFUSE など）

投げ銭サービスでページを作り、その URL を伝えてもらえれば、同じ「開発を応援する」リンクとして出せます。リンクを置くだけなので、ゲームは外部と通信しないまま変わりません。

## 3. 広告について（今は入れない）

広告（Google AdSense など）は外部のスクリプトを読み込むため、このゲームの「外部への通信を使わない」決まりを変える必要があります。また GitHub Pages は事業用のサイトの運営には使えない決まりなので、広告で収益を得るなら独自ドメインと別のホスティングを検討することになります。

## 4. Google 検索に出す（Search Console）

1. https://search.google.com/search-console で「URL プレフィックス」に `https://kaisetu.github.io/rebirth-odds/` を登録する。
2. 確認方法で「HTML ファイル」か「HTML タグ」を選び、表示されたファイル（google….html）かタグを伝えてもらえれば、リポジトリに追加します。
3. 確認できたら「サイトマップ」に `sitemap.xml` を送信し、「URL 検査」でインデックス登録をリクエストする。検索結果に出るまでは数日〜数週間かかることがあります。
