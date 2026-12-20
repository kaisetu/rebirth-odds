/* 生き物の表（植物その3：作物のオオムギ・ソルガム・ナタネ・ヒマワリ・ライムギ）。2026-12-10 に追加（ライムギは 2026-12-15）。
   ここにある行（id＝名前）：barley＝オオムギ（麦のつぶ）、sorghum＝ソルガム（モロコシのつぶ）、rapeseed＝ナタネ（菜種のつぶ）、sunflower＝ヒマワリ（タネ）、rye＝ライムギ（麦のつぶ）
   1年の出生数は「世界の収穫量 ÷ 1粒の重さ」（species-plants-2.js のトウモロコシ・ダイズと同じ考え方）。出典は index.html の SRCN と「データについて」にある：
   収穫量は USDA FAS（World Agricultural Production, 2024年1月。2022/23年度と2023/24年度の平均）。オオムギ 約1.52億・1.43億トン、ソルガム 約5,500万・6,000万トン、
   ナタネ（キャノーラを含む）約8,880万・8,710万トン、ヒマワリの種 約5,240万・5,550万トン。
   1粒の重さ：オオムギ 1ポンド（454 g）あたり 8,500〜13,000粒（モンタナ州立大学）から約43 mg、ソルガム 15,000〜20,000粒（オレゴン州立大学）から約26 mg、
   ヒマワリ 6,000〜9,000粒（大きさの区分3・4。マニトバ州農業省・アイオワ州立大学）から約62 mg、ナタネ 1,000粒で 3〜6 g（NSW 州第一次産業省）・3.5〜6.5 g（カナダ・カノーラ協議会）から約4.5 mg。
   種になる割合（fork の最後）は、まく量と世界平均の収量（2023/24年度の見込み）から試算：オオムギ 約80万粒/エーカー（アイダホ大学）、ソルガム 4〜6ポンド/エーカー（オレゴン州立大学）、
   ナタネ 約4.8ポンド/エーカー（カナダ・カノーラ協議会）、ヒマワリ 3〜4ポンド/エーカー（アイオワ州立大学）。rep は「収量 ÷ 最終の株数」から。出芽の割合はナタネが約50%（カナダ・カノーラ協議会）、ほかは推定。
   ライムギ：収穫量は USDA FAS で 2023/24年度 約1,172万トン・2024/25年度 約1,063万トン（10年平均 約1,202万トン）、世界平均の収量は約3.0 t/ha。
   1粒の重さは、秋まきライムギの千粒重 30〜35 g（アルバータ州農務省 Agdex 100/22-1）から約32 mg とし、1年の出生数は約3.5×10¹⁴粒。
   種になる割合は、目標の株数 250株/m²（同資料）＝1エーカーあたり約101万株と、収量（1エーカーあたり約3,790万粒）から約2.7%。
   芽を出す割合は推定で約8割。1株が実らせる粒数は「収量 ÷ 最終の株数」から約51。連鎖は 0.027×0.95×0.8×0.95×51 ≒ 0.99。粒・苗の大きさと日数は推定。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, DAY = B.DAY;
  B.list.push(
    { id: 'barley', k: 'pla', g: 'crop', w: 3.4e15, n: ['オオムギ（麦のつぶ）', 'Barley grain'], hab: ['オオムギ畑', 'a barley field'], env: 'field', look: 'grain', col: '#d9bb6b', size: '9 mm',
      fact: ['世界の年間生産量は約1.4〜1.5億トン（USDA FAS 2024）。ビールやウイスキーの麦芽、家畜のえさ、食べ物になる', 'World output is about 145 million tonnes a year (USDA FAS 2024); it becomes malt for beer and whisky, animal feed and food'],
      st: [
        st(['穂の中で実る', 'Ripening in the ear'], 40 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.89, 'die', 'eatenBarley'], [0.083, 'die', 'lostGrain'], [0.027, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 30 * DAY, 0.82, 6, { c: [['disease', 0.4], ['cold', 0.3], ['drought', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 70 * DAY, 0.95, 7, { c: [['disease', 0.4], ['drought', 0.35], ['storm', 0.25]], off: 'still', look: 'grass', rep: 47, end: 'die', dc: 'harvestPlant', sz: '75 cm' })
      ], src: 'USDA MSU UID FAOE est', est: 1 },
    { id: 'sorghum', k: 'pla', g: 'crop', w: 2.2e15, n: ['ソルガム（モロコシのつぶ）', 'Sorghum grain'], hab: ['ソルガム畑', 'a sorghum field'], env: 'field', look: 'grain', col: '#b8693f', size: '4 mm',
      fact: ['世界の年間生産量は約5,500万〜6,000万トン（USDA FAS 2024）。乾燥した土地でも育ち、主食や家畜のえさ、お酒の原料になる', 'World output is about 55–60 million tonnes a year (USDA FAS 2024); it grows on dry land and becomes food, animal feed and a brewing grain'],
      st: [
        st(['穂の中で実る', 'Ripening in the head'], 35 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.9, 'die', 'eatenSorghum'], [0.096, 'die', 'lostGrain'], [0.004, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 25 * DAY, 0.7, 6, { c: [['cold', 0.4], ['disease', 0.3], ['drought', 0.3]], off: 'still', look: 'sprout', sz: '25 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 85 * DAY, 0.95, 7, { c: [['drought', 0.4], ['parasite', 0.3], ['disease', 0.3]], off: 'still', look: 'grass', rep: 380, end: 'die', dc: 'harvestPlant', sz: '1 m' })
      ], src: 'USDA ORST est', est: 1 },
    { id: 'rapeseed', k: 'pla', g: 'crop', w: 2e16, n: ['ナタネ（菜種のつぶ）', 'Rapeseed (canola) seed'], hab: ['ナタネ畑（菜の花畑）', 'a rapeseed (canola) field'], env: 'field', look: 'grain', col: '#4d3b2c', size: '2 mm',
      fact: ['世界の年間生産量は約8,800万トン（キャノーラを含む。USDA FAS 2024）。搾って菜種油に、かすは家畜のえさになる', 'World output is about 88 million tonnes a year, canola included (USDA FAS 2024); it is pressed for oil and the leftover meal feeds livestock'],
      st: [
        st(['さやの中で実る', 'Ripening in the pod'], 45 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.9, 'die', 'pressedRapeseed'], [0.0974, 'die', 'lostGrain'], [0.0026, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 40 * DAY, 0.5, 6, { c: [['beetle', 0.4], ['cold', 0.3], ['disease', 0.3]], off: 'still', look: 'sprout', sz: '10 cm' }),
        st(['育って花を咲かせ、実を結ぶ', 'Growing, flowering and setting seed'], 120 * DAY, 0.9, 7, { c: [['disease', 0.4], ['drought', 0.3], ['parasite', 0.3]], off: 'still', look: 'sprout', rep: 850, end: 'die', dc: 'harvestPlant', sz: '1.2 m' })
      ], src: 'USDA NSW CCC est', est: 1 },
    { id: 'sunflower', k: 'pla', g: 'crop', w: 8.7e14, n: ['ヒマワリ（タネ）', 'Sunflower seed'], hab: ['ヒマワリ畑', 'a sunflower field'], env: 'field', look: 'grain', col: '#5b5348', size: '1 cm',
      fact: ['世界の年間生産量は約5,400万トン（USDA FAS 2024）。搾ってひまわり油になる', 'World output is about 54 million tonnes a year (USDA FAS 2024); it is pressed for sunflower oil'],
      st: [
        st(['花の中で実る', 'Ripening in the flower head'], 45 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.9, 'die', 'pressedSunflower'], [0.098, 'die', 'lostGrain'], [0.002, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 30 * DAY, 0.85, 6, { c: [['disease', 0.4], ['browse', 0.3], ['weather', 0.3]], off: 'still', look: 'sprout', sz: '20 cm' }),
        st(['育って花を咲かせ、実を結ぶ', 'Growing, flowering and setting seed'], 90 * DAY, 0.95, 7, { c: [['drought', 0.4], ['disease', 0.3], ['storm', 0.3]], off: 'still', look: 'sprout', rep: 610, end: 'die', dc: 'harvestPlant', sz: '1.8 m' })
      ], src: 'USDA MB ISU est', est: 1 },
    { id: 'rye', k: 'pla', g: 'crop', w: 3.5e14, n: ['ライムギ（麦のつぶ）', 'Rye grain'], hab: ['ライムギ畑', 'a rye field'], env: 'field', look: 'grain', col: '#a89a72', size: '7 mm',
      fact: ['世界の年間生産量は約1,100万トン（USDA FAS）。黒パンやウイスキーの原料、家畜のえさになる', 'World output is about 11 million tonnes a year (USDA FAS); it becomes dark bread, whisky and animal feed'],
      st: [
        st(['穂の中で実る', 'Ripening in the ear'], 40 * DAY, 0.95, 7, { c: [['birdGrain', 1]], off: 'seed', end: 'fork', fork: [[0.9, 'die', 'eatenRye'], [0.073, 'die', 'lostGrain'], [0.027, 1]] }),
        st(['種として冬を越す', 'Kept as seed over winter'], 150 * DAY, 0.95, 5, { c: [['lostGrain', 1]], off: 'seed', env: 'barn' }),
        st(['芽を出し、苗になる', 'Sprouting into a seedling'], 30 * DAY, 0.8, 6, { c: [['disease', 0.4], ['cold', 0.3], ['drought', 0.3]], off: 'still', look: 'sprout', sz: '15 cm' }),
        st(['育って実を結ぶ', 'Growing and setting grain'], 90 * DAY, 0.95, 7, { c: [['disease', 0.4], ['drought', 0.35], ['storm', 0.25]], off: 'still', look: 'grass', rep: 51, end: 'die', dc: 'harvestPlant', sz: '1.5 m' })
      ], src: 'USDA est', est: 1 }
  );
})(window.RO_SP);

