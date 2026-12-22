/* 生き物の表（植物その4：作物のオート麦・ワタ）。オート麦は 2026-12-10、ワタの種は 2026-12-22 に追加。
   ここにある行（id＝名前）：oats＝オート麦（エンバクのつぶ）、cottonseed＝ワタの種
   1年の出生数は「世界の収穫量 ÷ 1粒の重さ」（species-plants-3.js のオオムギなどと同じ考え方）。
   収穫量は USDA FAS で、2024/25年度 約2,257万トン（2023/24年度 約1,940万トン、10年平均 約2,315万トン）、世界平均の収量は約2.27 t/ha。
   1粒の重さは、千粒重 30〜45 g（アルバータ州農務省 Agdex 100/22-1）・1ポンドあたり 12,000〜17,000粒（アイオワ州立大学の普及資料）から約35 mg とし、
   1年の出生数は約6.4×10¹⁴粒。種になる割合は、まく粒数（目標の株数 250株/m²＝約100万粒/エーカー、アルバータ州農務省。収穫時の株数 100万〜130万株/エーカー、アイオワ州立大学）と
   収量（1エーカーあたり約2,620万粒）から約3.8%。芽を出す割合は、発芽率 92〜95%・定着の損失 10〜20%（アイオワ州立大学）から約8割。
   1株が実らせる粒数は「収量 ÷ 最終の株数」から約36。連鎖は 0.038×0.95×0.8×0.95×36 ≒ 0.99。粒・苗の大きさと日数は推定。
   ワタの種：1年の出生数は「世界の生産量 ÷ 1粒の重さ」。生産量は USDA FAS で、2024/25年度 約4,124万トン
   （2023/24年度 約3,953万トン、2025/26年度 約4,209万トン）。1粒の重さは、千粒重の実測（84.4 g、94.5 g、
   104〜110 g、インド品種 78.7〜103.7 g）から代表値 約95 mg とし、1年の出生数は約4.3×10¹⁴粒。
   種になる割合は、まく粒数（1ヘクタールあたり約7.2万〜10.7万粒、アラバマ州の普及資料と
   Journal of Cotton Science 2020）と収量（綿実で約1.3 t/ha、1ヘクタールあたり約1,370万粒と推定）から約0.7%。
   芽を出す割合は、ほ場での出芽率 52〜86%（同誌）・75〜92%（アラバマ州の試験）から約7割。
   1株が実らせる粒数は「収量 ÷ 収穫まで残る株数」から約240。連鎖は 0.007×0.95×0.7×0.9×240 ≒ 1.01。
   育つ割合と粒・苗の大きさ、日数は推定（まいてから収穫まで150〜180日が目安）。
   死因 eatenCotton は、causes-2.js・causes-3.js を open PR（#59・#58）が触っているため、競合回避で
   一時的にこのファイルに置いた（species-plants.js の eatenPeanut と同じ扱い）。マージ後に causes-3.js へ移してよい。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
/* 死因（ワタの種用。置き場所の理由は上のコメント参照） */
Object.assign(window.RO_DATA.CAUSE, {
  eatenCotton: [['収穫され、油を搾られたか、家畜のえさになった', 'Harvested and crushed for oil, or fed to livestock'], null]
});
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
      ], src: 'USDA ISU est', est: 1 },
    { id: 'cottonseed', k: 'pla', g: 'crop', w: 4.3e14, n: ['ワタの種', 'Cottonseed'], hab: ['ワタ畑', 'a cotton field'], env: 'field', look: 'grain', col: '#8a6d4f', size: '9 mm',
      fact: ['種のまわりの綿毛が衣類の綿になる。種そのものは油や家畜のえさになり、まく分は1%に満たない。世界の年間生産量は約4,100万トン（USDA FAS）', 'The lint around the seed becomes cotton cloth; the seed itself is crushed for oil or fed to livestock, and under 1% is sown. World output is about 41 million tonnes a year (USDA FAS)'],
      st: [
        st(['綿の実の中で実る', 'Ripening inside the cotton boll'], 60 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.94, 'die', 'eatenCotton'], [0.053, 'die', 'lostGrain'], [0.007, 1]] }),
        st(['種として保存される', 'Stored as seed'], 180 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 14 * DAY, 0.7, 6, { c: [['drought', 0.4], ['disease', 0.3], ['cold', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育ち、花が咲いて綿の実を結ぶ', 'Growing, flowering and setting bolls'], 150 * DAY, 0.9, 7, { c: [['drought', 0.4], ['disease', 0.3], ['storm', 0.3]], off: 'still', look: 'grass', rep: 240, end: 'die', dc: 'harvestPlant', sz: '1 m' })
      ], src: 'USDA est', est: 1 }
  );
})(window.RO_SP);
