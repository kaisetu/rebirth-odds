/* 生き物の表（動物その5：ニワトリ・ガチョウ・哺乳類・ヒト）
   ここにある行（id＝名前）：broiler＝ブロイラー（肉用のニワトリ）、layer＝採卵鶏のひな、goose＝ガチョウ（肉用）、mouse＝野ネズミ（アカネズミなど）、bat＝コウモリ、pig＝ブタ、cattle＝ウシ、donkey＝ロバ、human＝ヒト
   ガチョウは 2026-12-16 に追加。1年の出生数は、FAOSTAT 2021年の食肉処理数 約7.49億羽（748,725千羽、UNdata 経由）を、出荷まで生き残る割合 約93%（推定）で割り戻して約8×10⁸羽。
   出荷はブロイラー型で8〜9週・約4 kg、重い型で12〜14週・約6 kg（Poultry Extension、TODO.md の調査メモ）ため、育つ段階は70日とした。ひな・育成の生存率とひなの大きさは推定。
   成体の大きさ 85 cm はハイイロガン（家畜ガチョウの祖先）の全長 74〜91 cm の中ほど。絵は duck / duckling を流用。死因は既存の farmIll / slaughter を流用（causes 系は open PR が触っているため）。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    { id: 'broiler', k: 'ani', g: 'bird', w: 7.3e10, n: ['ブロイラー（肉用のニワトリ）', 'Broiler chicken'], hab: ['大きな鶏舎', 'a large broiler shed'], env: 'farm', look: 'chick', col: '#fff0c0', size: '50 cm',
      fact: ['世界では1秒に約2400羽のニワトリが食肉処理されている（FAO 2022、Our World in Data）', 'About 2,400 chickens are slaughtered every second worldwide (FAO 2022, Our World in Data)'],
      st: [
        st(['ひよこ（ふ化場から農場へ）', 'Chick, hatchery to farm'], DAY, 0.99, 4, { c: [['farmIll', 1]], off: 'farm', sz: '10 cm' }),
        st(['鶏舎で育つ', 'Growing in the shed'], 41 * DAY, 0.95, 9, { c: [['farmIll', 1]], off: 'farm', look: 'hen', end: 'die', dc: 'slaughter' })
      ], src: 'OWID', est: 1 },
    { id: 'layer', k: 'ani', g: 'bird', w: 1.2e10, n: ['採卵鶏のひな', 'Laying-hen chick'], hab: ['ふ化場と採卵鶏舎', 'a hatchery and a laying farm'], env: 'farm', look: 'chick', col: '#ffe8a0', size: '45 cm',
      fact: ['卵を産まないオスのひなは、多くの国でふ化後すぐ処分される（禁止したり、卵のうちに雌雄を見分けたりする国もある）', 'Male chicks, which lay no eggs, are culled at hatch in most countries (some ban it or sex the eggs before hatching)'],
      st: [
        st(['ふ化', 'Hatching'], HR, 1, 3, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.5, 'die', 'culled'], [0.5, 1]], sz: '10 cm' }),
        st(['ひなから若鶏へ', 'Growing into a pullet'], 126 * DAY, 0.97, 7, { c: [['farmIll', 1]], off: 'farm', look: 'pullet', sz: '30 cm' }),
        st(['ほぼ毎日、卵を産む', 'Laying an egg almost every day'], 1.2 * YR, 0.92, 9, { c: [['farmIll', 1]], off: 'farm', look: 'hen', end: 'die', dc: 'spent' })
      ], src: 'est', est: 1 },
    { id: 'goose', k: 'ani', g: 'bird', w: 8e8, n: ['ガチョウ（肉用）', 'Meat goose'], hab: ['ガチョウの農場', 'a goose farm'], env: 'farm', look: 'duck', col: '#f2f2ee', size: '85 cm',
      fact: ['世界では1年に約7億4900万羽のガチョウが食肉処理されている（FAOSTAT 2021）', 'About 749 million geese are slaughtered for meat worldwide each year (FAOSTAT 2021)'],
      st: [
        st(['ひな（ふ化場から農場へ）', 'Gosling, hatchery to farm'], 7 * DAY, 0.98, 4, { c: [['farmIll', 1]], off: 'farm', look: 'duckling', sz: '15 cm' }),
        st(['農場で育つ', 'Growing on the farm'], 70 * DAY, 0.95, 8, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'slaughter', sz: '70 cm' })
      ], src: 'est', est: 1 },
    { id: 'mouse', k: 'ani', g: 'mamm', w: 1.6e11, n: ['野ネズミ（アカネズミなど）', 'Wild mouse (wood mouse etc.)'], hab: ['里山の草地', 'meadows and woods'], env: 'burrow', look: 'mouse', col: '#a07a5a', size: '10 cm',
      fact: ['1年に何度も出産するが、ほとんどは1年以内にフクロウやヘビなどに食べられる', 'Breeds several times a year, yet most are eaten by owls or snakes within a year'],
      st: [
        st(['巣の赤ちゃん', 'Pup in the nest'], 21 * DAY, 0.6, 6, { c: [['snake', 0.3], ['weasel', 0.3], ['cold', 0.2], ['starve', 0.2]], off: 'baby', look: 'pup', sz: '4 cm' }),
        st(['子ネズミ', 'Young mouse'], 60 * DAY, 0.25, 10, { c: [['owl', 0.3], ['cat', 0.2], ['snake', 0.2], ['weasel', 0.1], ['starve', 0.1], ['cold', 0.1]], act: true, env: 'field', sz: '8 cm' }),
        st(['おとな：何度も出産', 'Adult, litter after litter'], YR, 0.12, 10, { c: [['owl', 0.35], ['cat', 0.2], ['snake', 0.15], ['cold', 0.15], ['disease', 0.15]], act: true, env: 'field', rep: 24, end: 'die', dc: 'old' })
      ], src: 'G23', est: 1 },
    { id: 'bat', k: 'ani', g: 'mamm', w: 4e10, n: ['コウモリ', 'Bat'], hab: ['洞くつと夜空', 'a cave and the night sky'], env: 'cave', look: 'bat', col: '#5a4a5a', size: '8 cm',
      fact: ['野生の陸の哺乳類の個体数の約3分の2はコウモリと推定されている（Greenspoon et al. 2023）', 'About two-thirds of all wild land mammals are bats (Greenspoon et al. 2023)'],
      st: [
        st(['母に抱かれた赤ちゃん', 'Pup clinging to mother'], 30 * DAY, 0.8, 6, { c: [['fall', 0.6], ['starve', 0.4]], off: 'baby', look: 'batpup', sz: '5 cm' }),
        st(['はじめて飛ぶ夏', 'First summer of flight'], 120 * DAY, 0.7, 9, { c: [['owl', 0.3], ['cat', 0.2], ['hawk', 0.1], ['starve', 0.2], ['weather', 0.2]], act: true, env: 'night' }),
        st(['はじめての冬眠', 'First hibernation'], 150 * DAY, 0.7, 6, { c: [['hibernate', 0.8], ['disease', 0.2]], off: 'still' }),
        st(['おとな：毎年1〜2匹を出産', 'Adult, 1–2 pups a year'], YR, 0.8, 2.5, { c: [['owl', 0.3], ['hibernate', 0.3], ['disease', 0.2], ['collide', 0.2]], act: true, env: 'night', loop: 25, rep: 1, end: 'die', dc: 'old' })
      ], src: 'G23', est: 1 },
    { id: 'pig', k: 'ani', g: 'mamm', w: 1.7e9, n: ['ブタ', 'Pig'], hab: ['養豚場', 'a pig farm'], env: 'farm', look: 'pig', col: '#ffb8b0', size: '1.2 m',
      fact: ['世界では1秒に約47頭のブタが食肉処理されている（FAO 2022、Our World in Data）', 'About 47 pigs are slaughtered every second worldwide (FAO 2022, Our World in Data)'],
      st: [
        st(['子ブタ（母乳で育つ）', 'Piglet, nursing'], 25 * DAY, 0.87, 6, { c: [['crushed', 1]], off: 'farm', sz: '28 cm' }),
        st(['離乳して育つ', 'Weaned and growing'], 50 * DAY, 0.97, 6, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.98, 2], [0.02, 3]], sz: '60 cm' }),
        st(['肥育', 'Fattening'], 110 * DAY, 0.97, 8, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'slaughter' }),
        st(['繁殖用に飼われる', 'Kept for breeding'], 2.5 * YR, 0.9, 9, { c: [['farmIll', 1]], off: 'farm', rep: 50, end: 'die', dc: 'slaughter', sz: '1.5 m' })
      ], src: 'OWID', est: 1 },
    { id: 'cattle', k: 'ani', g: 'mamm', w: 3.5e8, n: ['ウシ', 'Cattle'], hab: ['牧場', 'a cattle farm'], env: 'farm', look: 'cow', col: '#e8e0d8', size: '2 m',
      fact: ['世界では1秒に約10頭のウシが食肉処理されている（FAO 2022、Our World in Data）', 'About 10 cattle are slaughtered every second worldwide (FAO 2022, Our World in Data)'],
      st: [
        st(['子牛', 'Calf'], 180 * DAY, 0.93, 7, { c: [['calfIll', 1]], off: 'farm', end: 'fork', fork: [[0.6, 1], [0.4, 2]], sz: '1 m' }),
        st(['肉牛として育つ', 'Raised for beef'], 1.5 * YR, 0.98, 8, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'slaughter' }),
        st(['乳牛として暮らす', 'Life as a dairy cow'], 4 * YR, 0.9, 9, { c: [['farmIll', 1]], off: 'farm', rep: 4, end: 'die', dc: 'slaughter' })
      ], src: 'OWID', est: 1 },
    /* ロバは 2026-12-25 に追加。w=6e6 は個体数約5300万頭（FAO 2021）÷平均寿命約8.85年の定常近似。
       皮目的の屠殺は年230-480万頭と推定（CRS 2023）、本表では出生の約59%。子は生後1か月死亡約9%から0.86。絵・死因は既存のみ。 */
    { id: 'donkey', k: 'ani', g: 'mamm', w: 6e6, n: ['ロバ', 'Donkey'], hab: ['村や畑、荷道', 'villages, fields, pack trails'], env: 'field', look: 'cow', col: '#9a8f85', size: '1.5 m',
      fact: ['世界で飼われるロバは約5300万頭。皮を取るため年230-480万頭が殺されると推定される（FAO 2021、CRS 2023）', 'About 53 million donkeys are kept worldwide. An estimated 2.3-4.8 million are slaughtered yearly for hides (FAO 2021; CRS 2023)'],
      st: [
        st(['子ロバ', 'Foal'], 180 * DAY, 0.86, 6, { c: [['farmIll', 1]], off: 'farm', look: 'lamb', sz: '80 cm' }),
        st(['若ロバ', 'Young donkey'], 2.5 * YR, 0.94, 8, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.35, 'die', 'slaughter'], [0.65, 2]], sz: '1.3 m' }),
        st(['荷を運び、繁殖する', 'Carrying loads, breeding'], 12 * YR, 0.78, 9, { c: [['farmIll', 1]], off: 'farm', end: 'fork', fork: [[0.75, 'die', 'slaughter'], [0.25, 3]], rep: 2 }),
        st(['仕事を退いて老いる', 'Retired and growing old'], 8 * YR, 0.7, 7, { c: [['farmIll', 1]], off: 'farm', end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'human', k: 'ani', g: 'mamm', w: 132503451, n: ['ヒト', 'Human'], hab: ['', ''], env: 'human', look: 'human', col: '#ffd479', size: '50 cm',
      fact: ['世界で1年に約1億3250万人が生まれる（国連 世界人口推計2024による2026年の推計）', 'About 132.5 million people are born each year (UN World Population Prospects 2024, estimate for 2026)'],
      st: null, src: 'UN' }
  );
})(window.RO_SP);
