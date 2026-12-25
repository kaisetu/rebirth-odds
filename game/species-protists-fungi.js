/* 生き物の表（原生生物と菌類）
   ここにある行（id＝名前）：pico＝ピコ真核藻類（オストレオコッカスなど）、hnf＝海の鞭毛虫（細菌を食べる）、cocco＝円石藻（エミリアニア・ハクスレイ）、diatom＝珪藻、dino＝渦鞭毛藻、cil＝繊毛虫、foram＝浮遊性有孔虫、deepflag＝深海の鞭毛虫、amoeba＝土のアメーバ、mold＝カビの胞子（子のう菌など）、mush＝キノコの胞子（担子菌）、yeast＝パンとビールの酵母（培養される出芽酵母）
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。
   酵母は 2026-12-17 に追加。野生の酵母は数えず、人が培養する分だけの行。
   1年の出生数 w=1×10²² は、世界の酵母バイオマス生産量 約40万トン/年（うちパン酵母 約20万トン。
   Gómez-Pastor et al. 2011）を、2倍体細胞の乾燥重量 約31 pg（出芽酵母の細胞壁バイオナンバー総説）で
   割ると約1.3×10²²個、生重量（約90 pg）なら約4×10²¹個。ビール・ワインの発酵中の増殖も同じ桁なので
   丸めて 1×10²² とした試算。細胞は直径 5〜10 µm、出芽で増え、栄養のよい培地では約90分で倍になる
   （Sherman 2002、BioNumbers 108255）。絵は胞子、水槽の環境を流用。死因は既存のものだけを使った。
   出典の略号は既存の est（文献値からの試算）。出典はこのコメントと fact に明記した。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    /* ---------- protists ---------- */
    { id: 'pico', k: 'pro', g: 'ocean', w: 1.2e28, n: ['ピコ真核藻類（オストレオコッカスなど）', 'Pico-algae (Ostreococcus etc.)'], hab: ['海の表層', 'the sunlit ocean'], env: 'sea', look: 'pico', col: '#7fe08a', size: '1 µm',
      fact: ['オストレオコッカスは直径約1µm。知られている中で最小級の真核生物', 'Ostreococcus is about 1 µm across — among the smallest known eukaryotes'],
      st: cell(1.5 * DAY, [['graze', 0.45], ['virus', 0.3], ['unk', 0.25]]), src: 'est', est: 1 },
    { id: 'hnf', k: 'pro', g: 'ocean', w: 6.6e27, n: ['海の鞭毛虫（細菌を食べる）', 'Ocean flagellates (bacteria eaters)'], hab: ['海の表層', 'the sunlit ocean'], env: 'sea', look: 'flag', col: '#a8e6ff', size: '3 µm',
      fact: ['海の細菌の主な捕食者。北大西洋の表層では海水1mLにおよそ500匹（Zubkov & Tarran 2008）', 'The main predators of ocean bacteria; about 500 per millilitre of North Atlantic surface water (Zubkov & Tarran 2008)'],
      st: cell(1.4 * DAY, [['cilEat', 0.5], ['virus', 0.2], ['unk', 0.3]]), src: 'Z08', est: 1 },
    { id: 'cocco', k: 'pro', g: 'ocean', w: 9e26, n: ['円石藻（エミリアニア・ハクスレイ）', 'Coccolithophore (Emiliania huxleyi)'], hab: ['温帯の海の表層', 'temperate surface seas'], env: 'sea', look: 'cocco', col: '#f2f2e8', size: '5 µm',
      fact: ['炭酸カルシウムの小さな板をまとう。大発生すると海が白っぽくなり、宇宙からも見える', 'Wears tiny chalk plates; its blooms turn the sea milky and are visible from space'],
      st: cell(1.4 * DAY, [['graze', 0.4], ['virus', 0.35], ['unk', 0.25]]), src: 'est', est: 1 },
    { id: 'diatom', k: 'pro', g: 'ocean', w: 6.6e26, n: ['珪藻', 'Diatom'], hab: ['栄養の多い海', 'nutrient-rich seas'], env: 'sea', look: 'diatom', col: '#e8d9a0', size: '30 µm',
      fact: ['ガラス質の殻をもつ。分裂のたびに片方の子は少しずつ小さくなる', 'Lives in a glass shell; with each division one daughter gets slightly smaller'],
      st: cell(DAY, [['copeEat', 0.45], ['virus', 0.15], ['sink', 0.25], ['unk', 0.15]]), src: 'est', est: 1 },
    { id: 'dino', k: 'pro', g: 'ocean', w: 2e26, n: ['渦鞭毛藻', 'Dinoflagellate'], hab: ['沿岸の海', 'coastal seas'], env: 'sea', look: 'dino', col: '#e3b17f', size: '40 µm',
      fact: ['2本の鞭毛で回りながら泳ぐ。赤潮を起こすものや、夜の海を光らせるものもいる', 'Spins as it swims on two flagella; some cause red tides, some make the sea glow at night'],
      st: cell(2 * DAY, [['copeEat', 0.4], ['virus', 0.2], ['unk', 0.4]]), src: 'est', est: 1 },
    { id: 'cil', k: 'pro', g: 'ocean', w: 6.6e25, n: ['繊毛虫', 'Ciliate'], hab: ['海の表層', 'the sunlit ocean'], env: 'sea', look: 'cil', col: '#bfe8d0', size: '50 µm',
      fact: ['体じゅうの細かい毛（繊毛）で泳ぎ、鞭毛虫などを食べる', 'Swims with thousands of tiny hairs (cilia) and eats flagellates'],
      st: cell(1.5 * DAY, [['copeEat', 0.5], ['unk', 0.5]]), src: 'est', est: 1 },
    { id: 'foram', k: 'pro', g: 'ocean', w: 2e20, n: ['浮遊性有孔虫', 'Planktic foraminifer'], hab: ['世界の海の表層', 'surface seas worldwide'], env: 'sea', look: 'cocco', col: '#f5e6c8', size: '300 µm',
      fact: ['炭酸カルシウムの殻をもつ単細胞。世界の生産量は年8.2〜32.7 Tg C（Schiebel & Movellan 2012）。殻は海底に積もる', 'A single cell in a chalk shell; global production 8.2–32.7 Tg C a year (Schiebel & Movellan 2012). Shells pile up on the seabed'],
      st: [
        st(['接合子から育つ', 'Growing from a zygote'], 14 * DAY, 0.1, 7, { c: [['copeEat', 0.6], ['unk', 0.4]], sz: '100 µm' }),
        st(['配偶子を放つ', 'Releasing gametes'], 14 * DAY, 0.29, 7, { c: [['copeEat', 0.5], ['sink', 0.2], ['unk', 0.3]], rep: 35, end: 'die', dc: 'spawnEnd' })
      ], src: 'est', est: 1 },
    { id: 'deepflag', k: 'pro', g: 'deep', w: 8e26, n: ['深海の鞭毛虫', 'Deep-sea flagellates'], hab: ['水深200〜4000mの海', 'the sea from 200 to 4,000 m'], env: 'deep', look: 'flag', col: '#9cc8f0', size: '3 µm',
      fact: ['深海では海水1mLあたり平均30匹ほど（Pernice et al. 2015）', 'About 30 per millilitre of deep seawater on average (Pernice et al. 2015)'],
      st: cell(14 * DAY, [['virus', 0.4], ['unk', 0.6]]), src: 'P15', est: 1 },
    { id: 'amoeba', k: 'pro', g: 'soil', w: 4e25, n: ['土のアメーバ', 'Soil amoeba'], hab: ['土の水の膜の中', 'water films in soil'], env: 'soil', look: 'amoeba', col: '#d8e8c0', size: '20 µm',
      fact: ['乾くと殻（シスト）にこもり、何年も耐えられる', 'When soil dries it hides in a cyst and can wait for years'],
      st: cell(10 * DAY, [['nemaEat', 0.3], ['dry', 0.4], ['unk', 0.3]]), src: 'est', est: 1 },
    /* ---------- fungi (Elbert et al. 2007: ~50 Tg of spores per year; ~65 pg each) ---------- */
    { id: 'mold', k: 'fun', g: 'spore', w: 5.1e23, n: ['カビの胞子（子のう菌など）', 'Mold spore (ascomycetes etc.)'], hab: ['風の中', 'the wind'], env: 'air', look: 'spore', col: '#9fb06a', size: '3 µm', kids: 1,
      fact: ['空気1m³の中には、ふつう数千個以上の菌類の胞子がただよっている', 'A cubic metre of air usually carries thousands of fungal spores or more'],
      st: [
        st(['空を舞う胞子', 'Airborne spore'], DAY, 0.05, 6, { c: [['badland', 0.6], ['uv', 0.4]], off: 'spore' }),
        st(['発芽', 'Germinating'], DAY, 0.01, 6, { c: [['compete', 0.5], ['starveC', 0.3], ['grazed', 0.2]], off: 'spore', env: 'soil', look: 'germ' }),
        st(['コロニーを広げる', 'Growing a colony'], 10 * DAY, 0.0002, 8, { c: [['compete', 0.6], ['grazed', 0.2], ['dry', 0.2]], off: 'still', env: 'soil', look: 'hypha', sz: '2 cm' }),
        st(['胞子を作る', 'Making spores'], 20 * DAY, 0.5, 8, { c: [['compete', 0.5], ['dry', 0.5]], off: 'still', env: 'soil', look: 'hypha', rep: 1e7, end: 'die', dc: 'colonyEnd', sz: '5 cm' })
      ], src: 'E07', est: 1 },
    { id: 'mush', k: 'fun', g: 'spore', w: 2.6e23, n: ['キノコの胞子（担子菌）', 'Mushroom spore (basidiomycete)'], hab: ['森の空気', 'forest air'], env: 'air', look: 'spore', col: '#c79a6a', size: '8 µm',
      fact: ['1本のキノコは数十億個もの胞子を飛ばすことがある', 'A single mushroom can release billions of spores'],
      st: [
        st(['空を舞う胞子', 'Airborne spore'], 8 * HR, 0.02, 6, { c: [['badland', 0.6], ['uv', 0.4]], off: 'spore' }),
        st(['発芽', 'Germinating'], 5 * DAY, 0.005, 6, { c: [['compete', 0.5], ['starveC', 0.3], ['grazed', 0.2]], off: 'spore', env: 'forest', look: 'germ' }),
        st(['菌糸をのばす', 'Spreading hyphae'], YR, 0.0001, 8, { c: [['compete', 0.4], ['noMate', 0.4], ['grazed', 0.2]], off: 'still', env: 'forest', look: 'hypha', sz: '10 cm' }),
        st(['きのこを出す', 'Fruiting'], 3 * YR, 0.05, 8, { c: [['compete', 0.5], ['drought', 0.5]], off: 'still', env: 'forest', look: 'mush', rep: 2e9, sz: ['きのこ 10 cm', 'mushroom 10 cm'] }),
        st(['大きな菌糸体', 'A large mycelium'], YR, 0.85, 3, { c: [['compete', 0.6], ['drought', 0.4]], off: 'still', env: 'forest', look: 'mush', loop: 30, rep: 1e9, end: 'die', dc: 'old', sz: ['菌糸体 5 m', 'mycelium 5 m'] })
      ], src: 'E07', est: 1 },
    { id: 'yeast', k: 'fun', g: 'spore', w: 1e22, n: ['パンとビールの酵母（培養される出芽酵母）', 'Baker’s and brewer’s yeast (cultivated)'], hab: ['発酵タンクとパン生地', 'fermentation tanks and bread dough'], env: 'tank', look: 'spore', col: '#e8d8a8', size: '6 µm',
      fact: ['世界で培養される酵母は年間約40万トン（Gómez-Pastor et al. 2011）。栄養がよければ約90分で倍に増える', 'About 0.4 million tonnes of yeast are cultivated worldwide each year (Gómez-Pastor et al. 2011). Well fed, it doubles in about 90 minutes'],
      st: cell(1.5 * HR, [['compete', 0.3], ['starveC', 0.4], ['virus', 0.1], ['unk', 0.2]]), src: 'est', est: 1 }
  );
})(window.RO_SP);
