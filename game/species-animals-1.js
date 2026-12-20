/* 生き物の表（動物その1：線虫・甲殻類・ダニ・カキ）
   ここにある行（id＝名前）：nema＝土の線虫、seanema＝海底の線虫、cope＝カイアシ類（コペポーダ）、krill＝ナンキョクオキアミ、shrimp＝養殖エビ（バナメイエビなど）、mite＝ササラダニ、oyster＝養殖のカキ
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。
   カキは 2026-12-17 に追加（貝類のファイルが未マージの PR と重なるため競合回避でここに配置。マージ後に移してよい）。
   1年の出生数（卵）w=5×10¹³ は、世界の生産量 約760万トン（2023年。FAO：養殖 7,504,482トン＋天然 約10万トン）を
   出荷の大きさ 約60 g（フランスの出荷は 30〜45 g、地中海では 40 g から）で割った出荷数 約1.3×10¹¹個を、
   段階の生き残り（卵 0.5 × 幼生 0.10 × 稚貝 0.10 × 成貝 0.50 ＝ 0.0025）で割り戻した試算。
   照合：マガキのメスは1回の産卵で 5,000万〜2億個の卵を産み、幼生は 20〜22日ただよって着底する（NOAA）。出荷まで 18〜30か月。
   絵は卵・ノープリウス幼生・ドングリ（殻の代用）を流用。死因は既存のものだけを使い、新しい死因は足していない。
   出典の略号は既存の est（文献値からの試算）。出典はこのコメントと fact に明記した。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    /* ---------- animals ---------- */
    { id: 'nema', k: 'ani', g: 'nema', w: 4.4e21, n: ['土の線虫', 'Soil nematode'], hab: ['畑や森の土', 'field and forest soil'], env: 'soil', look: 'worm', col: '#f0e6d0', size: '0.5 mm',
      fact: ['土の線虫は地球全体で約4.4×10²⁰匹、人ひとりあたり約570億匹（van den Hoogen et al. 2019）', 'About 4.4×10²⁰ soil nematodes on Earth — some 57 billion per person (van den Hoogen et al. 2019)'],
      st: [
        st(['卵', 'Egg'], 2 * DAY, 0.6, 5, { c: [['mite', 0.5], ['parasite', 0.2], ['dry', 0.3]], off: 'egg', look: 'egg', sz: '50 µm' }),
        st(['幼虫', 'Juvenile'], 10 * DAY, 0.02, 10, { c: [['mite', 0.35], ['trap', 0.25], ['dry', 0.2], ['starve', 0.1], ['disease', 0.1]], act: true, sz: '0.3 mm' }),
        st(['成虫：卵を産む', 'Adult, laying eggs'], 20 * DAY, 0.15, 10, { c: [['mite', 0.35], ['trap', 0.2], ['disease', 0.2], ['dry', 0.25]], act: true, rep: 200, end: 'die', dc: 'old' })
      ], src: 'H19', est: 1 },
    { id: 'seanema', k: 'ani', g: 'nema', w: 1e21, n: ['海底の線虫', 'Seafloor nematode'], hab: ['海底の泥', 'seafloor mud'], env: 'seafloor', look: 'worm', col: '#e8eef0', size: '1 mm',
      fact: ['海底の泥の中でも、いちばん数の多い動物は線虫であることが多い', 'In seafloor mud, the most numerous animals are usually nematodes'],
      st: [
        st(['卵', 'Egg'], 5 * DAY, 0.5, 5, { c: [['meioEat', 0.6], ['eggFail', 0.4]], off: 'egg', look: 'egg', sz: '50 µm' }),
        st(['幼虫', 'Juvenile'], 40 * DAY, 0.06, 10, { c: [['meioEat', 0.6], ['disease', 0.2], ['starve', 0.2]], act: true, sz: '0.5 mm' }),
        st(['成虫：卵を産む', 'Adult, laying eggs'], 100 * DAY, 0.2, 10, { c: [['meioEat', 0.6], ['disease', 0.2], ['starve', 0.2]], act: true, rep: 50, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'cope', k: 'ani', g: 'crus', w: 3e21, n: ['カイアシ類（コペポーダ）', 'Copepod'], hab: ['海の表層', 'the sunlit ocean'], env: 'ocean', look: 'cope', col: '#ffcf9a', size: '1 mm',
      fact: ['体長1mmほどの甲殻類。地球で最も数の多い動物のひとつ', 'Crustaceans about 1 mm long — among the most numerous animals on Earth'],
      st: [
        st(['母が抱える卵', 'Egg carried by mother'], 3 * DAY, 0.8, 5, { c: [['fishEat', 0.6], ['eggFail', 0.4]], off: 'egg', look: 'egg', sz: '0.1 mm' }),
        st(['ノープリウス幼生', 'Nauplius larva'], 10 * DAY, 0.1, 9, { c: [['fishEat', 0.35], ['copeCanni', 0.2], ['jelly', 0.15], ['starve', 0.3]], act: true, look: 'naup', sz: '0.2 mm' }),
        st(['コペポダイト幼体', 'Copepodid'], 14 * DAY, 0.3, 9, { c: [['fishEat', 0.45], ['arrow', 0.2], ['jelly', 0.15], ['starve', 0.2]], act: true, sz: '0.5 mm' }),
        st(['成体：卵を産む', 'Adult, carrying eggs'], 40 * DAY, 0.1, 10, { c: [['fishEat', 0.5], ['arrow', 0.15], ['jelly', 0.15], ['disease', 0.2]], act: true, rep: 150, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'krill', k: 'ani', g: 'crus', w: 5e16, n: ['ナンキョクオキアミ', 'Antarctic krill'], hab: ['南極海', 'the Southern Ocean'], env: 'polar', look: 'krill', col: '#ff9a8a', size: '5 cm',
      fact: ['南極海に約8×10¹⁴匹、総重量約3.8億トン（Atkinson et al. 2009）。卵は深く沈んでからふ化し、幼生は泳いで上がってくる', 'About 8×10¹⁴ of them, 379 million tonnes (Atkinson et al. 2009). Eggs sink deep to hatch; larvae swim back up'],
      st: [
        st(['卵（深く沈んでふ化）', 'Egg, sinking deep to hatch'], 10 * DAY, 0.3, 6, { c: [['copeEat', 0.5], ['eggFail', 0.5]], off: 'egg', look: 'egg', env: 'deep', sz: '0.6 mm' }),
        st(['幼生（泳いで上へ）', 'Larva, swimming up'], 21 * DAY, 0.2, 7, { c: [['copeEat', 0.3], ['starve', 0.4], ['jelly', 0.3]], act: true, look: 'naup', env: 'deep', sz: '1 mm' }),
        st(['冬の幼生（海氷の下）', 'Winter larva under sea ice'], 150 * DAY, 0.02, 9, { c: [['iceWinter', 0.6], ['fishEat', 0.2], ['jelly', 0.2]], act: true, look: 'krillj', sz: '7 mm' }),
        st(['若いオキアミ', 'Juvenile krill'], 1.5 * YR, 0.3, 9, { c: [['penguin', 0.3], ['whale', 0.2], ['fishEat', 0.2], ['seal', 0.1], ['starve', 0.2]], act: true, sz: '3 cm' }),
        st(['成体：毎夏、数千個の卵', 'Adult, thousands of eggs each summer'], YR, 0.45, 3.5, { c: [['penguin', 0.3], ['whale', 0.25], ['fishEat', 0.15], ['seal', 0.1], ['net', 0.05], ['disease', 0.15]], act: true, loop: 4, rep: 3000, end: 'die', dc: 'old' })
      ], src: 'A09', est: 1 },
    { id: 'shrimp', k: 'ani', g: 'crus', w: 1e12, n: ['養殖エビ（バナメイエビなど）', 'Farmed shrimp'], hab: ['熱帯の養殖池', 'a tropical shrimp farm'], env: 'tank', look: 'shrimp', col: '#ffc0a8', size: '12 cm',
      fact: ['養殖の甲殻類は1年に約6300億匹が食用にされていると推定される（fishcount, 2022）', 'An estimated 630 billion farmed crustaceans are killed for food each year (fishcount, 2022)'],
      st: [
        st(['卵', 'Egg'], DAY, 0.5, 4, { c: [['hatchFail', 1]], off: 'egg', look: 'egg', sz: '0.2 mm' }),
        st(['幼生（ノープリウス〜ミシス）', 'Larval stages'], 12 * DAY, 0.5, 6, { c: [['hatchFail', 1]], off: 'farm', look: 'naup', sz: '2 mm' }),
        st(['稚エビ', 'Postlarva'], 20 * DAY, 0.7, 6, { c: [['pondDie', 1]], off: 'farm', sz: '1 cm' }),
        st(['養殖池で育つ', 'Growing in a pond'], 100 * DAY, 0.7, 8, { c: [['pondDie', 1]], off: 'farm', end: 'die', dc: 'harvestShrimp' })
      ], src: 'FC', est: 1 },
    { id: 'mite', k: 'ani', g: 'arth', w: 2e19, n: ['ササラダニ', 'Oribatid mite'], hab: ['森の落ち葉の下', 'under forest leaf litter'], env: 'soil', look: 'mite', col: '#a8744a', size: '0.5 mm',
      fact: ['土の節足動物の95%以上はダニとトビムシで、その3分の2がダニ（Rosenberg et al. 2023）', 'Mites and springtails make up over 95% of soil arthropods; two-thirds are mites (Rosenberg et al. 2023)'],
      st: [
        st(['卵', 'Egg'], 20 * DAY, 0.6, 5, { c: [['parasite', 0.4], ['dry', 0.3], ['mite', 0.3]], off: 'egg', look: 'egg', sz: '0.15 mm' }),
        st(['幼虫', 'Larva'], 20 * DAY, 0.5, 7, { c: [['mite', 0.4], ['antEat', 0.2], ['dry', 0.2], ['parasite', 0.2]], act: true, sz: '0.2 mm' }),
        st(['若虫', 'Nymph'], 120 * DAY, 0.5, 8, { c: [['mite', 0.4], ['antEat', 0.2], ['dry', 0.2], ['parasite', 0.2]], act: true, sz: '0.3 mm' }),
        st(['成虫', 'Adult'], 1.5 * YR, 0.3, 10, { c: [['mite', 0.3], ['antEat', 0.2], ['beetle', 0.2], ['disease', 0.3]], act: true, rep: 20, end: 'die', dc: 'old' })
      ], src: 'R23', est: 1 },
    { id: 'oyster', k: 'ani', g: 'moll', w: 5e13, n: ['養殖のカキ（マガキなど）', 'Farmed oyster (Pacific oyster and others)'], hab: ['世界の浅い海辺の養殖場', 'oyster farms on shallow coasts worldwide'], env: 'ocean', look: 'acorn', col: '#c2b096', size: '10 cm',
      fact: ['世界のカキの生産量は年間約760万トン（2023年、FAO）。1秒に約160万個の卵が産まれている（試算）', 'World oyster production is about 7.6 million tonnes a year (2023, FAO). About 1.6 million eggs are spawned every second (estimate)'],
      st: [
        st(['卵', 'Egg'], 1 * DAY, 0.5, 5, { c: [['hatchFail', 1]], off: 'egg', look: 'egg', sz: '50 µm' }),
        st(['幼生（海をただよう）', 'Larva, drifting in the sea'], 21 * DAY, 0.1, 9, { c: [['fishEat', 0.4], ['starve', 0.3], ['disease', 0.3]], act: true, look: 'naup', sz: '0.3 mm' }),
        st(['稚貝（殻にくっついて育つ）', 'Spat, growing on a shell'], 1 * YR, 0.1, 9, { c: [['crab', 0.4], ['fishEat', 0.2], ['starve', 0.2], ['disease', 0.2]], off: 'farm', sz: '1 cm' }),
        st(['成貝（出荷まで育つ）', 'Adult, growing to market size'], 1 * YR, 0.5, 8, { c: [['crab', 0.3], ['disease', 0.3], ['starve', 0.2], ['dry', 0.2]], off: 'farm', end: 'die', dc: 'harvestFish', sz: '8 cm' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);
