/* 生き物の表（動物その7：養殖のタイセイヨウサケ・サンゴ）。2026-12-09 に追加（サンゴは 2026-12-10）。
   ここにある行（id＝名前）：salmon＝養殖のタイセイヨウサケ、coral＝サンゴ
   1年の出生数（卵）は、世界の年間生産量（約286万トン、2022年。Kontali・FAO GlobeFish）÷ 出荷の大きさ（4〜5 kg。Mowi）で約6×10⁸尾が出荷されると見て、
   海での生き残り（ノルウェーの1年の累積死亡率 約15%、Fish Health Report 2024）と、淡水の段階の生き残り（出典なし。ふ化場の目安）で割り戻して約9×10⁸（推定を含む）。
   期間：卵はおよそ480〜520度日でふ化（水温8℃で約2か月）、淡水の育成はスモルトまで10〜18か月（卵の期間を含む）、海の育成は10〜24か月（Mowi）。
   サンゴ：1年の出生数は、インド太平洋のサンゴ礁で1回の一斉産卵に放たれる卵の推計 約3.46×10¹⁸個（Bilodeau & Quigley, Ecology and Evolution 2026。277種・55属。形質の補完とサンゴ被度のデータからの一次近似で、著者らも高い方では過大評価の傾向があると述べている。ほとんどの種は年に1回産卵するので、1年の数として使う。世界のサンゴ礁の大部分はインド太平洋にある）を 3.5×10¹⁸個として丸めた（推定を含む）。1秒あたり約1.1×10¹¹個。
   1群体あたりの卵は 1回の産卵で平均 約113万個（同論文。範囲は約3.4万〜375万個）で、rep は 1e6 とした。受精率は密集した卵塊では高いが、まばらだと低い（ミドリイシ属の一種 A. palmata で自然受精 15%、精子を足すと 95%。0.5 は中間の概数）。
   プラヌラ幼生のうち定着に至るのはごくわずか（実験室では 2〜3週間で約10%が生き残る、Nozawa & Harrison 2008。野外では食べられる・流されるなどでさらに低い。0.1% は推定。子孫が定着して成体まで生きる割合は 0.1〜0.001% 未満、dela Cruz & Harrison 2017）。
   着生後の1年の生存率は 0.4%（1か月のポリプの生存率 約0.2%、Shlesinger & Loya 1991。着生後の 3〜12か月の死亡率は 60〜90%、Sorokin 1995）。
   若い群体が成熟するまでの生存率は 3年で 20%（1〜2歳のあいだに 70〜80% が死ぬ、dela Cruz & Harrison 2017 のまとめ。A. tenuis は 2年で 13 cm を超えて産卵可能になる、Frontiers in Marine Science 2021）。
   成熟した群体は 5年間、毎年産卵する（5回）。連鎖は 0.5×0.001×0.004×0.2×0.5×1e6×5 ＝ 1.0。
   大きさは卵 0.7 mm（ミドリイシの卵 600〜700 µm、Nature Communications 2018）・プラヌラ幼生 1 mm・ポリプ 2 mm・若い群体 15 cm（2年で平均 11.1 cm、3年で 17 cm、Frontiers 2021）・成熟した群体 1 m。一生は約9年。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, DAY = B.DAY, YR = B.YR;
  B.list.push(
    { id: 'salmon', k: 'ani', g: 'fish', w: 9e8, n: ['養殖のタイセイヨウサケ', 'Farmed Atlantic salmon'], hab: ['北の海辺（ふ化場と海のいけす）', 'hatcheries and sea cages on northern coasts'], env: 'tank', look: 'fish', col: '#b8c2d0', size: '70 cm',
      fact: ['養殖のタイセイヨウサケは世界で年間約290万トン（2022年）。1尾 4〜5 kg ほどで出荷される（Kontali、Mowi）', 'About 2.9 million tonnes of farmed Atlantic salmon are harvested worldwide each year (2022), mostly at 4–5 kg a fish (Kontali, Mowi)'],
      st: [
        st(['卵（ふ化場）', 'Egg in a hatchery'], 60 * DAY, 0.9, 5, { c: [['hatchFail', 1]], off: 'egg', look: 'egg', sz: '5 mm' }),
        st(['稚魚からスモルトまで（淡水の水槽）', 'Fry to smolt (freshwater tanks)'], 300 * DAY, 0.92, 7, { c: [['smoltDie', 1]], off: 'farm', look: 'flarva', sz: '15 cm' }),
        st(['海のいけすで育つ', 'Growing in sea cages'], 480 * DAY, 0.85, 8, { c: [['cageDie', 1]], off: 'farm', env: 'ocean', end: 'die', dc: 'harvestFish', sz: '70 cm' })
      ], src: 'KON MOWI NVI est', est: 1 },
    { id: 'coral', k: 'ani', g: 'sea', w: 3.5e18, n: ['サンゴ', 'Coral'], hab: ['熱帯の浅いサンゴ礁', 'shallow tropical coral reefs'], env: 'sea', look: 'coral', col: '#ff8a7a', size: '1 m',
      fact: ['インド太平洋のサンゴ礁では、1回の一斉産卵で約3.5×10¹⁸個の卵が放たれるという推計がある（Bilodeau & Quigley, Ecology and Evolution 2026）', 'Reefs of the Indo-Pacific are estimated to release about 3.5×10¹⁸ eggs in a single mass spawning (Bilodeau & Quigley, Ecology and Evolution 2026)'],
      st: [
        st(['卵が放たれ、受精する', 'Eggs released and fertilised'], 5 * DAY, 0.5, 5, { c: [['eggFail', 0.5], ['fishEat', 0.5]], off: 'egg', look: 'egg', sz: '0.7 mm' }),
        st(['プラヌラ幼生として漂う', 'Drifting as a planula larva'], 21 * DAY, 0.001, 6, { c: [['fishEat', 0.5], ['jelly', 0.3], ['starve', 0.2]], act: true, look: 'larva', sz: '1 mm' }),
        st(['着生してポリプになる', 'Settling into a polyp'], 1 * YR, 0.004, 8, { c: [['disease', 0.4], ['fishEat', 0.3], ['starve', 0.3]], off: 'still', look: 'coral', sz: '2 mm' }),
        st(['若い群体として育つ', 'Growing as a young colony'], 3 * YR, 0.2, 9, { c: [['disease', 0.4], ['storm', 0.3], ['fishEat', 0.3]], off: 'still', sz: '15 cm' }),
        st(['成熟した群体：毎年、一斉に産卵する', 'Mature colony, spawning each year'], YR, 0.5, 4, { c: [['disease', 0.4], ['storm', 0.3], ['starve', 0.3]], off: 'still', loop: 5, rep: 1e6, end: 'die', dc: 'old', sz: '1 m' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);
