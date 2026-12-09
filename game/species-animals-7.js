/* 生き物の表（動物その7：養殖のタイセイヨウサケ）。2026-12-09 に追加。
   ここにある行（id＝名前）：salmon＝養殖のタイセイヨウサケ
   1年の出生数（卵）は、世界の年間生産量（約286万トン、2022年。Kontali・FAO GlobeFish）÷ 出荷の大きさ（4〜5 kg。Mowi）で約6×10⁸尾が出荷されると見て、
   海での生き残り（ノルウェーの1年の累積死亡率 約15%、Fish Health Report 2024）と、淡水の段階の生き残り（出典なし。ふ化場の目安）で割り戻して約9×10⁸（推定を含む）。
   期間：卵はおよそ480〜520度日でふ化（水温8℃で約2か月）、淡水の育成はスモルトまで10〜18か月（卵の期間を含む）、海の育成は10〜24か月（Mowi）。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, DAY = B.DAY;
  B.list.push(
    { id: 'salmon', k: 'ani', g: 'fish', w: 9e8, n: ['養殖のタイセイヨウサケ', 'Farmed Atlantic salmon'], hab: ['北の海辺（ふ化場と海のいけす）', 'hatcheries and sea cages on northern coasts'], env: 'tank', look: 'fish', col: '#b8c2d0', size: '70 cm',
      fact: ['養殖のタイセイヨウサケは世界で年間約290万トン（2022年）。1尾 4〜5 kg ほどで出荷される（Kontali、Mowi）', 'About 2.9 million tonnes of farmed Atlantic salmon are harvested worldwide each year (2022), mostly at 4–5 kg a fish (Kontali, Mowi)'],
      st: [
        st(['卵（ふ化場）', 'Egg in a hatchery'], 60 * DAY, 0.9, 5, { c: [['hatchFail', 1]], off: 'egg', look: 'egg', sz: '5 mm' }),
        st(['稚魚からスモルトまで（淡水の水槽）', 'Fry to smolt (freshwater tanks)'], 300 * DAY, 0.92, 7, { c: [['smoltDie', 1]], off: 'farm', look: 'flarva', sz: '15 cm' }),
        st(['海のいけすで育つ', 'Growing in sea cages'], 480 * DAY, 0.85, 8, { c: [['cageDie', 1]], off: 'farm', env: 'ocean', end: 'die', dc: 'harvestFish', sz: '70 cm' })
      ], src: 'KON MOWI NVI est', est: 1 }
  );
})(window.RO_SP);
