/* 生き物の表（植物その2：作物のトウモロコシ・ダイズ）。2026-12-09 に追加。
   ここにある行（id＝名前）：maize＝トウモロコシ（実のつぶ）、soy＝ダイズ（豆）
   1年の出生数は「世界の収穫量 ÷ 1粒の重さ」（species-plants.js のイネ・コムギと同じ考え方）。出典は index.html の SRCN と「データについて」にある：
   収穫量は USDA FAS（World Agricultural Production, 2024年1月）。トウモロコシ 2022/23 約11.6億トン・2023/24 約12.4億トン、ダイズ 2022/23 約3.75億トン・2023/24 約3.99億トン。
   1粒の重さ：トウモロコシ 0.25〜0.30 g（アイオワ州立大学）、ダイズは1ポンドあたり 2,100〜3,600 粒（Bayer・オクラホマ州立大学）から約0.17 g。
   種になる割合（fork の最後）は、まく粒数（ミネソタ大学・ネブラスカ大学）と収量から試算。ダイズの出芽は約80%（オクラホマ州立大学）。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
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
      ], src: 'USDA OSU UNL BRIT est', est: 1 }
  );
})(window.RO_SP);
