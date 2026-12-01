# 機能改良案：結果画面の「身近な大きさ比較」と出典リンクの折りたたみ表示

## 1. 何を、なぜ変えるか
生き物の大きさ（`sz`）が `0.0001 m`（0.1 mm）や `25 m` などの数値だけでは直感的に伝わりにくいため、結果画面に **身近なものとの 1 行比較** を添え、さらに **出典情報をタップで開ける折りたたみ（`<details>`）** に整理する案です。
- **よくなること**：オタマボヤやゾウリムシのような極小生物とシロナガスクジラのような超大型生物のスケール差が一目で分かり、ゲーム全体の学習価値と納得感が上がる。

## 2. 組み込み方針とコードイメージ
外部依存なし・純粋 JS のヘルパー関数 1 つで実装可能です。

```js
function sizeRefLabel(m, en) {
  if (m < 1e-5) return en ? 'smaller than a red blood cell' : '赤血球より小さい';
  if (m < 1e-4) return en ? 'about a hair thickness' : '髪の毛の太さほど';
  if (m < 1e-3) return en ? 'smaller than a grain of sand' : '砂粒より小さい';
  if (m < 1e-2) return en ? 'about a sesame seed to rice grain' : 'ゴマ〜米粒ほど';
  if (m < 0.1)  return en ? 'palm-sized' : '手のひらサイズ';
  if (m < 1.0)  return en ? 'about a backpack to bicycle wheel' : 'リュック〜自転車の車輪ほど';
  if (m < 5.0)  return en ? 'human to car size' : '人間〜乗用車ほど';
  return en ? 'larger than a city bus' : '大型バスより大きい';
}
```

## 3. 日英の文言案
- 見出し（日本語）：`大きさの目安` / `データの出典を見る`
- 見出し（英語）：`Size reference` / `View data sources`
