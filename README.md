# 生まれる確率 — 全生物転生シミュレーター

（2026-11-30 に「1.8×10³⁰分の1」から改題）

![生まれる確率（Odds of Being Born）](store/og-1200x630.jpg)

地球で1年に生まれる約1.8×10³⁰の命（細菌・古細菌・原生生物・菌類・植物・動物・人間）の中から、**現実の出生数の比率どおり**にひとつへ生まれ変わり、その一生を生きるブラウザゲームです。
外部のライブラリ・画像・音源・通信は使わず、このリポジトリの中のファイルだけで動きます（`index.html` と、そこから読み込む `game/` の表）。スマホの縦画面向けで、PC でも遊べます。

*Odds of Being Born — a browser game: be reborn as one of the ~1.8×10³⁰ lives born on Earth each year, with real-world odds, and live that life. Japanese and English (follows the browser language).*

## 遊び方

1. タイトルで「転生の範囲」（全生物・真核生物・動物・脊椎動物・哺乳類・人間）を選んで「転生する」。なかま → すみか → 種類の順に、割合どおりの長さで色分けした帯の上を針が走って、生まれ先が決まります（ごく細い当たりは、針のまわりを拡大して本当の幅を見せます）（くじはタップでとばせます）。
2. 「この一生を生きる」で一生が始まります。危険が近づいたら、画面下のボタン（または画面）を**長押しして身を守る**。守っているあいだは成長が止まり、長く守りすぎると飢えます。卵や種のように、自分では動けない時期もあります。画面左下の目盛りは、いまの成長段階の体の大きさの目安です（人間は年齢・国・性別ごとの身長）。
3. 一生が終わると、その生き物の**現実の数値**（同じように生まれたもののうち何割がそこまで生き延びるか、寿命、死因の内訳、くじで当たった位置を示す帯、出典など）が一覧で出ます。出会った種類は図鑑に記録されます。結果は「シェア」で SNS などに共有できます。

**調査の旅**：タイトルから選ぶと、3回の一生で異なる3種類の生物を記録する目標に挑戦できます。途中の範囲変更は1回まで。11の範囲を調査して手帳の印を集めます。通常の転生も引き続き遊べ、確率と既存の記録はそのままです。

操作：スマホはタッチ、PC はマウスの長押しかスペースキー。「×3」で早送り、P / Esc で一時停止、M で音のオン・オフ、Enter で次へ。

## 遊ぶには

- **公開ページ（誰でも遊べます）：https://kaisetu.github.io/rebirth-odds/**
- `index.html` をブラウザで開く
- itch.io 版（投げ銭で開発を応援できます）：https://kaisetu.itch.io/odds-of-being-born
- Claude の artifact 版：https://claude.ai/artifact/XwUeSNcJmAqNYxbQKgMcVr

## データ

確率や生存率の出典は、ゲーム内の「データ出典」（データについて）にまとめています。多くの値は「桁が合っている」レベルの推定で、研究によって数倍の幅があります。

## ファイル

- `index.html` — ゲーム本体
- `CHANGELOG.md` — 変更履歴
- `TODO.md` — 次の改良候補
- `AGENTS.md` — Claude 以外の AI と一緒に開発するときの決まり
- `CLAUDE.md` — Claude の作業メモ（コードの地図・確認の方法）
- `game/` — `index.html` から読み込む表（死因の名前、210の国・地域、人間の死因の名前、身長。各10KB 以下）
- `proposals/` — ほかの AI が出す、出典つきのデータ案の置き場所（書き方は `proposals/README.md`）
- `tools/check.js` — 動作確認のスクリプト（スマホ縦画面の大きさでタイトルから結果画面まで遊び、エラーがないか確かめる。Playwright が必要）
- `artifact-version.txt` — 取り込み・公開した artifact の版
- `sitemap.xml` — Google Search Console に送るサイトマップ
- `store/` — itch.io などに公開するときの説明文・画像と手順（`store/itch-io.md`）、共有したときのカード画像（`store/og-1200x630.jpg`）
- `promo/` — 宣伝の仕組みと貼り付け用の文面（`promo/README.md`）、SNS に自動で投稿する文（`promo/next-post.txt`）
- `tools/announce.mjs` — `promo/next-post.txt` を Bluesky・Mastodon・Misskey・Discord に投稿するスクリプト（GitHub Actions から動く）
- `12b2d14a577341f27af4cde6ca08b855.txt` — 検索エンジンに更新を知らせる IndexNow の鍵（消さないこと）
