/* 生き物の表（動物その2：トビムシ・シロアリ・アリ・カ・ミツバチ・スイギュウ）
   ここにある行（id＝名前）：colle＝トビムシ、termite＝シロアリ（働きアリ）、ant＝アリ、mosq＝カ（蚊）、bee＝ミツバチ（働きバチ）、buffalo＝スイギュウ
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。
   スイギュウは 2026-12-17 に追加（家畜ファイル species-animals-5/6.js が未マージの PR #15/#14 と重なるため競合回避でここに配置。マージ後に移してよい）。
   1年の出生数 w=3×10⁷ は、FAOSTAT「Meat, buffalo」の食肉処理数（2022年 27,971,519頭・2024年 29,040,868頭などから2021年を約2,800万頭と推定）を、
   出荷まで生き延びる割合 約85% で割り戻した試算。子の死亡は、1歳までの死亡率が整った群れで約5%（インド・中央スイギュウ研究所のムラー群れ、
   1992〜2016年で 4.94%）・小規模飼育で 18〜24%（ペシャワール 18%、グジャラート 24%）であることを根拠に、子スイギュウ 180日（生存率 0.90）とした。
   肉用・乳用の分かれ方とその後の段階はウシにならい（乳用は4年で子を3頭：分娩間隔15〜21か月、Buffalo Husbandry in Asia）。
   大きさは子 70 cm（生まれたときの体長57〜77 cm・肩の高さ72〜73 cm。Celikologlu et al. 2019 ほか）、成体 2.7 m（頭胴長240〜300 cm、Wikipedia）。
   絵はウシを流用。死因は既存の farmIll / slaughter を使い、新しい死因は足していない。
   出典の略号は既存の est（文献値からの試算）。FAOSTAT の略号が SRCN にないため、出典はこのコメントと fact に明記した。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    { id: 'colle', k: 'ani', g: 'arth', w: 1.2e19, n: ['トビムシ', 'Springtail'], hab: ['草地の土', 'meadow soil'], env: 'soil', look: 'colle', col: '#c8d0e8', size: '2 mm',
      fact: ['おなかのバネで跳ねて逃げる。土の中に約3×10¹⁸匹（Rosenberg et al. 2023）', 'Escapes by springing with a catapult under its belly; ~3×10¹⁸ in soils (Rosenberg et al. 2023)'],
      st: [
        st(['卵', 'Egg'], 10 * DAY, 0.5, 5, { c: [['mite', 0.4], ['rot', 0.3], ['dry', 0.3]], off: 'egg', look: 'egg', sz: '0.1 mm' }),
        st(['幼体', 'Juvenile'], 40 * DAY, 0.15, 9, { c: [['mite', 0.35], ['spider', 0.15], ['antEat', 0.2], ['dry', 0.3]], act: true, sz: '0.5 mm' }),
        st(['成体：卵を産む', 'Adult, laying eggs'], 120 * DAY, 0.1, 10, { c: [['mite', 0.35], ['spider', 0.15], ['antEat', 0.2], ['dry', 0.3]], act: true, rep: 200, end: 'die', dc: 'old' })
      ], src: 'R23', est: 1 },
    { id: 'termite', k: 'ani', g: 'arth', w: 2.4e17, n: ['シロアリ（働きアリ）', 'Termite (worker)'], hab: ['倒木の中の巣', 'a nest in fallen wood'], env: 'colony', look: 'termite', col: '#f2e6cc', size: '5 mm',
      fact: ['土の節足動物の重さの約4割はシロアリ（Rosenberg et al. 2023）', 'Termites make up about 40% of the weight of soil arthropods (Rosenberg et al. 2023)'],
      st: [
        st(['卵', 'Egg'], 30 * DAY, 0.8, 5, { c: [['disease', 0.5], ['eatenEgg', 0.5]], off: 'egg', look: 'egg', sz: '0.5 mm' }),
        st(['幼虫', 'Nymph'], 60 * DAY, 0.8, 6, { c: [['disease', 1]], off: 'baby', sz: '2 mm' }),
        st(['働きシロアリ', 'Worker'], 1.5 * YR, 0.2, 10, { c: [['antEat', 0.5], ['disease', 0.3], ['birdEat', 0.2]], act: true, ad: 1, end: 'die', dc: 'old' })
      ], src: 'R23', est: 1 },
    { id: 'ant', k: 'ani', g: 'arth', w: 1e17, n: ['アリ', 'Ant'], hab: ['草地の地下の巣', 'an underground nest in a meadow'], env: 'colony', look: 'ant', col: '#4a3a30', size: '5 mm',
      fact: ['地表と落ち葉の中だけで約5×10¹⁶匹と推定されている（Rosenberg et al. 2023）', 'About 5×10¹⁶ live in soil and leaf litter alone (Rosenberg et al. 2023)'],
      st: [
        st(['卵（巣の中）', 'Egg in the nest'], 14 * DAY, 0.7, 5, { c: [['eatenEgg', 1]], off: 'egg', look: 'egg', sz: '0.5 mm' }),
        st(['幼虫', 'Larva'], 20 * DAY, 0.8, 6, { c: [['disease', 0.6], ['eatenEgg', 0.4]], off: 'baby', look: 'larva', sz: '3 mm' }),
        st(['さなぎ', 'Pupa'], 14 * DAY, 0.9, 5, { c: [['disease', 1]], off: 'still', look: 'pupa', end: 'fork', fork: [[0.92, 3], [0.06, 5], [0.02, 7]], sz: '4 mm' }),
        st(['働きアリ：巣の中の仕事', 'Worker: nest duties'], 60 * DAY, 0.85, 7, { c: [['disease', 0.5], ['antEat', 0.5]], act: true, ad: 1 }),
        st(['働きアリ：エサ集め', 'Worker: foraging'], 120 * DAY, 0.2, 10, { c: [['spider', 0.3], ['birdEat', 0.2], ['antEat', 0.3], ['lostOut', 0.2]], act: true, env: 'field', end: 'die', dc: 'old' }),
        st(['オスアリ', 'Male ant'], 30 * DAY, 0.9, 5, { c: [['disease', 1]], off: 'still', look: 'antw', ad: 1 }),
        st(['結婚飛行（オス）', 'Nuptial flight (male)'], DAY, 0.2, 6, { c: [['birdEat', 0.6], ['spider', 0.2], ['weather', 0.2]], act: true, look: 'antw', env: 'sky', end: 'die', dc: 'afterMate' }),
        st(['結婚飛行（女王）', 'Nuptial flight (queen)'], DAY, 0.2, 6, { c: [['birdEat', 0.6], ['spider', 0.2], ['weather', 0.2]], act: true, look: 'antw', env: 'sky', ad: 1, sz: '9 mm' }),
        st(['ひとりで巣作り', 'Founding a nest alone'], 60 * DAY, 0.05, 8, { c: [['antEat', 0.5], ['starve', 0.3], ['queenFail', 0.2]], act: true, look: 'queen', sz: '9 mm' }),
        st(['女王アリ：卵を産み続ける', 'Queen, laying eggs'], YR, 0.85, 3, { c: [['disease', 0.4], ['antEat', 0.6]], off: 'still', look: 'queen', loop: 20, rep: 5000, end: 'die', dc: 'old', sz: '9 mm' })
      ], src: 'R23', est: 1 },
    { id: 'mosq', k: 'ani', g: 'arth', w: 1e16, n: ['カ（蚊）', 'Mosquito'], hab: ['町の水たまり', 'a puddle in town'], env: 'pond', look: 'mosq', col: '#4c4c58', size: '5 mm',
      fact: ['血を吸うのはメスだけ。卵を育てるのに血のたんぱく質が必要', 'Only females bite: they need the protein in blood to make eggs'],
      st: [
        st(['水面の卵', 'Egg on the water'], 2 * DAY, 0.6, 5, { c: [['dry', 0.5], ['fishEat', 0.5]], off: 'egg', look: 'egg', sz: '0.6 mm' }),
        st(['ボウフラ（幼虫）', 'Wriggler (larva)'], 8 * DAY, 0.04, 9, { c: [['fishEat', 0.35], ['yago', 0.3], ['pondDry', 0.2], ['starve', 0.15]], act: true, look: 'wiggler', sz: '6 mm' }),
        st(['オニボウフラ（さなぎ）', 'Tumbler (pupa)'], 2 * DAY, 0.8, 5, { c: [['fishEat', 0.5], ['yago', 0.5]], act: true, look: 'mpupa', end: 'fork', fork: [[0.5, 3], [0.5, 4]], sz: '4 mm' }),
        st(['メスの成虫：血を吸って産卵', 'Female adult: biting and laying'], 21 * DAY, 0.1, 10, { c: [['swat', 0.25], ['birdEat', 0.2], ['batEat', 0.2], ['spider', 0.15], ['weather', 0.2]], act: true, env: 'town', rep: 300, end: 'die', dc: 'old' }),
        st(['オスの成虫（血は吸わない）', 'Male adult (does not bite)'], 10 * DAY, 0.15, 8, { ad: 1, c: [['birdEat', 0.3], ['batEat', 0.3], ['spider', 0.2], ['weather', 0.2]], act: true, env: 'town', end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'bee', k: 'ani', g: 'arth', w: 1.5e13, n: ['ミツバチ（働きバチ）', 'Honeybee (worker)'], hab: ['養蜂の巣箱', 'a beekeeper’s hive'], env: 'hive', look: 'bee', col: '#f0b840', size: '12 mm',
      fact: ['夏の働きバチの寿命は1か月半ほど。巣の外で働き始めると危険が一気に増える。子は産まない', 'A summer worker lives about six weeks; danger jumps once she starts foraging. Workers do not breed'],
      st: [
        st(['卵', 'Egg'], 3 * DAY, 0.95, 4, { c: [['hiveLost', 1]], off: 'egg', look: 'egg', sz: '1.5 mm' }),
        st(['幼虫（育児バチが世話）', 'Larva (fed by nurses)'], 6 * DAY, 0.9, 5, { c: [['hiveLost', 1]], off: 'baby', look: 'larva', sz: '1 cm' }),
        st(['さなぎ', 'Pupa'], 12 * DAY, 0.95, 5, { c: [['hiveLost', 1]], off: 'still', look: 'pupa' }),
        st(['内勤バチ', 'House bee'], 20 * DAY, 0.9, 7, { c: [['hiveLost', 0.6], ['wasp', 0.4]], act: true, ad: 1 }),
        st(['外勤バチ（花へ）', 'Forager'], 20 * DAY, 0.25, 10, { c: [['birdEat', 0.25], ['wasp', 0.25], ['spider', 0.15], ['lostOut', 0.2], ['weather', 0.15]], act: true, env: 'field', end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'buffalo', k: 'ani', g: 'mamm', w: 3e7, n: ['スイギュウ', 'Water buffalo'], hab: ['スイギュウの牧場', 'a buffalo farm'], env: 'farm', look: 'cow', col: '#5c5c58', size: '2.7 m',
      fact: ['世界では1秒に約1頭のスイギュウが食肉処理されている（FAOSTAT）', 'About 1 buffalo is slaughtered every second worldwide (FAOSTAT)'],
      st: [
        st(['子スイギュウ', 'Buffalo calf'], 180 * DAY, 0.9, 7, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.6, 1], [0.4, 2]], sz: '70 cm' }),
        st(['肉用として育つ', 'Raised for meat'], 1.5 * YR, 0.98, 8, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'slaughter' }),
        st(['乳用として暮らす', 'Life as a dairy buffalo'], 4 * YR, 0.9, 9, { c: [['farmIll', 1]], off: 'farm', rep: 3, end: 'die', dc: 'slaughter' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);
