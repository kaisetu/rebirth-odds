# 機能改良案：図鑑画面の「分類フィルタ＆コレクション進捗バー」

## 1. 何を、なぜ変えるか
今後、生き物の種類が 30〜50 種以上へ増えていくと、図鑑（記録画面）が縦に長くなり探しにくくなります。
- **よくなること**：動物・植物・菌類・原生生物・細菌などの分類タブで絞り込め、さらに「発見済み XX / 全 YY 種」の進捗バーを出すことで、周回プレイのモチベーションが上がります。

## 2. 組み込み方針とコードイメージ
- 既存の `localStorage` キー `inochikuji.rec` の構造を変えずに、表示側のフィルタリングだけで実装できます。
- 外部依存なしの純粋 JS + CSS チップボタン。

```js
// フィルタ状態（all / animal / plant / fungi / protist / bacteria）
const filtered = SPECIES.filter(s => currentCat === 'all' || s.cat === currentCat);
const foundCount = filtered.filter(s => rec[s.id]).length;
```

## 3. 日英の文言案
- 日本語：`すべて` / `動物` / `植物` / `菌類` / `微生物` / `発見済み {n} / {total} 種`
- 英語：`All` / `Animals` / `Plants` / `Fungi` / `Microbes` / `Discovered {n} / {total}`
