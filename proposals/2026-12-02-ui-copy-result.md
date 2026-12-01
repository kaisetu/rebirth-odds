# 機能改良案：結果テキストのワンタップコピー（外部通信なしシェア）

## 1. 何を、なぜ変えるか
「生まれる確率」で珍しい生き物（人間・シロナガスクジラ・ジャイアントセコイアなど）を引いたとき、SNS やメモに結果をそのまま貼りたい需要が高いです。
- **よくなること**：外部 SNS スクリプトや通信を一切使わず、`navigator.clipboard.writeText()` だけで結果を 1 タップコピーできます。

## 2. 組み込み方針とコードイメージ
```js
async function copyResultText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(isEn ? 'Copied!' : 'コピーしました');
  } catch {
    showToast(isEn ? 'Copy failed' : 'コピーできませんでした');
  }
}
```

## 3. 日英の文言案
- ボタン（日本語）：`結果をコピー` / トースト：`コピーしました`
- ボタン（英語）：`Copy result` / トースト：`Copied!`
- コピー文例（日本語）：`【生まれる確率】私は「シロナガスクジラ」に生まれました（確率：約1/〇〇億）`
