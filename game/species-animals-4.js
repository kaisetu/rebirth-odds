/* 生き物の表（動物その4：両生類・は虫類・鳥（野鳥・スズメ・ツバメ）・ウサギ）
   ここにある行（id＝名前）：toad＝ヒキガエル、turtle＝アオウミガメ、wildbird＝野鳥（小鳥など）、sparrow＝イエスズメ、swallow＝ツバメ、rabbit＝ウサギ（肉用）、pigeon＝ドバト
   ウサギは 2026-12-16 に追加（家畜のファイル species-animals-5/6.js は未マージのブランチが触っているため、競合回避でここに置いた。マージ後に移してよい）。
   1年の出生数は、OWID の種類別 CSV（land-animals-slaughtered-for-meat.csv、FAO）の2021年 食肉処理数 586,659,968羽を、
   出荷まで生き残る割合 約74%（離乳まで約15%死亡［Planinc et al. 2011 ほか］、離乳〜出荷 10〜15%死亡［メイン大学 Extension #1044、出荷8〜10週・約2 kg］）で割り戻して約8×10⁸羽。
   成体の大きさ 0.4 m はヨーロッパノウサギ頭胴長 34〜50 cm（コロンビア大学）の中ほど、子ウサギ 10 cm は生まれたとき4〜5インチ。
   絵は mouse を流用。死因は既存の farmIll / slaughter を流用（causes 系は open PR が触っているため）。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    { id: 'toad', k: 'ani', g: 'amph', w: 5e13, n: ['ヒキガエル', 'Toad'], hab: ['里山の池', 'a pond in the countryside'], env: 'pond', look: 'frog', col: '#a07a50', size: '12 cm',
      fact: ['ひも状につながった卵を、1回に数千個も産む', 'Lays thousands of eggs at once, in long strings'],
      st: [
        st(['卵（ひも状の卵塊）', 'Egg in a string'], 7 * DAY, 0.5, 5, { c: [['fishEat', 0.4], ['rot', 0.3], ['pondDry', 0.3]], off: 'egg', look: 'egg', sz: '2 mm' }),
        st(['オタマジャクシ', 'Tadpole'], 60 * DAY, 0.005, 10, { c: [['yago', 0.3], ['waterBeetle', 0.2], ['fishEat', 0.2], ['birdEat', 0.1], ['pondDry', 0.2]], act: true, look: 'tadpole', sz: '3 cm' }),
        st(['子ガエル', 'Toadlet'], YR, 0.1, 8, { c: [['snake', 0.3], ['birdEat', 0.3], ['dry', 0.2], ['collide', 0.2]], act: true, env: 'field', sz: '2 cm' }),
        st(['成体：毎春、数千個の卵', 'Adult, thousands of eggs each spring'], YR, 0.75, 3, { c: [['snake', 0.3], ['chytrid', 0.2], ['collide', 0.3], ['cold', 0.2]], act: true, env: 'field', loop: 8, rep: 5000, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'turtle', k: 'ani', g: 'amph', w: 1e8, n: ['アオウミガメ', 'Green sea turtle'], hab: ['熱帯の砂浜', 'a tropical beach'], env: 'beach', look: 'turtle', col: '#6a9a70', size: '1 m',
      fact: ['ふ化した子ガメのうち、おとなになれるのは1000匹に1匹ほどといわれる', 'Roughly one hatchling in a thousand is said to reach adulthood'],
      st: [
        st(['卵（砂の中）', 'Egg in the sand'], 60 * DAY, 0.7, 6, { c: [['eggPred', 0.6], ['flood', 0.4]], off: 'egg', look: 'egg', sz: '4.5 cm' }),
        st(['海へ走る！', 'Dash to the sea!'], HR, 0.7, 8, { c: [['crab', 0.5], ['birdEat', 0.5]], act: true, sz: '5 cm' }),
        st(['漂流の年月', 'The lost years'], 5 * YR, 0.02, 9, { c: [['fishEat', 0.4], ['birdEat', 0.2], ['plastic', 0.2], ['starve', 0.2]], act: true, env: 'ocean', sz: '20 cm' }),
        st(['若いカメ', 'Young turtle'], 20 * YR, 0.15, 9, { c: [['shark', 0.4], ['bycatch', 0.3], ['plastic', 0.2], ['disease', 0.1]], act: true, env: 'ocean', sz: '60 cm' }),
        st(['成体：数年ごとに砂浜で産卵', 'Adult, nesting every few years'], YR, 0.93, 2.5, { c: [['bycatch', 0.5], ['shark', 0.3], ['disease', 0.2]], act: true, env: 'ocean', loop: 40, rep: 30, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'wildbird', k: 'ani', g: 'bird', w: 4.5e10, n: ['野鳥（小鳥など）', 'Wild bird (songbirds etc.)'], hab: ['森や林', 'woods and forests'], env: 'forest', look: 'bird', col: '#8a9a6a', size: '15 cm',
      fact: ['世界の野鳥は約500億羽、人ひとりあたり約6羽（Callaghan et al. 2021）', 'About 50 billion wild birds — six per person (Callaghan et al. 2021)'],
      st: [
        st(['卵', 'Egg'], 13 * DAY, 0.75, 5, { c: [['crow', 0.4], ['snake', 0.3], ['weather', 0.3]], off: 'egg', look: 'egg', env: 'nest', sz: '2 cm' }),
        st(['ひな', 'Nestling'], 15 * DAY, 0.75, 6, { c: [['nestFail', 0.5], ['crow', 0.3], ['snake', 0.2]], off: 'baby', look: 'nestling', env: 'nest', sz: '8 cm' }),
        st(['巣立ち〜はじめての冬', 'Fledgling and first winter'], YR, 0.25, 10, { c: [['hawk', 0.3], ['cat', 0.2], ['starve', 0.3], ['disease', 0.2]], act: true }),
        st(['成鳥：毎年子育て', 'Adult, breeding each year'], YR, 0.55, 3, { c: [['hawk', 0.3], ['cat', 0.2], ['disease', 0.25], ['cold', 0.25]], act: true, loop: 10, rep: 8, end: 'die', dc: 'old' })
      ], src: 'C21', est: 1 },
    { id: 'sparrow', k: 'ani', g: 'bird', w: 3e9, n: ['イエスズメ', 'House sparrow'], hab: ['人の住む町', 'a town'], env: 'town', look: 'bird', col: '#a0805a', size: '15 cm',
      fact: ['世界で最も数の多い野鳥で、約16億羽（Callaghan et al. 2021）', 'The world’s most numerous wild bird, about 1.6 billion (Callaghan et al. 2021)'],
      st: [
        st(['卵', 'Egg'], 12 * DAY, 0.8, 5, { c: [['crow', 0.4], ['snake', 0.3], ['weather', 0.3]], off: 'egg', look: 'egg', env: 'nest', sz: '2 cm' }),
        st(['ひな', 'Nestling'], 15 * DAY, 0.75, 6, { c: [['nestFail', 0.5], ['crow', 0.3], ['cat', 0.2]], off: 'baby', look: 'nestling', env: 'nest', sz: '8 cm' }),
        st(['巣立ち〜はじめての冬', 'Fledgling and first winter'], YR, 0.25, 10, { c: [['cat', 0.3], ['hawk', 0.2], ['starve', 0.2], ['disease', 0.15], ['collide', 0.15]], act: true }),
        st(['成鳥：毎年子育て', 'Adult, breeding each year'], YR, 0.55, 3, { c: [['cat', 0.3], ['hawk', 0.25], ['disease', 0.25], ['cold', 0.2]], act: true, loop: 12, rep: 8, end: 'die', dc: 'old' })
      ], src: 'C21', est: 1 },
    { id: 'swallow', k: 'ani', g: 'bird', w: 2e9, n: ['ツバメ', 'Barn swallow'], hab: ['農家ののき下', 'the eaves of a farmhouse'], env: 'nest', look: 'swallow', col: '#3a4a7a', size: '17 cm',
      fact: ['約11億羽（Callaghan et al. 2021）。毎年、数千kmを渡る', 'About 1.1 billion (Callaghan et al. 2021); migrates thousands of kilometres each year'],
      st: [
        st(['卵', 'Egg'], 15 * DAY, 0.85, 5, { c: [['crow', 0.5], ['snake', 0.5]], off: 'egg', look: 'egg', sz: '2 cm' }),
        st(['ひな', 'Nestling'], 20 * DAY, 0.8, 6, { c: [['nestFail', 0.6], ['crow', 0.4]], off: 'baby', look: 'nestling', sz: '8 cm' }),
        st(['はじめての渡り', 'First migration'], 60 * DAY, 0.4, 9, { c: [['hawk', 0.3], ['migration', 0.5], ['collide', 0.2]], act: true, env: 'sky' }),
        st(['越冬地で1年目', 'First year in the winter range'], 300 * DAY, 0.6, 7, { c: [['hawk', 0.3], ['starve', 0.4], ['weather', 0.3]], act: true, env: 'sky' }),
        st(['成鳥：毎年の渡りと子育て', 'Adult, migrating and breeding'], YR, 0.45, 3, { c: [['migration', 0.5], ['hawk', 0.3], ['weather', 0.2]], act: true, env: 'sky', loop: 8, rep: 8, end: 'die', dc: 'old' })
      ], src: 'C21', est: 1 },
    { id: 'rabbit', k: 'ani', g: 'mamm', w: 8e8, n: ['ウサギ（肉用）', 'Meat rabbit'], hab: ['ウサギの飼育場', 'a rabbit farm'], env: 'farm', look: 'mouse', col: '#b8a88a', size: '40 cm',
      fact: ['世界では1年に約5億8700万羽のウサギが食肉処理されている（FAO 2021、Our World in Data）', 'About 587 million rabbits are slaughtered for meat worldwide each year (FAO 2021, Our World in Data)'],
      st: [
        st(['子ウサギ（母乳で育つ）', 'Kit, nursing'], 28 * DAY, 0.85, 4, { c: [['farmIll', 1]], off: 'farm', sz: '10 cm' }),
        st(['飼育場で育つ', 'Growing on the farm'], 42 * DAY, 0.875, 8, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'slaughter', sz: '35 cm' })
      ], src: 'OWID21', est: 1 },
    /* ドバトは 2026-12-25 に追加。w=2.5e8 は試算：世界個体数は最大約1億2000万羽と推定され（IUCN/BirdLife系）、
       繁殖つがい約3100万×2卵×年4回≒2.5億卵。繁殖は Hetmański & Barkowska 2008（平均4.4回・巣立ち雛3.6羽/つがい/年）を
       割り引き、卵→巣立ち積0.65×0.63≒0.41は 3.6/(2×4.4) に合わせた。抱卵18日・巣立ち30日・全長33cm、典型寿命約3年（BTO）。
       成体到達積0.102×生涯卵9.8≒1.0。絵は bird、死因は既存のみ。 */
    { id: 'pigeon', k: 'ani', g: 'bird', w: 2.5e8, n: ['ドバト', 'Rock pigeon'], hab: ['駅前や公園', 'stations and parks'], env: 'town', look: 'bird', col: '#7b8794', size: '33 cm',
      fact: ['世界で最大約1億2000万羽と推定される。1回2卵で、年に何度も繁殖する', 'Up to about 120 million worldwide; two eggs at a time, several broods a year'],
      st: [
        st(['卵', 'Egg'], 18 * DAY, 0.65, 5, { c: [['nestFail', 0.4], ['crow', 0.35], ['weather', 0.25]], off: 'egg', look: 'egg', env: 'nest', sz: '4 cm' }),
        st(['ひな（ピジョンミルク）', 'Chick (crop milk)'], 30 * DAY, 0.63, 6, { c: [['nestFail', 0.3], ['crow', 0.25], ['disease', 0.25], ['starve', 0.2]], off: 'baby', look: 'nestling', env: 'nest', sz: '20 cm' }),
        st(['若鳥（はじめての1年）', 'Juvenile (first year)'], 317 * DAY, 0.25, 10, { c: [['starve', 0.25], ['cat', 0.25], ['disease', 0.2], ['collide', 0.15], ['hawk', 0.15]], act: true }),
        st(['成鳥：年に何度も子育て', 'Adult, brood after brood'], YR, 0.6, 3, { c: [['hawk', 0.3], ['disease', 0.3], ['collide', 0.25], ['cat', 0.15]], act: true, loop: 8, rep: 4, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);
