/* 生き物の表（細菌・古細菌：土の中・地下深く・動物の体の中）
   ここにある行（id＝名前）：strep＝放線菌（ストレプトマイセス）、acido＝アシドバクテリア、soilpro＝土のプロテオバクテリア（根粒菌など）、bacil＝枯草菌の仲間（バチルス）、soilarc＝土の古細菌（ニトロソスファエラ）、soiloth＝ニトロスピラ門などの土の細菌（ここに挙げていない門の枠。2026-12-10 に大半を species-bacteria-soil-2.js の5行に分けた。id は保存データに使われているので変えない）、subarc＝海底下の古細菌（バシアーキオータ）、subbac＝海底下の細菌（クロロフレクサス門）、desulfo＝デスルフォルディス、rumen＝ウシなどの胃（ルーメン）の細菌、termgut＝シロアリの腸内細菌、livegut＝ブタなど家畜の腸内細菌、hgut＝ヒトの腸内細菌（バクテロイデス）、ecoli＝大腸菌、methano＝ウシの胃のメタン菌
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    /* ---------- soil (Whitman: 1.0e29 per year, turnover ~2.5 yr) ---------- */
    { id: 'strep', k: 'bac', g: 'soil', w: 2e28, n: ['放線菌（ストレプトマイセス）', 'Streptomyces'], hab: ['森や畑の土', 'forest and field soil'], env: 'soil', look: 'strep', col: '#e6c98f', size: '1 µm',
      fact: ['多くの抗生物質を生み出してきた細菌の仲間。雨上がりの土のにおい（ゲオスミン）も作る', 'The source of many antibiotics; also makes geosmin, the smell of rain on soil'],
      st: cell(900 * DAY, C_SOIL), src: 'W98', est: 1 },
    { id: 'acido', k: 'bac', g: 'soil', w: 2e28, n: ['アシドバクテリア', 'Acidobacteria'], hab: ['世界中の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#d9b27c', size: '1 µm',
      fact: ['世界中の土に多いのに、培養が難しく、暮らしぶりはまだよくわかっていない', 'Everywhere in soil, yet hard to culture and still poorly understood'],
      st: cell(900 * DAY, C_SOIL), src: 'W98', est: 1 },
    { id: 'soilpro', k: 'bac', g: 'soil', w: 3e28, n: ['土のプロテオバクテリア（根粒菌など）', 'Soil proteobacteria (rhizobia etc.)'], hab: ['植物の根のまわり', 'around plant roots'], env: 'soil', look: 'rod', col: '#f0d9a8', size: '2 µm',
      fact: ['マメ科植物の根にこぶを作り、空気中の窒素を植物に渡す根粒菌もこの仲間', 'Includes rhizobia, which live in root nodules and give plants nitrogen from the air'],
      st: cell(900 * DAY, C_SOIL), src: 'W98', est: 1 },
    { id: 'bacil', k: 'bac', g: 'soil', w: 5e27, n: ['枯草菌の仲間（バチルス）', 'Bacillus'], hab: ['畑や草地の土', 'field and meadow soil'], env: 'soil', look: 'rod', col: '#f5e1b0', size: '3 µm',
      fact: ['飢えると頑丈な「芽胞」になり、何年も眠ったまま耐える。納豆菌もこの仲間', 'When starved it forms a tough spore that can wait for years; natto bacteria are relatives'],
      st: cell(900 * DAY, C_SOIL), src: 'W98', est: 1 },
    { id: 'soilarc', k: 'arc', g: 'soil', w: 3e27, n: ['土の古細菌（ニトロソスファエラ）', 'Soil archaea (Nitrososphaera)'], hab: ['畑や森の土', 'field and forest soil'], env: 'soil', look: 'arc', col: '#d5b4ff', size: '1 µm',
      fact: ['土の中でアンモニアを酸化する古細菌。窒素の循環をになう', 'Ammonia-oxidizing archaea that drive the nitrogen cycle in soil'],
      st: cell(900 * DAY, C_SOIL), src: 'W98', est: 1 },
    { id: 'soiloth', k: 'bac', g: 'soil', w: 3e27, n: ['ニトロスピラ門などの土の細菌', 'Nitrospirae and other soil bacteria'], hab: ['土の中', 'soil'], env: 'soil', look: 'rod', col: '#cfae84', size: '1 µm',
      fact: ['ここまでに挙げていない土の細菌をまとめた枠。ニトロスピラ門・クラミジア門・TM7など、ひとつひとつは小さい門が入る。1gの土には数億〜数十億個の細菌がいて、その多くは眠った状態', 'A catch-all for soil bacteria not listed here: many small phyla such as Nitrospirae, Chlamydiae and TM7. A gram of soil holds hundreds of millions to billions of bacteria, most of them dormant'],
      st: cell(900 * DAY, C_SOIL), src: 'W98 J06', est: 1 },
    /* ---------- deep subsurface (Whitman: ~3e27 per year, turnover 1-2 thousand years) ---------- */
    { id: 'subarc', k: 'arc', g: 'sub', w: 1.5e27, n: ['海底下の古細菌（バシアーキオータ）', 'Subseafloor archaea (Bathyarchaeota)'], hab: ['海底の下、深い泥の中', 'deep mud below the seafloor'], env: 'sub', look: 'arc', col: '#a894e0', size: '1 µm',
      fact: ['エネルギーの乏しい海底下の泥にすむ。分裂は数百〜数千年に1回ほどと推定されている', 'Lives in energy-starved mud below the seafloor; divides perhaps once in hundreds to thousands of years'],
      st: cell(1500 * YR, C_SUB), src: 'W98', est: 1 },
    { id: 'subbac', k: 'bac', g: 'sub', w: 1.0e27, n: ['海底下の細菌（クロロフレクサス門）', 'Subseafloor Chloroflexi'], hab: ['海底下数百mの堆積物', 'sediment hundreds of metres below the seafloor'], env: 'sub', look: 'rod', col: '#b0a48a', size: '1 µm',
      fact: ['海底の下の堆積物は、地球最大級の微生物のすみか', 'Sediments below the seafloor are among the largest microbial habitats on Earth'],
      st: cell(1500 * YR, C_SUB), src: 'W98', est: 1 },
    { id: 'desulfo', k: 'bac', g: 'sub', w: 5e26, n: ['デスルフォルディス', 'Desulforudis audaxviator'], hab: ['地下2.8kmの岩の割れ目の水', 'water in rock 2.8 km underground'], env: 'sub', look: 'rod', col: '#d4c08a', size: '4 µm',
      fact: ['南アフリカの金鉱、地下2.8kmの水から見つかった。1種だけで生態系をつくる珍しい細菌', 'Found 2.8 km down in a South African gold mine — a single species forming its own ecosystem'],
      st: cell(1500 * YR, C_SUB), src: 'W98', est: 1 },
    /* ---------- inside animals ---------- */
    { id: 'rumen', k: 'bac', g: 'host', w: 1.4e27, n: ['ウシなどの胃（ルーメン）の細菌', 'Rumen bacteria'], hab: ['ウシやヒツジの第一胃', 'the first stomach of cattle and sheep'], env: 'rumen', look: 'rod', col: '#c8d98a', size: '2 µm',
      fact: ['ウシなどは、胃で増えた微生物を消化してたんぱく質にしている', 'Cattle digest the microbes that grow in their rumen as protein'],
      st: cell(DAY, C_RUM), src: 'W98' },
    { id: 'termgut', k: 'bac', g: 'host', w: 2.4e26, n: ['シロアリの腸内細菌', 'Termite gut bacteria'], hab: ['シロアリの腸の中', 'a termite’s hindgut'], env: 'gut', look: 'rod', col: '#f0c8a0', size: '2 µm',
      fact: ['シロアリは腸内の微生物の助けを借りて木を消化している', 'Termites digest wood with the help of their gut microbes'],
      st: cell(DAY, C_GUT), src: 'W98', est: 1 },
    { id: 'livegut', k: 'bac', g: 'host', w: 1.7e26, n: ['ブタなど家畜の腸内細菌', 'Livestock gut bacteria'], hab: ['ブタの大腸', 'a pig’s colon'], env: 'gut', look: 'rod', col: '#f2b0a8', size: '2 µm',
      fact: ['家畜の腸の中でも、毎日膨大な数の細菌が生まれては出ていく', 'Huge numbers of bacteria are born and flushed out of livestock guts every day'],
      st: cell(DAY, C_GUT), src: 'W98' },
    { id: 'hgut', k: 'bac', g: 'host', w: 3.4e25, n: ['ヒトの腸内細菌（バクテロイデス）', 'Human gut bacteria (Bacteroides)'], hab: ['人間の大腸', 'a human colon'], env: 'gut', look: 'rod', col: '#ffb0b8', size: '2 µm',
      fact: ['ヒトの体には約38兆個の細菌がいて、ほとんどが大腸にいる。1回の排便で大腸の細菌の4分の1〜3分の1が出ていく（Sender et al. 2016）', 'A human carries about 38 trillion bacteria, mostly in the colon; each bowel movement removes a quarter to a third of them (Sender et al. 2016)'],
      st: cell(2 * DAY, C_GUT), src: 'S16', est: 1 },
    { id: 'ecoli', k: 'bac', g: 'host', w: 5e22, n: ['大腸菌', 'E. coli'], hab: ['人や動物の腸', 'a human or animal gut'], env: 'gut', look: 'rod', col: '#ffd6a0', size: '2 µm',
      fact: ['最もよく研究されてきた細菌。でも腸内細菌全体のなかではごく少数派', 'The most studied bacterium of all — yet a tiny minority among gut bacteria'],
      st: cell(DAY, C_GUT), src: 'S16', est: 1 },
    { id: 'methano', k: 'arc', g: 'host', w: 3e25, n: ['ウシの胃のメタン菌', 'Rumen methanogens'], hab: ['ウシの第一胃', 'a cow’s rumen'], env: 'rumen', look: 'arc', col: '#d8c0ff', size: '1 µm',
      fact: ['水素と二酸化炭素からメタンを作る古細菌。ウシのげっぷに含まれるメタンのもと', 'Archaea that make methane from hydrogen and CO₂ — the source of methane in cow burps'],
      st: cell(DAY, C_RUM), src: 'W98', est: 1 }
  );
})(window.RO_SP);
