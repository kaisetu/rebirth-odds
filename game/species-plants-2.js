/* 生き物の表（植物その2：作物のトウモロコシ・ダイズ・雑穀・ヒヨコマメ）。2026-12-09 に追加（雑穀は 2026-12-15、ヒヨコマメは 2026-12-23）。
   ここにある行（id＝名前）：maize＝トウモロコシ（実のつぶ）、soy＝ダイズ（豆）、millet＝雑穀（ミレットのつぶ）、chickpea＝ヒヨコマメ（豆）
   1年の出生数は「世界の収穫量 ÷ 1粒の重さ」（species-plants.js のイネ・コムギと同じ考え方）。出典は index.html の SRCN と「データについて」にある：
   収穫量は USDA FAS（World Agricultural Production, 2024年1月）。トウモロコシ 2022/23 約11.6億トン・2023/24 約12.4億トン、ダイズ 2022/23 約3.75億トン・2023/24 約3.99億トン。
   1粒の重さ：トウモロコシ 0.25〜0.30 g（アイオワ州立大学）、ダイズは1ポンドあたり 2,100〜3,600 粒（Bayer・オクラホマ州立大学）から約0.17 g。
   種になる割合（fork の最後）は、まく粒数（ミネソタ大学・ネブラスカ大学）と収量から試算。ダイズの出芽は約80%（オクラホマ州立大学）。
   雑穀（ミレット）はトウジンビエ・アワ・キビ・シコクビエなどの総称。収穫量は USDA FAS で、2024/25年度 約2,876万トン（2023/24年度 約2,960万トン、10年平均 約2,951万トン）。
   FAOSTAT 2024年は約3,085万トン・約3,066万haで、世界平均の収量は約1.0 t/ha。
   1粒の重さは、トウジンビエの千粒重 約9.4 g、シコクビエ 約3.1 g・キビ 約4.9 g・アワ 約2.1 g（穀物の物性の研究）から代表値 約6 mg とし、1年の出生数は約4.8×10¹⁵粒。
   種になる割合は、まく量（トウジンビエ 3〜4 kg/ha＝インド農業研究会議、シコクビエ・アワ 8〜10 kg/ha）から平均 約6 kg/ha とし、収量 約1.0 t/ha に対して約0.6%。
   1株が実らせる粒数は「収量 ÷ 収穫まで残る株数」から約310。連鎖は 0.006×0.95×0.6×0.9×310 ≒ 0.95。出芽・育成の割合と粒・苗の大きさ、日数は推定。
   ヒヨコマメ：1年の出生数は「世界の生産量 ÷ 1粒の重さ」。生産量は FAOSTAT で、2024年 約1,688万トン
   （2023年 約1,650万トン。インドが大半）。1粒の重さは、100粒重の実測（小粒品種 23〜26 g、中粒 約31 g）から
   代表値 約0.27 g とし、1年の出生数は約6.3×10¹³粒。種になる割合は、まく量（小粒 50〜60 kg/ha・中粒
   60〜90 kg/ha、ICRISAT の種子生産マニュアル。代表 75 kg/ha）と世界平均の収量（約1.15 t/ha）から約6.5%。
   ダイズ（約2%）より高いのは、粒が重くまく量が多いのに、乾いた土地の栽培が主で収量が低いため。
   芽を出す割合は、発芽率 90〜95%（品種試験）をほ場の出芽に割り引いて約8割。1株が実らせる粒数は
   「収量 ÷ 収穫まで残る株数」から約22。連鎖は 0.065×0.95×0.8×0.95×22 ≒ 1.03（実る段階の生存率込みで約0.98）。
   日数は冬作の目安（まいてから収穫まで約120日、種の保存と合わせて1年）。草丈 33〜48 cm（品種試験）、
   粒・苗の大きさは推定。死因 eatenChickpea は、causes-2.js・causes-3.js を open PR（#59・#58）が触っているため、
   競合回避で一時的にこのファイルに置いた（species-plants.js の eatenPeanut と同じ扱い）。マージ後に causes-3.js へ移してよい。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
/* 死因（ヒヨコマメ用。置き場所の理由は上のコメント参照） */
Object.assign(window.RO_DATA.CAUSE, {
  eatenChickpea: [['収穫され、カレーやフムスなどの食べ物になった', 'Harvested and eaten, in curries, hummus and the like'], null]
});
(function (B) {
  var st = B.st, DAY = B.DAY;
  B.list.push(
    { id: 'maize', k: 'pla', g: 'crop', w: 4.4e15, n: ['トウモロコシ（実のつぶ）', 'Maize kernel'], hab: ['トウモロコシ畑', 'a maize field'], env: 'field', look: 'grain', col: '#f2c94c', size: '1 cm',
      fact: ['世界の年間生産量は約12億トン。穀物のなかで最も多く、食べ物のほか家畜のえさや燃料にもなる（USDA FAS 2024）', 'World output is about 1.2 billion tonnes a year, the most of any grain; it becomes food, animal feed and fuel (USDA FAS 2024)'],
      st: [
        st(['雌穂の中で実る', 'Ripening on the cob'], 55 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.9, 'die', 'eatenMaize'], [0.096, 'die', 'lostGrain'], [0.004, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 30 * DAY, 0.92, 6, { c: [['disease', 0.4], ['cold', 0.3], ['drought', 0.3]], off: 'still', look: 'sprout', sz: '20 cm' }),
        st(['育って実を結ぶ', 'Growing and setting kernels'], 100 * DAY, 0.95, 7, { c: [['drought', 0.4], ['parasite', 0.3], ['disease', 0.3]], off: 'still', look: 'grass', rep: 300, end: 'die', dc: 'harvestPlant', sz: '2.5 m' })
      ], src: 'USDA ISU UMN BRIT est', est: 1 },
    { id: 'soy', k: 'pla', g: 'crop', w: 2.3e15, n: ['ダイズ（豆）', 'Soybean seed'], hab: ['ダイズ畑', 'a soybean field'], env: 'field', look: 'grain', col: '#dcc88a', size: '7 mm',
      fact: ['世界の年間生産量は約4億トン。油をしぼったり、豆腐やみそにしたり、家畜のえさにしたりする（USDA FAS 2024）', 'World output is about 400 million tonnes a year; pressed for oil, made into tofu or miso, or fed to livestock (USDA FAS 2024)'],
      st: [
        st(['さやの中で実る', 'Ripening in the pod'], 40 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.89, 'die', 'eatenSoy'], [0.09, 'die', 'lostGrain'], [0.02, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 40 * DAY, 0.8, 6, { c: [['disease', 0.4], ['weather', 0.3], ['drought', 0.3]], off: 'still', look: 'sprout', sz: '20 cm' }),
        st(['育って実を結ぶ', 'Growing and setting pods'], 90 * DAY, 0.95, 7, { c: [['drought', 0.4], ['parasite', 0.3], ['disease', 0.3]], off: 'still', look: 'sprout', rep: 60, end: 'die', dc: 'harvestPlant', sz: '1 m' })
      ], src: 'USDA OSU UNL BRIT est', est: 1 },
    { id: 'millet', k: 'pla', g: 'crop', w: 4.8e15, n: ['雑穀（ミレットのつぶ）', 'Millet grain'], hab: ['雑穀の畑', 'a millet field'], env: 'field', look: 'grain', col: '#cbb26a', size: '2.5 mm',
      fact: ['世界の年間生産量は約2,900万トン（USDA FAS）。トウジンビエ・アワ・キビ・シコクビエなどの総称で、乾いた土地の主食になる', 'World output is about 29 million tonnes a year (USDA FAS); pearl, foxtail, proso and finger millets are staple foods on dry land'],
      st: [
        st(['穂の中で実る', 'Ripening in the head'], 35 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.94, 'die', 'eatenMillet'], [0.054, 'die', 'lostGrain'], [0.006, 1]] }),
        st(['種として乾季を越す', 'Kept as seed over the dry season'], 240 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['雨季に芽を出し、苗になる', 'Sprouting in the rainy season'], 20 * DAY, 0.6, 6, { c: [['drought', 0.4], ['disease', 0.3], ['beetle', 0.3]], off: 'still', look: 'sprout', sz: '10 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 70 * DAY, 0.9, 7, { c: [['drought', 0.4], ['disease', 0.3], ['storm', 0.3]], off: 'still', look: 'grass', rep: 310, end: 'die', dc: 'harvestPlant', sz: '1.2 m' })
      ], src: 'USDA est', est: 1 },
    { id: 'chickpea', k: 'pla', g: 'crop', w: 6.3e13, n: ['ヒヨコマメ（豆）', 'Chickpea seed'], hab: ['ヒヨコマメ畑', 'a chickpea field'], env: 'field', look: 'grain', col: '#e0c090', size: '8 mm',
      fact: ['世界の年間生産量は約1,700万トン（FAOSTAT 2024）。インドが大半を占め、カレーやフムスの材料になる', 'World output is about 17 million tonnes a year (FAOSTAT 2024); India grows most of it, for curries, hummus and the like'],
      st: [
        st(['さやの中で実る', 'Ripening in the pod'], 40 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.88, 'die', 'eatenChickpea'], [0.055, 'die', 'lostGrain'], [0.065, 1]] }),
        st(['種として次のまき時まで眠る', 'Kept as seed until the next sowing'], 245 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 20 * DAY, 0.8, 6, { c: [['drought', 0.4], ['disease', 0.3], ['cold', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育ってさやを結ぶ', 'Growing and setting pods'], 60 * DAY, 0.95, 7, { c: [['drought', 0.4], ['disease', 0.3], ['storm', 0.3]], off: 'still', look: 'sprout', rep: 22, end: 'die', dc: 'harvestPlant', sz: '45 cm' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);

