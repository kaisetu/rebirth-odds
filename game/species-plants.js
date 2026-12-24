/* 生き物の表（植物）
   ここにある行（id＝名前）：grass＝野の草の種、tree＝どんぐり（コナラなど）、rice＝イネ（お米のつぶ）、wheat＝コムギ（麦のつぶ）、peanut＝ラッカセイ（豆）、lentil＝レンズマメ（豆）
   ラッカセイは 2026-12-16 に追加。1年の出生数は「世界の収穫量（殻つき）× 子実の割合 ÷ 1粒の重さ」：
   収穫量は USDA FAS（2024/25年度 約5,180万トン、殻つき）。子実の割合（kernel rate）は研究例で約65〜80%のため約70%、
   1粒の重さは100粒重の平均 約52.8 g（USDA ARS の遺伝資源の調査）やランナー型 1ポンドあたり約650〜850粒（フロリダ大学普及資料）から約0.55 g とし、
   1年の出生数は約6.6×10¹³粒。まく量は約130〜150ポンド/エーカー（フロリダ大学普及資料）で、米国の収量（約3,800ポンド/エーカー）に対して約4%。
   世界平均の収量はそれより低いため、種になる割合は約5.5%と置いた（推定）。芽生えの割合は、1フィートあたり6粒まいて約5.5株が立った試験（ジョージア大学普及）から約85%。
   1株が実らせる粒数 rep=24 は、最終の株数（1フィートあたり約4株）と収量からの概算（推定）。連鎖は 0.055×0.95×0.85×0.95×24 ≒ 1.01。
   死因 eatenPeanut は、causes.js・causes-2.js・causes-3.js のすべてを open PR（#11・#10・#8）が触っているため、競合回避で一時的にこのファイルに置いた。
   マージ後に causes-3.js へ移してよい。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
/* 死因（ラッカセイ用。置き場所の理由は上のコメント参照） */
Object.assign(window.RO_DATA.CAUSE, {
  eatenPeanut: [['収穫され、ピーナッツや油・家畜のえさになった', 'Harvested and used as peanuts, oil or animal feed'], null],
  eatenLentil: [['収穫され、スープやダルになった', 'Harvested and eaten, in soups and dal'], null]
});
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    /* ---------- plants ---------- */
    { id: 'grass', k: 'pla', g: 'wild', w: 2.5e17, n: ['野の草の種', 'Wild grass seed'], hab: ['草原', 'a meadow'], env: 'field', look: 'gseed', col: '#d8c37a', size: '2 mm',
      fact: ['土の中には、何年も眠り続ける種（シードバンク）がたくさんある', 'Soils hold banks of seeds that can sleep for years'],
      st: [
        st(['種が散らばる', 'Dispersal'], 7 * DAY, 0.5, 6, { c: [['seedEat', 0.7], ['rot', 0.3]], off: 'seed' }),
        st(['土の中で眠る', 'Waiting in the soil'], YR, 0.3, 7, { c: [['rot', 0.6], ['seedEat', 0.4]], off: 'seed' }),
        st(['芽を出す', 'Germinating'], 14 * DAY, 0.3, 6, { c: [['drought', 0.5], ['rot', 0.5]], off: 'seed', look: 'sprout', sz: '1 cm' }),
        st(['芽生え', 'Seedling'], 60 * DAY, 0.05, 7, { c: [['shade', 0.5], ['drought', 0.3], ['browse', 0.2]], off: 'still', look: 'sprout', sz: '5 cm' }),
        st(['株になる', 'Becoming a plant'], YR, 0.3, 7, { c: [['shade', 0.4], ['drought', 0.4], ['browse', 0.2]], off: 'still', look: 'grass', sz: '30 cm' }),
        st(['毎年、種を実らせる', 'Seeding every year'], YR, 0.7, 3, { c: [['drought', 0.5], ['browse', 0.3], ['disease', 0.2]], off: 'still', look: 'grass', loop: 8, rep: 2000, end: 'die', dc: 'oldPlant', sz: '50 cm' })
      ], src: 'est', est: 1 },
    { id: 'tree', k: 'pla', g: 'wild', w: 5e16, n: ['どんぐり（コナラなど）', 'Acorn (oak)'], hab: ['雑木林', 'a woodland'], env: 'forest', look: 'acorn', col: '#c08a4a', size: '2 cm',
      fact: ['カケスやネズミが運んで埋め、食べ忘れたものが芽を出すことがある', 'Jays and mice bury acorns; the forgotten ones may sprout'],
      st: [
        st(['落ちたどんぐり', 'A fallen acorn'], 30 * DAY, 0.3, 6, { c: [['seedMouse', 0.7], ['rot', 0.3]], off: 'seed' }),
        st(['冬を越す', 'Overwintering'], 150 * DAY, 0.4, 6, { c: [['seedMouse', 0.6], ['rot', 0.4]], off: 'seed' }),
        st(['芽を出す', 'Germinating'], 30 * DAY, 0.6, 5, { c: [['drought', 0.5], ['rot', 0.5]], off: 'seed', look: 'sprout', sz: '5 cm' }),
        st(['芽生え', 'Seedling'], YR, 0.15, 7, { c: [['shade', 0.5], ['browse', 0.5]], off: 'still', look: 'sprout', sz: '20 cm' }),
        st(['若木', 'Sapling'], 20 * YR, 0.003, 8, { c: [['shade', 0.7], ['browse', 0.2], ['disease', 0.1]], off: 'still', look: 'sapling', sz: '3 m' }),
        st(['大きな木', 'A grown tree'], 150 * YR, 0.15, 9, { c: [['storm', 0.4], ['disease', 0.4], ['drought', 0.2]], off: 'still', look: 'tree', rep: 200000, end: 'die', dc: 'oldPlant', sz: '20 m' })
      ], src: 'est', est: 1 },
    { id: 'rice', k: 'pla', g: 'crop', w: 3.1e16, n: ['イネ（お米のつぶ）', 'Rice grain'], hab: ['田んぼ', 'a rice paddy'], env: 'paddy', look: 'grain', col: '#f0e2b0', size: '7 mm',
      fact: ['収穫された米のうち、翌年の種もみとしてまかれるのはほんの一部', 'Only a small share of harvested rice is kept to be sown next year'],
      st: [
        st(['穂の中で実る', 'Ripening in the ear'], 30 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.9, 'die', 'eatenRice'], [0.08, 'die', 'lostGrain'], [0.02, 1]] }),
        st(['種もみとして冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['苗になり、田に植えられる', 'Seedling, planted out'], 40 * DAY, 0.92, 6, { c: [['disease', 0.5], ['weather', 0.5]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 100 * DAY, 0.9, 7, { c: [['disease', 0.4], ['weather', 0.3], ['parasite', 0.3]], off: 'still', look: 'riceplant', rep: 1500, end: 'die', dc: 'harvestPlant', sz: '1 m' })
      ], src: 'est', est: 1 },
    { id: 'wheat', k: 'pla', g: 'crop', w: 2e16, n: ['コムギ（麦のつぶ）', 'Wheat grain'], hab: ['小麦畑', 'a wheat field'], env: 'field', look: 'grain', col: '#e8c27a', size: '6 mm',
      fact: ['パンや麺になって、世界の食事のカロリーの約2割を支える', 'As bread and noodles it supplies about a fifth of the world’s calories'],
      st: [
        st(['穂の中で実る', 'Ripening in the ear'], 30 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.88, 'die', 'eatenWheat'], [0.09, 'die', 'lostGrain'], [0.03, 1]] }),
        st(['種として保存される', 'Stored as seed'], 120 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、冬を越す', 'Sprouting and overwintering'], 150 * DAY, 0.9, 6, { c: [['cold', 0.5], ['disease', 0.5]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 90 * DAY, 0.9, 7, { c: [['disease', 0.4], ['drought', 0.3], ['parasite', 0.3]], off: 'still', look: 'grass', rep: 50, end: 'die', dc: 'harvestPlant', sz: '90 cm' })
      ], src: 'est', est: 1 },
    { id: 'peanut', k: 'pla', g: 'crop', w: 6.6e13, n: ['ラッカセイ（豆）', 'Peanut seed'], hab: ['ラッカセイ畑', 'a peanut field'], env: 'field', look: 'grain', col: '#d9a066', size: '1.5 cm',
      fact: ['世界の年間生産量は殻つきで約5,200万トン（USDA FAS 2024/25）。花のあと子房柄が土に潜り、さやは地下で育つ', 'World output is about 52 million tonnes in shell a year (USDA FAS 2024/25); after flowering, pegs push into the soil and the pods grow underground'],
      st: [
        st(['地下のさやの中で実る', 'Ripening underground in the pod'], 60 * DAY, 0.95, 7, { c: [['rot', 0.6], ['beetle', 0.4]], off: 'seed', end: 'fork', fork: [[0.89, 'die', 'eatenPeanut'], [0.055, 'die', 'lostGrain'], [0.055, 1]] }),
        st(['種として保存される', 'Stored as seed'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 25 * DAY, 0.85, 6, { c: [['disease', 0.4], ['drought', 0.3], ['beetle', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育って花を咲かせ、地下に実る', 'Growing, flowering and fruiting underground'], 90 * DAY, 0.95, 7, { c: [['disease', 0.4], ['drought', 0.35], ['weather', 0.25]], off: 'still', look: 'grass', rep: 24, end: 'die', dc: 'harvestPlant', sz: '50 cm' })
      ], src: 'USDA est', est: 1 },
    /* レンズマメ 2026-12-25追加。w=約789万トン(FAOSTAT 2024)÷千粒重約35g、種割合約4.8%、連鎖≒1.01 */
    { id: 'lentil', k: 'pla', g: 'crop', w: 2.3e14, n: ['レンズマメ（豆）', 'Lentil seed'], hab: ['レンズマメ畑', 'a lentil field'], env: 'field', look: 'grain', col: '#c96f4a', size: '5 mm',
      fact: ['年間の生産量は約790万トン（FAOSTAT 2024）。スープやダル（豆カレー）の材料になる', 'World output is 7.9 million tonnes a year (FAOSTAT 2024), for soups and dal'],
      st: [
        st(['さやの中で実る', 'Ripening in pod'], 30 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.895, 'die', 'eatenLentil'], [0.057, 'die', 'lostGrain'], [0.048, 1]] }),
        st(['種として眠る', 'Kept as seed'], 235 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出す', 'Sprouting'], 20 * DAY, 0.8, 6, { c: [['drought', 0.4], ['disease', 0.3], ['cold', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育ってさやを結ぶ', 'Growing, setting pods'], 80 * DAY, 0.95, 7, { c: [['drought', 0.4], ['disease', 0.3], ['storm', 0.3]], off: 'still', look: 'sprout', rep: 29, end: 'die', dc: 'harvestPlant', sz: '40 cm' })
      ], src: 'est', est: 1 }
  );
})(window.RO_SP);
