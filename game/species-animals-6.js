/* 生き物の表（動物その6：家畜のヒツジ・ヤギ・アヒル・シチメンチョウ・ウマ）
   ここにある行（id＝名前）：sheep＝ヒツジ、goat＝ヤギ、duck＝アヒル（肉用のカモ）、turkey＝シチメンチョウ、horse＝ウマ
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。
   1年の出生数 w は、FAO 2021 の「食肉処理された数」（Our World in Data）を、子の死亡（出荷や繁殖に回る前に死ぬ割合）で割り戻した試算。
   計算の考え方と出典は index.html の「データについて」と CHANGELOG.md（2026-12-07）にある。
   シチメンチョウは 2026-12-16 に追加。食肉処理数は約5.8億羽/年（FAO 2021、Our World in Data の記事の図で1日約160万羽。
   CSV の現行版は約5.4億羽・旧版は約6.6億羽で、出生数約6×10⁸はどの版でも同じ桁）。子の死亡は1週目 2% 以下・以後は週 0.5% 未満・
   全期間でメス 5〜6%・オス 10〜12%、出荷はメス 14〜18週・オス 20週（The Poultry Site「turkey finishing」）のため、
   ひな 7日（生存率 0.98）・育つ 112日＝16週（生存率 0.94）とし、出荷まで生き延びるのは約92%とした。
   成体の大きさ 1 m は野生の体長（オス 100〜125 cm・メス 76〜95 cm、Animal Diversity Web）から、ひな 15 cm は近い家畜からの目安。
   絵はニワトリのひな・めんどりを流用。死因 turkeyIll は、causes.js・causes-2.js・causes-3.js のすべてを
   open PR（#11・#10・#8）が触っているため、競合回避で一時的にこのファイルに置いた。マージ後に causes-2.js へ移してよい。
   ウマは 2026-12-23 に追加。1年の出生数 w=7e6 は、世界の飼育頭数 約6,080万頭（FAO 2020）がほぼ定常であることから、
   出生数≒死亡数＝食肉処理 約500万頭/年（FAO 2020、Eurogroup for Animals 経由でFAOSTATを引用）＋自然死・安楽死
   約200万頭/年（推定）とした試算。平均寿命に直すと約8.7年で、若齢の肉用出荷や廃用馬の食肉処理が多い世界全体では
   競走馬・乗用馬の寿命（25〜30年）よりずっと短くなる。子ウマの死亡は、生後30日で生児出生の5.8%（USDA NAHMS 2015、米国）・
   12か月までで5%（アイルランドのサラブレッド調査）という手厚い管理下の値を、粗放な放牧・使役馬を含む世界全体に割り引いて
   180日で生存率0.91とした。若ウマ終了時に30%・成体終了時に80%が食肉処理へ回る分岐で、出生の約68%（約480万頭/年）が
   食肉処理される計算になる。成体の大きさ 2.3 m は頭胴長の目安（小柄な在来馬が多い）。絵はウシ（cow）を流用し、
   死因は既存の farmIll / slaughter / old を流用する。 */
/* 死因（シチメンチョウ用。置き場所の理由は上のコメント参照） */
Object.assign(window.RO_DATA.CAUSE, {
  turkeyIll: [['シチメンチョウのひなのうちに、病気やけがで死んだ', 'Died as a turkey poult (illness or injury)'], null]
});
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
      ], src: 'OWID21 ADW', est: 1 },
    { id: 'horse', k: 'ani', g: 'mamm', w: 7e6, n: ['ウマ', 'Horse'], hab: ['草原や牧場、厩舎', 'grassland, ranches and stables'], env: 'field', look: 'cow', col: '#8a6a4a', size: '2.3 m',
      fact: ['世界で飼われるウマは約6,100万頭。2020年には約500万頭が食肉処理された（FAO）', 'About 61 million horses are kept worldwide; about 5 million were slaughtered for meat in 2020 (FAO)'],
      st: [
        st(['子ウマ（母乳で育つ）', 'Foal, nursing'], 180 * DAY, 0.91, 6, { c: [['farmIll', 1]], off: 'farm', look: 'lamb', sz: '1.2 m' }),
        st(['離乳して若ウマとして育つ', 'Weaned and growing up'], 2.5 * YR, 0.96, 8, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.3, 'die', 'slaughter'], [0.7, 2]], sz: '1.9 m' }),
        st(['働く・乗られる・繁殖する', 'Working, ridden, breeding'], 9 * YR, 0.86, 9, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.8, 'die', 'slaughter'], [0.2, 3]], rep: 2 }),
        st(['仕事を退いて老いる', 'Retired and growing old'], 10 * YR, 0.7, 7, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'old' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);
