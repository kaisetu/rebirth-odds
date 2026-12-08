/* 生き物の表（動物その6：家畜のヒツジ・ヤギ・アヒル・シチメンチョウ）
   ここにある行（id＝名前）：sheep＝ヒツジ、goat＝ヤギ、duck＝アヒル（肉用のカモ）、turkey＝シチメンチョウ
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。
   1年の出生数 w は、FAO 2021 の「食肉処理された数」（Our World in Data）を、子の死亡（出荷や繁殖に回る前に死ぬ割合）で割り戻した試算。
   計算の考え方と出典は index.html の「データについて」と CHANGELOG.md（2026-12-07）にある。 */
(function (B) {
  var st = B.st, DAY = B.DAY, YR = B.YR;
  B.list.push(
    { id: 'sheep', k: 'ani', g: 'mamm', w: 8e8, n: ['ヒツジ', 'Sheep'], hab: ['ヒツジの牧場', 'a sheep farm'], env: 'field', look: 'sheep', col: '#f4f1ea', size: '1.5 m',
      fact: ['世界では1秒に約20頭のヒツジが食肉処理されている（FAO 2021、Our World in Data）', 'About 20 sheep are slaughtered every second worldwide (FAO 2021, Our World in Data)'],
      st: [
        st(['子ひつじ（母乳で育つ）', 'Lamb, nursing'], 90 * DAY, 0.8, 6, { c: [['lambIll', 1]], off: 'farm', look: 'lamb', sz: '45 cm' }),
        st(['草を食べて育つ', 'Grazing and growing'], 180 * DAY, 0.97, 7, { c: [['flockIll', 1]], off: 'farm', look: 'lamb', end: 'fork', fork: [[0.77, 'die', 'slaughter'], [0.23, 2]], sz: '80 cm' }),
        st(['繁殖用の群れで暮らす', 'Living in the breeding flock'], 5 * YR, 0.8, 9, { c: [['flockIll', 1]], off: 'farm', rep: 5, end: 'die', dc: 'slaughter' })
      ], src: 'OWID21 OMAFRA ADW', est: 1 },
    { id: 'goat', k: 'ani', g: 'mamm', w: 7e8, n: ['ヤギ', 'Goat'], hab: ['ヤギの牧場', 'a goat farm'], env: 'field', look: 'goat', col: '#d8c8a8', size: '1.2 m',
      fact: ['世界では1秒に約16頭のヤギが食肉処理されている（FAO 2021、Our World in Data）', 'About 16 goats are slaughtered every second worldwide (FAO 2021, Our World in Data)'],
      st: [
        st(['子ヤギ（母乳で育つ）', 'Kid, nursing'], 90 * DAY, 0.8, 6, { c: [['kidIll', 1]], off: 'farm', look: 'kid', sz: '40 cm' }),
        st(['草や木の葉を食べて育つ', 'Browsing and growing'], 180 * DAY, 0.96, 7, { c: [['flockIll', 1]], off: 'farm', look: 'kid', end: 'fork', fork: [[0.76, 'die', 'slaughter'], [0.24, 2]], sz: '70 cm' }),
        st(['繁殖用・乳用の群れで暮らす', 'Living in the breeding or dairy herd'], 4 * YR, 0.8, 9, { c: [['flockIll', 1]], off: 'farm', rep: 5, end: 'die', dc: 'slaughter' })
      ], src: 'OWID21 UAEX ADW', est: 1 },
    { id: 'duck', k: 'ani', g: 'bird', w: 4.5e9, n: ['アヒル（肉用のカモ）', 'Meat duck'], hab: ['大きなアヒル舎', 'a large duck house'], env: 'farm', look: 'duck', col: '#fbf8f0', size: '55 cm',
      fact: ['世界では1秒に約137羽のカモ（アヒルなど）が食肉処理されている（FAO 2021、Our World in Data）', 'About 137 ducks are slaughtered every second worldwide (FAO 2021, Our World in Data)'],
      st: [
        st(['ひな（ふ化場から農場へ）', 'Duckling, hatchery to farm'], 7 * DAY, 0.98, 4, { c: [['duckIll', 1]], off: 'farm', look: 'duckling', sz: '12 cm' }),
        st(['アヒル舎で育つ', 'Growing in the house'], 35 * DAY, 0.972, 8, { c: [['duckIll', 1]], off: 'farm', end: 'die', dc: 'slaughter', sz: '40 cm' })
      ], src: 'OWID21 LOH', est: 1 },
    { id: 'turkey', k: 'ani', g: 'bird', w: 6e8, n: ['シチメンチョウ', 'Turkey'], hab: ['大きなシチメンチョウ舎', 'a large turkey house'], env: 'farm', look: 'chick', col: '#8a6a4a', size: '1 m',
      fact: ['世界では1秒に約19羽のシチメンチョウが食肉処理されている（FAO 2021、Our World in Data）', 'About 19 turkeys are slaughtered every second worldwide (FAO 2021, Our World in Data)'],
      st: [
        st(['ひな（ふ化場から農場へ）', 'Poult, hatchery to farm'], 7 * DAY, 0.98, 4, { c: [['turkeyIll', 1]], off: 'farm', sz: '15 cm' }),
        st(['シチメンチョウ舎で育つ', 'Growing in the house'], 112 * DAY, 0.94, 9, { c: [['turkeyIll', 1]], off: 'farm', look: 'hen', end: 'die', dc: 'slaughter' })
      ], src: 'OWID21 ADW', est: 1 }
  );
})(window.RO_SP);
