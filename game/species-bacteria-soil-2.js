/* 生き物の表（細菌：土の中。もとの「その他の土の細菌」を、名前のある系統に分けた行）
   ここにある行（id＝名前）：soilverru＝ウェルコミクロビウム門（土）、soilbact＝バクテロイデス門（土のスフィンゴバクテリアなど）、soilchlor＝クロロフレクサス門（土）、soilplanc＝プランクトミケス門（土）、soilgemm＝ゲマティモナス門（土）、soilnitro＝ニトロスピラ門（土）、soiltm7＝TM7（サッカリバクテリア、土）、soilchlam＝クラミジア門（土）、soilcyano＝土のシアノバクテリア（藍藻）
   2026-12-10：species-bacteria-land.js の soiloth（その他の土の細菌）2.2×10²⁸ を、ここの5行（合計 1.9×10²⁸）と soiloth の残り（3×10²⁷）に分けた。土の出生数の合計は変えていない。
   割合は、Janssen (2006) の土の細菌の門ごとの平均（ウェルコミクロビウム7％・バクテロイデス5％・クロロフレクサス3％・プランクトミケス2％・ゲマティモナス2％）を、土の出生数（1.0×10²⁹）にかけた値。
   段階（成長して分裂へ）は、もとの soiloth と同じ（cell(900 * DAY, C_SOIL)）なので、生き残る確率の計算は変わらない。
   2026-12-17：soiloth の残り 3×10²⁷ を、soilnitro（6×10²⁶）・soiltm7（7×10²⁶）・soilchlam（3×10²⁶）と
   soiloth の残り（1.4×10²⁷）に分けた。土の出生数の合計は変えていない。割合は土の出生数（1.0×10²⁹）に対して
   0.6％・0.7％・0.3％で、観測値の範囲に収まるよう割り振った概算（est）。Janssen (2006) ではこの3門は
   「その他のグループ」平均5.2％（＋不明2.4％）の中に含まれ、門ごとの平均はない。ニュージーランドの
   草地の土では TM7 0.58〜1.34％・クラミジア門 0.33〜0.44％（Griffith et al. 2017）。ニトロスピラ門は
   土によって0.1％未満から1％超まで報告がある。段階はもとの soiloth と同じ（cell(900 * DAY, C_SOIL)）。
   2026-12-25：soiloth の残り 1.4×10²⁷ を、soilcyano（2×10²⁶）と soiloth の残り（1.2×10²⁷）に分けた。
   土の出生数の合計と段階は不変、id soiloth は維持。割合は土の出生数（1.0×10²⁹）の0.2％。
   Janssen 2006 では Cyanobacteria は「その他のグループ」平均5.2％の中に含まれ門ごとの平均はなく、
   個別調査の表層ではおおむね0-2.5％だが、光合成型は地表数mmに局在するため深層を含む土全体では
   控えめに置いた概算（est）。非光合成の姉妹群は soiloth 側。生物土壌クラストは全陸地の約12％を
   覆う推定（コケ・地衣等を含むクラスト全体）。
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
      st: cell(900 * DAY, C_SOIL), src: 'J06', est: 1 },
    { id: 'soilnitro', k: 'bac', g: 'soil', w: 6e26, n: ['ニトロスピラ門（土）', 'Nitrospirae (soil)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#d8b48a', size: '1 µm',
      fact: ['亜硝酸を硝酸に変える細菌の門。2015年には、アンモニアから硝酸までを1つの細胞でやりきるニトロスピラ（完全硝化）が見つかり、窒素循環の常識が書きかわった', 'A phylum of nitrite-oxidizing bacteria. In 2015 a Nitrospira that oxidizes ammonia all the way to nitrate in one cell (complete nitrification) was found, rewriting the nitrogen-cycle textbook'],
      st: cell(900 * DAY, C_SOIL), src: 'est', est: 1 },
    { id: 'soiltm7', k: 'bac', g: 'soil', w: 7e26, n: ['TM7（サッカリバクテリア、土）', 'TM7 (Saccharibacteria, soil)'], hab: ['世界の土', 'soils worldwide'], env: 'soil', look: 'rod', col: '#c8a8d8', size: '0.3 µm',
      fact: ['大きさ0.2〜0.3µmほどの極小の細菌。自分で作れないものが多く、ほかの細菌の表面にくっついて暮らす寄生のくらしが、2015年に初めて培養されてわかった', 'Ultra-small bacteria, about 0.2–0.3 µm. Unable to make many essentials themselves, they live attached to the surface of other bacteria — shown when one was first cultured in 2015'],
      st: cell(900 * DAY, C_SOIL), src: 'est', est: 1 },
    { id: 'soilchlam', k: 'bac', g: 'soil', w: 3e26, n: ['クラミジア門（土）', 'Chlamydiae (soil)'], hab: ['土の中のアメーバなど', 'amoebae and others in soil'], env: 'soil', look: 'rod', col: '#e0a8b8', size: '0.5 µm',
      fact: ['ヒトに感染するクラミジアの親戚は、土や水のアメーバなど原生生物の細胞の中でだけ増える。環境のクラミジアの多様さは、病原性のものよりずっと大きい', 'Relatives of the chlamydiae that infect humans grow only inside protists such as soil and water amoebae. Environmental chlamydiae are far more diverse than the pathogenic ones'],
      st: cell(900 * DAY, C_SOIL), src: 'est', est: 1 },
    { id: 'soilcyano', k: 'bac', g: 'soil', w: 2e26, n: ['土のシアノバクテリア（藍藻）', 'Soil cyanobacteria'], hab: ['乾燥地の生物土壌クラストや水田・湿った土の表面', 'dryland soil crusts, paddies, and damp soil surfaces'], env: 'soil', look: 'syn', col: '#5d9b84', size: '3 µm',
      fact: ['酸素を出す光合成細菌。乾燥地では砂粒をつなぎ生物土壌クラストの土台を作り、水田など湿った地表にもすむ。窒素固定をする種もいる', 'Oxygen-producing photosynthetic bacteria. They help bind dryland soil into crusts and also live on damp surfaces like paddies. Some fix nitrogen'],
      st: cell(900 * DAY, C_SOIL), src: 'est', est: 1 }
  );
})(window.RO_SP);
