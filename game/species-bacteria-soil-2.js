/* 生き物の表（細菌：土の中。もとの「その他の土の細菌」を、名前のある系統に分けた行）
   ここにある行（id＝名前）：soilverru＝ウェルコミクロビウム門（土）、soilbact＝バクテロイデス門（土のスフィンゴバクテリアなど）、soilchlor＝クロロフレクサス門（土）、soilplanc＝プランクトミケス門（土）、soilgemm＝ゲマティモナス門（土）
   2026-12-10：species-bacteria-land.js の soiloth（その他の土の細菌）2.2×10²⁸ を、ここの5行（合計 1.9×10²⁸）と soiloth の残り（3×10²⁷）に分けた。土の出生数の合計は変えていない。
   割合は、Janssen (2006) の土の細菌の門ごとの平均（ウェルコミクロビウム7％・バクテロイデス5％・クロロフレクサス3％・プランクトミケス2％・ゲマティモナス2％）を、土の出生数（1.0×10²⁹）にかけた値。
   段階（成長して分裂へ）は、もとの soiloth と同じ（cell(900 * DAY, C_SOIL)）なので、生き残る確率の計算は変わらない。
   書き方は species-base.js の先頭を見る。 */
(function (B) {
  var cell = B.cell, DAY = B.DAY, C_SOIL = B.C_SOIL;
  B.list.push(
    { id: 'soilverru', k: 'bac', g: 'soil', w: 7e27, n: ['ウェルコミクロビウム門（土）', 'Verrucomicrobia (soil)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#c9a77a', size: '1 µm',
      fact: ['土の細菌の平均約7％（土によって0〜21％）。ほとんどはスパルトバクテリア綱の仲間', 'About 7% of soil bacteria on average (0–21% depending on the soil), most of them in the class Spartobacteria'],
      st: cell(900 * DAY, C_SOIL), src: 'J06', est: 1 },
    { id: 'soilbact', k: 'bac', g: 'soil', w: 5e27, n: ['バクテロイデス門（土のスフィンゴバクテリアなど）', 'Bacteroidetes (soil Sphingobacteria etc.)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#e8c0a0', size: '2 µm',
      fact: ['土の細菌の平均約5％（0〜18％）。ほとんどはスフィンゴバクテリア綱で、海に多いフラボバクテリアは土ではごくわずか', 'About 5% of soil bacteria (0–18%), mostly Sphingobacteria; the Flavobacteria so common in the sea are a sliver in soil'],
      st: cell(900 * DAY, C_SOIL), src: 'J06', est: 1 },
    { id: 'soilchlor', k: 'bac', g: 'soil', w: 3e27, n: ['クロロフレクサス門（土）', 'Chloroflexi (soil)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#bfae8a', size: '1 µm',
      fact: ['土の細菌の平均約3％。ただし土によって0〜16％と大きくちがう', 'About 3% of soil bacteria on average, but anywhere from 0 to 16% depending on the soil'],
      st: cell(900 * DAY, C_SOIL), src: 'J06', est: 1 },
    { id: 'soilplanc', k: 'bac', g: 'soil', w: 2e27, n: ['プランクトミケス門（土）', 'Planctomycetes (soil)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#d8c49a', size: '2 µm',
      fact: ['土の細菌の平均約2％（0〜8％）。細胞のなかが膜で仕切られた、細菌としては変わった構造をもつ種がいる', 'About 2% of soil bacteria (0–8%). Some have an unusual cell plan for bacteria, with membrane-bound compartments inside'],
      st: cell(900 * DAY, C_SOIL), src: 'J06 FU05', est: 1 },
    { id: 'soilgemm', k: 'bac', g: 'soil', w: 2e27, n: ['ゲマティモナス門（土）', 'Gemmatimonadetes (soil)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#e0b88c', size: '1 µm',
      fact: ['土の細菌の平均約2％（0〜4％）。くらしぶりには、まだわからないことが多い', 'About 2% of soil bacteria (0–4%); much about how they live is still unknown'],
      st: cell(900 * DAY, C_SOIL), src: 'J06', est: 1 }
  );
})(window.RO_SP);
