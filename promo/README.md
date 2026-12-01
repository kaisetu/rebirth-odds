# 宣伝（promo/）

ゲームを知ってもらうための仕組みと、貼り付けて使える文面です。パスワード・アプリパスワード・トークンは、チャットには貼らず、GitHub の Secret にだけ入れてください。

## 1. 自動でしていること（設定は要らない）

- **共有したときのカード**：URL を X・LINE・Bluesky・Discord などに貼ると、大きな画像（`store/og-1200x630.jpg`）つきで表示されます。検索エンジン向けの説明（構造化データ）も `index.html` に入れてあります。
- **結果画面の「シェア」**：スマホでは共有メニュー、PC では X・Bluesky・LINE・Misskey へのリンクを出します。itch.io の中で遊んでいるときは itch.io のページ、それ以外では公開ページを共有します。
- **検索エンジンへの知らせ（IndexNow）**：毎日 19:37（日本時間）に、前の日からゲームが変わっていれば Bing などに知らせます（`.github/workflows/indexnow.yml`。鍵はリポジトリの一番上の `12b2d14a577341f27af4cde6ca08b855.txt`）。
- **SNS への投稿**：`promo/next-post.txt` が main で変わると、下の2で Secret を登録したサービスに投稿します（`.github/workflows/announce.yml`、`tools/announce.mjs`）。毎日の更新で、遊ぶ人に見える変更があった日にだけ Claude がこのファイルを書きかえます。

## 2. SNS の自動投稿を始める（サービスごとに1回だけ）

ゲーム用のアカウントを作り、自動で投稿していることがわかるようにしておくと安心です（Mastodon・Misskey はプロフィールの「Bot」の設定をオンにする）。Secret の登録場所は https://github.com/kaisetu/rebirth-odds/settings/secrets/actions の「New repository secret」です（スマホではブラウザをデスクトップ表示にすると操作しやすい）。

| サービス | 作るもの（各サービスの設定画面で） | Secret の名前 |
|---|---|---|
| Bluesky | 設定 → プライバシーとセキュリティ → アプリパスワード → 追加 | `BLUESKY_HANDLE`（例 `xxx.bsky.social`）と `BLUESKY_APP_PASSWORD` |
| Mastodon | 設定 → 開発 → 新規アプリ（権限は `write:statuses` だけ）→ アクセストークン | `MASTODON_URL`（例 `https://mastodon.social`）と `MASTODON_TOKEN` |
| Misskey | 設定 → API → アクセストークンの発行（「ノートを作成・削除する」だけ） | `MISSKEY_URL`（例 `https://misskey.io`）と `MISSKEY_TOKEN` |
| Discord | サーバー設定 → 連携サービス → ウェブフック → 新しいウェブフック → URL をコピー | `DISCORD_WEBHOOK_URL` |

登録したら、GitHub の Actions →「SNS に投稿する」→「Run workflow」で、今の `next-post.txt`（紹介文）を投稿できます（しなくても、次に更新があった日に投稿されます）。投稿の結果は、その実行のログに出ます。やめたいときは Secret を消すか、各サービスでアプリパスワードやトークンを取り消してください。

## 3. X・Threads・Instagram など

X の API は投稿ごとに料金がかかる（X の開発者向けの案内では、リンクつきの投稿は1件 $0.20）ので、GitHub からは投稿しません。予約投稿サービスの **Buffer** か **Typefully** に X などのアカウントをつなぎ、そのサービスを Claude のコネクタとしてつなぐと、毎日の更新で同じ文をそこから投稿します（Bluesky・Mastodon は2の仕組みで投稿するので、二重にならないよう除きます）。毎日の更新はスケジュールタスクとして動くので、つないだら会話で知らせてください。タスクからそのコネクタが使えるか確かめます。

## 4. 1回だけ手で出すところ

自動の投稿が禁止されている場所や、作った本人が出す決まりの場所です。出す前に、それぞれのルールを読んでください。

**Reddit（r/WebGames など）** — タイトル：

```
Odds of Being Born: get reborn as one of the ~1.8×10³⁰ lives born on Earth each year, with real-world odds (free, browser, mobile)
```

本文：

```
A small browser game: you're reborn as a random living thing, weighted by how many of each are actually born per year. So you'll almost always be a bacterium (about 94%) or an archaeon; a human comes up about once in 1.3×10²². Hold to protect yourself when danger comes. When your life ends you see the real numbers for what you were: how many survive that long, lifespan and causes of death (sources are listed in the game).

Play: https://kaisetu.github.io/rebirth-odds/
itch.io: https://kaisetu.itch.io/odds-of-being-born

Made with Claude (AI), which also improves it every day. Japanese and English.
```

**Hacker News（Show HN）** — タイトルと URL：

```
Show HN: Odds of Being Born – reincarnation weighted by real birth counts
```

```
https://kaisetu.github.io/rebirth-odds/
```

最初のコメント（自分で付ける）：

```
Each year about 1.8×10³⁰ organisms are born on Earth, almost all of them bacteria and archaea. This game draws your next life with those real shares (the lottery bars are drawn to scale and zoom in on tiny slivers), then lets you live it. At the end it shows survival rates, lifespans and causes of death from published estimates; most numbers are order-of-magnitude, and the sources are in the game's data sheet. Corrections to the data are very welcome. It is written and updated daily by Claude (AI); no external libraries or network calls.
```

**itch.io のコミュニティ（Release Announcements）** — タイトル：

```
Odds of Being Born: reincarnation with real-world odds (HTML5, mobile, free)
```

本文は Reddit の本文と同じでかまいません。

**日本語の紹介文**（X・note・ブログなどに）：

```
地球で1年に生まれる約1.8×10³⁰の命から、現実の確率でひとつに転生して一生を生きるブラウザゲーム「生まれる確率」を作りました。細菌に生まれる確率は約94%、人間は約1.3×10²²分の1。危険が来たら長押しで身を守り、一生が終わると、生き延びる割合や死因など現実の数値がわかります。AI（Claude）が毎日改良しています。 #生まれる確率
https://kaisetu.github.io/rebirth-odds/
```

## 5. GitHub のリポジトリの「About」（2026-12-02 に入力済み）

Claude からはリポジトリの設定を変えられないため、https://github.com/kaisetu/rebirth-odds の右側「About」の歯車から入れてください。

- Description：`生まれる確率（Odds of Being Born）— 地球で1年に生まれる約1.8×10³⁰の命から、現実の確率でひとつに転生して一生を生きるブラウザゲーム`
- Website：`https://kaisetu.github.io/rebirth-odds/`
- Topics：`browser-game` `html5-game` `simulation-game` `educational-game` `biology` `probability` `science` `javascript` `mobile-game` `reincarnation`

## 6. Bing Webmaster Tools（任意・手で1回）

https://www.bing.com/webmasters で「Google Search Console からインポート」を選ぶと、確認済みのサイトをそのまま登録できます。Bing での表示回数などが見られるようになります（IndexNow はこれがなくても動きます）。

## 7. 毎日の更新で Claude が `next-post.txt` を書くときの決まり

- 遊ぶ人に見える変更（新しい生き物、データの追加や見直し、新しい機能）があった日だけ書きかえる。1日1回まで。内部の変更だけの日は書きかえない。
- 日本語で120文字以内の本文、ハッシュタグは `#生まれる確率` の1つだけ、改行して公開ページの URL。数値は出典のあるものだけを書き、大げさに書かない。
- Buffer か Typefully のコネクタが使えるときは、同じ文を X など（Bluesky・Mastodon 以外）にも投稿する。
