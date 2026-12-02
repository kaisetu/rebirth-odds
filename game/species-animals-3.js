/* 生き物の表（動物その3：魚・イカ）
   ここにある行（id＝名前）：bristle＝ヨコエソ（深海の小魚）、anchovy＝カタクチイワシ、cod＝タイセイヨウダラ、farmfish＝養殖魚（コイ・ティラピアなど）、squid＝スルメイカ
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    { id: 'bristle', k: 'ani', g: 'fish', w: 5e17, n: ['ヨコエソ（深海の小魚）', 'Bristlemouth'], hab: ['水深1000mの暗い海', 'the dark sea 1,000 m down'], env: 'deep', look: 'bristle', col: '#4a5a78', size: '4 cm',
      fact: ['地球で最も数の多い脊椎動物とされ、その数は数千兆匹（WHOI）。多くの種はオスとして育ち、のちにメスに変わる', 'Thought to be the most numerous vertebrate — quadrillions of them (WHOI). Many start life male and become female'],
      st: [
        st(['卵', 'Egg'], 3 * DAY, 0.3, 5, { c: [['copeEat', 0.4], ['fishEat', 0.3], ['eggFail', 0.3]], off: 'egg', look: 'egg', env: 'ocean', sz: '0.7 mm' }),
        st(['仔魚', 'Larva'], 30 * DAY, 0.03, 9, { c: [['fishEat', 0.35], ['jelly', 0.2], ['arrow', 0.15], ['starve', 0.3]], act: true, look: 'flarva', env: 'ocean', sz: '5 mm' }),
        st(['稚魚（深海へ）', 'Juvenile, moving deep'], 90 * DAY, 0.2, 8, { c: [['fishEat', 0.5], ['squid', 0.3], ['starve', 0.2]], act: true, sz: '1.5 cm' }),
        st(['成魚（オス→メス）', 'Adult (male, then female)'], YR, 0.3, 4, { c: [['fishEat', 0.5], ['squid', 0.3], ['disease', 0.2]], act: true, loop: 2, rep: 1000, end: 'die', dc: 'old' })
      ], src: 'WHOI', est: 1 },
    { id: 'anchovy', k: 'ani', g: 'fish', w: 5e16, n: ['カタクチイワシ', 'Japanese anchovy'], hab: ['日本近海', 'the seas off Japan'], env: 'ocean', look: 'fish', col: '#a8c0d8', size: '12 cm',
      fact: ['生まれたばかりの仔魚は「しらす」として漁獲されることもある', 'Its newborn larvae may be caught as whitebait (shirasu)'],
      st: [
        st(['卵', 'Egg'], 2 * DAY, 0.4, 5, { c: [['fishEat', 0.5], ['copeEat', 0.2], ['eggFail', 0.3]], off: 'egg', look: 'egg', sz: '1.5 mm' }),
        st(['仔魚（しらす）', 'Larva (shirasu)'], 40 * DAY, 0.0003, 10, { c: [['fishEat', 0.35], ['jelly', 0.15], ['arrow', 0.1], ['starve', 0.35], ['shirasu', 0.05]], act: true, look: 'flarva', sz: '2 cm' }),
        st(['稚魚', 'Juvenile'], 120 * DAY, 0.1, 8, { c: [['bigfish', 0.5], ['seabird', 0.3], ['net', 0.2]], act: true, sz: '6 cm' }),
        st(['成魚：何度も産卵', 'Adult, spawning often'], YR, 0.35, 4, { c: [['bigfish', 0.35], ['seabird', 0.2], ['net', 0.35], ['disease', 0.1]], act: true, loop: 4, rep: 100000, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'cod', k: 'ani', g: 'fish', w: 3e14, n: ['タイセイヨウダラ', 'Atlantic cod'], hab: ['北大西洋', 'the North Atlantic'], env: 'ocean', look: 'fish', col: '#b8a070', size: '1 m',
      fact: ['大きなメスは1年に数百万個の卵を産む', 'A big female can spawn millions of eggs a year'],
      st: [
        st(['卵', 'Egg'], 15 * DAY, 0.25, 5, { c: [['fishEat', 0.4], ['copeEat', 0.2], ['eggFail', 0.4]], off: 'egg', look: 'egg', sz: '1.5 mm' }),
        st(['仔魚', 'Larva'], 60 * DAY, 0.0001, 10, { c: [['fishEat', 0.4], ['jelly', 0.2], ['starve', 0.4]], act: true, look: 'flarva', sz: '5 mm' }),
        st(['稚魚（海底へ）', 'Juvenile on the seabed'], 200 * DAY, 0.1, 8, { c: [['cannibal', 0.4], ['bigfish', 0.3], ['crab', 0.1], ['starve', 0.2]], act: true, env: 'seafloor', sz: '7 cm' }),
        st(['若魚', 'Young cod'], 3 * YR, 0.25, 8, { c: [['trawl', 0.4], ['cannibal', 0.2], ['seal', 0.2], ['disease', 0.2]], act: true, sz: '30 cm' }),
        st(['成魚：毎年数百万個の卵', 'Adult, millions of eggs a year'], YR, 0.5, 3, { c: [['trawl', 0.6], ['seal', 0.2], ['disease', 0.2]], act: true, loop: 15, rep: 2000000, end: 'die', dc: 'old' })
      ], src: 'est', est: 1 },
    { id: 'farmfish', k: 'ani', g: 'fish', w: 1.5e11, n: ['養殖魚（コイ・ティラピアなど）', 'Farmed fish (carp, tilapia…)'], hab: ['アジアの養殖池', 'a fish pond in Asia'], env: 'tank', look: 'fish', col: '#9aa88a', size: '30 cm',
      fact: ['養殖魚は1年に約1300億匹が食用にされていると推定される（fishcount, 2022）', 'An estimated 130 billion farmed fish are killed for food each year (fishcount, 2022)'],
      st: [
        st(['卵（ふ化場）', 'Egg in a hatchery'], 3 * DAY, 0.7, 5, { c: [['hatchFail', 1]], off: 'egg', look: 'egg', sz: '2 mm' }),
        st(['稚魚', 'Fry'], 60 * DAY, 0.6, 6, { c: [['pondDie', 1]], off: 'farm', look: 'flarva', sz: '2 cm' }),
        st(['養殖池で育つ', 'Growing in a pond'], 240 * DAY, 0.85, 8, { c: [['pondDie', 1]], off: 'farm', end: 'die', dc: 'harvestFish' })
      ], src: 'FC', est: 1 },
    /* ---------- molluscs: Japanese flying squid (an annual: stock and catch from NPFC 2026 / Japan Fisheries Agency 2025;
         ~2e5 eggs per egg mass: Sakurai et al. 1996; the stage survivals multiply to ~2 / 2e5 so that each female leaves one daughter and one son) ---------- */
    { id: 'squid', k: 'ani', g: 'moll', w: 1e14, n: ['スルメイカ', 'Japanese flying squid'], hab: ['日本の沖の海（回遊する）', 'the open seas around Japan (migrating)'], env: 'ocean', look: 'squid', col: '#d9a58f', size: '25 cm',
      fact: ['ふ化から約1年で産卵して一生を終える。1つの卵塊に約20万粒の卵が入っている（Sakurai et al. 1996）', 'Lives about a year and dies after spawning. One egg mass holds about 200,000 eggs (Sakurai et al. 1996)'],
      st: [
        st(['卵（ゼリー状のかたまりの中）', 'Egg in a jelly mass'], 5 * DAY, 0.5, 5, { c: [['eggFail', 0.6], ['fishEat', 0.4]], off: 'egg', look: 'egg', sz: '0.7 mm' }),
        st(['ふ化した幼生（パララーバ）', 'Hatchling (paralarva)'], 45 * DAY, 0.0006, 9, { c: [['starve', 0.4], ['fishEat', 0.25], ['jelly', 0.2], ['arrow', 0.15]], act: true, look: 'squidp', sz: '1 mm' }),
        st(['稚イカ（回遊して育つ）', 'Young squid, migrating and growing'], 150 * DAY, 0.1, 10, { c: [['bigfish', 0.35], ['seabird', 0.15], ['shark', 0.1], ['net', 0.15], ['starve', 0.25]], act: true, end: 'fork', fork: [[0.5, 3], [0.5, 4]], sz: '10 cm' }),
        st(['メスの成体：卵を産む', 'Adult female, spawning'], 165 * DAY, 0.33, 10, { c: [['bigfish', 0.25], ['shark', 0.1], ['net', 0.3], ['starve', 0.2], ['disease', 0.15]], act: true, rep: 200000, end: 'die', dc: 'spawnEnd' }),
        st(['オスの成体', 'Adult male'], 165 * DAY, 0.33, 10, { c: [['bigfish', 0.25], ['shark', 0.1], ['net', 0.3], ['starve', 0.2], ['disease', 0.15]], act: true, ad: 1, end: 'die', dc: 'spawnEnd' })
      ], src: 'NPFC', est: 1 }
  );
})(window.RO_SP);
