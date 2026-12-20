/* 生き物の表（植物その4：作物のオート麦）。2026-12-10 に追加。
   ここにある行（id＝名前）：oats＝オート麦（エンバクのつぶ）
   1年の出生数は「世界の収穫量 ÷ 1粒の重さ」（species-plants-3.js のオオムギなどと同じ考え方）。
   収穫量は USDA FAS で、2024/25年度 約2,257万トン（2023/24年度 約1,940万トン、10年平均 約2,315万トン）、世界平均の収量は約2.27 t/ha。
   1粒の重さは、千粒重 30〜45 g（アルバータ州農務省 Agdex 100/22-1）・1ポンドあたり 12,000〜17,000粒（アイオワ州立大学の普及資料）から約35 mg とし、
   1年の出生数は約6.4×10¹⁴粒。種になる割合は、まく粒数（目標の株数 250株/m²＝約100万粒/エーカー、アルバータ州農務省。収穫時の株数 100万〜130万株/エーカー、アイオワ州立大学）と
   収量（1エーカーあたり約2,620万粒）から約3.8%。芽を出す割合は、発芽率 92〜95%・定着の損失 10〜20%（アイオワ州立大学）から約8割。
   1株が実らせる粒数は「収量 ÷ 最終の株数」から約36。連鎖は 0.038×0.95×0.8×0.95×36 ≒ 0.99。粒・苗の大きさと日数は推定。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, DAY = B.DAY;
  B.list.push(
    { id: 'oats', k: 'pla', g: 'crop', w: 6.4e14, n: ['オート麦（エンバクのつぶ）', 'Oat grain'], hab: ['オート麦畑', 'an oat field'], env: 'field', look: 'grain', col: '#e3d3a1', size: '1 cm',
      fact: ['世界の年間生産量は約2,300万トン（USDA FAS）。オートミールなどの食べ物のほか、家畜のえさになる', 'World output is about 23 million tonnes a year (USDA FAS); it becomes oatmeal and other food, and animal feed'],
      st: [
        st(['穂の中で実る', 'Ripening in the panicle'], 40 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.88, 'die', 'eatenOats'], [0.082, 'die', 'lostGrain'], [0.038, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 30 * DAY, 0.8, 6, { c: [['disease', 0.4], ['cold', 0.3], ['drought', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 70 * DAY, 0.95, 7, { c: [['disease', 0.4], ['drought', 0.35], ['storm', 0.25]], off: 'still', look: 'grass', rep: 36, end: 'die', dc: 'harvestPlant', sz: '1 m' })
      ], src: 'USDA ISU est', est: 1 }
  );
})(window.RO_SP);
