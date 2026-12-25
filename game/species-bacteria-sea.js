/* 生き物の表（細菌・古細菌：海の表層と深海）
   ここにある行（id＝名前）：pro＝プロクロロコッカス、syn＝シネココッカス、sar11＝ペラギバクター（SAR11）、flavo＝フラボバクテリア、roseo＝ロゼオバクター、sar86＝SAR86、vib＝ビブリオ・アルテロモナス、seaoth＝その他の海の細菌（ここに挙げていない系統の枠。2026-12-17 に SAR92・OM60/NOR5 を species-bacteria-sea-2.js の行に分けた。id は保存データに使われているので変えない）、mg2＝海洋性古細菌（ポセイドニア目）、nitro＝ニトロソプミルス、sar202＝SAR202、deepactino＝深海の放線菌、deepoth＝その他の深海の細菌（ここに挙げていない系統の枠）
   2026-12-10：seaoth と deepoth のもとの出生数（1.97×10²⁹・7.15×10²⁸）の大半を、species-bacteria-sea-2.js（海の表層の4系統）と species-bacteria-deep-2.js（深海の5系統）の名前のある行に分けた。残りがここの seaoth（3.7×10²⁸）・deepoth（1.0×10²⁸）。id は保存データ（inochikuji.rec）に使われているので変えない。
   2026-12-25：deepoth 1.0×10²⁸ を deepactino（4×10²⁷）と deepoth の残り（6×10²⁷）に分けた。深海の合計と段階は不変、id deepoth は維持。
   割合は深海の細菌のみ（8.25×10²⁸）の約4.8％で、海洋性放線菌が貧栄養海域で全細菌の最大約5％（Morris et al. 2005, 2012; Treusch et al. 2009、表層寄り）の範囲に収まる概算（est）。
   Salazar et al. 2016（ISME J 10:596-608）の世界の漸深層調査では Actinobacteria は優占グループのひとつ（正確な％は未確認）。
   Acidimicrobiales の深海型は水深200m以深にすむ（Roda-Garcia et al. 2023, Front. Microbiol. 14:1159270）。堆積物の値（Bienhold et al. 2016 の13±6％）は水柱のため未使用。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var st = B.st, cell = B.cell, DAY = B.DAY, HR = B.HR, MIN = B.MIN, YR = B.YR,
    C_SEA = B.C_SEA, C_DEEP = B.C_DEEP, C_SOIL = B.C_SOIL, C_SUB = B.C_SUB, C_RUM = B.C_RUM, C_GUT = B.C_GUT;
  B.list.push(
    /* ---------- bacteria: sunlit ocean (Whitman 1998: 8.2e29 heterotrophs + 7.1e29 cyanobacteria per year) ---------- */
    { id: 'pro', k: 'bac', g: 'sea', w: 5.72e29, n: ['プロクロロコッカス', 'Prochlorococcus'], hab: ['熱帯の外洋の表層', 'the sunlit tropical ocean'], env: 'sea', look: 'pro', col: '#6fd39a', size: '0.6 µm',
      fact: ['直径約0.6µmのシアノバクテリア。地球でいちばん数の多い光合成生物で、海に約3×10²⁷個いる。分裂はふつう1日1回、夜に起こる', 'A 0.6 µm cyanobacterium — the most numerous photosynthesizer on Earth (~3×10²⁷ cells). It usually divides once a day, at night'],
      st: cell(DAY, [['graze', 0.45], ['phage', 0.3], ['unk', 0.25]]), src: 'W98 F13' },
    { id: 'syn', k: 'bac', g: 'sea', w: 1.38e29, n: ['シネココッカス', 'Synechococcus'], hab: ['沿岸から外洋の表層', 'coastal and open sunlit seas'], env: 'sea', look: 'syn', col: '#ff9e7a', size: '1 µm',
      fact: ['オレンジ色の色素（フィコエリトリン）で光を集めるシアノバクテリア。海に約7×10²⁶個', 'A cyanobacterium that harvests light with an orange pigment (phycoerythrin); ~7×10²⁶ cells in the sea'],
      st: cell(1.5 * DAY, C_SEA), src: 'W98 F13' },
    { id: 'sar11', k: 'bac', g: 'sea', w: 2.71e29, n: ['ペラギバクター（SAR11）', 'Pelagibacter (SAR11)'], hab: ['外洋の表層', 'the open sunlit ocean'], env: 'sea', look: 'sar11', col: '#b9e3ff', size: '0.5 µm',
      fact: ['海の表層の細菌の約3分の1を占める（Morris et al. 2002）。自由生活の生物では最小級のゲノムで、栄養の乏しい海を生きる', 'About a third of all cells in surface seawater (Morris et al. 2002). One of the smallest genomes of any free-living cell'],
      st: cell(10 * DAY, C_SEA), src: 'W98 M02' },
    { id: 'flavo', k: 'bac', g: 'sea', w: 9.8e28, n: ['フラボバクテリア', 'Flavobacteria'], hab: ['植物プランクトンの多い海', 'plankton-rich seas'], env: 'sea', look: 'rod', col: '#ffd479', size: '2 µm',
      fact: ['植物プランクトンが大発生したあとに増え、藻類の多糖類を分解する', 'They bloom after algal blooms and break down algal polysaccharides'],
      st: cell(4 * DAY, C_SEA), src: 'W98', est: 1 },
    { id: 'roseo', k: 'bac', g: 'sea', w: 8.2e28, n: ['ロゼオバクター', 'Roseobacter'], hab: ['植物プランクトンのそば', 'around phytoplankton'], env: 'sea', look: 'rod', col: '#ffb3c7', size: '1.5 µm',
      fact: ['藻類のまわりで暮らし、「海のにおい」の成分（硫化ジメチル）づくりにかかわる', 'Lives around algae and helps make dimethyl sulfide, part of the smell of the sea'],
      st: cell(5 * DAY, C_SEA), src: 'W98', est: 1 },
    { id: 'sar86', k: 'bac', g: 'sea', w: 8.2e28, n: ['SAR86', 'SAR86'], hab: ['外洋の表層', 'the open sunlit ocean'], env: 'sea', look: 'rod', col: '#a9f5e6', size: '1 µm',
      fact: ['海の表層に多いのに、まだ純粋に培養されたことがない細菌の仲間', 'Common in surface seas, yet never grown in pure culture'],
      st: cell(8 * DAY, C_SEA), src: 'W98', est: 1 },
    { id: 'vib', k: 'bac', g: 'sea', w: 4.1e28, n: ['ビブリオ・アルテロモナス', 'Vibrio & Alteromonas'], hab: ['栄養のかたまり（マリンスノー）', 'nutrient-rich particles (marine snow)'], env: 'sea', look: 'vib', col: '#d6f08f', size: '2 µm',
      fact: ['栄養のかたまりを見つけると一気に増える「機会主義者」。条件がよいととても速く分裂する', 'Opportunists that boom on nutrient patches; in good conditions they divide very fast'],
      st: cell(2 * DAY, C_SEA), src: 'W98', est: 1 },
    { id: 'seaoth', k: 'bac', g: 'sea', w: 1.5e28, n: ['その他の海の細菌', 'Other ocean bacteria'], hab: ['海の表層', 'the sunlit ocean'], env: 'sea', look: 'rod', col: '#9fe0d0', size: '1 µm',
      fact: ['ここまでに挙げていない海の細菌をまとめた枠。培養されたことのない系統もたくさんまじる。海水1mLには、ふつう数十万〜100万個ほどの細菌がいる', 'A catch-all for ocean bacteria not listed here, mixed with many lineages never grown in culture. A millilitre of seawater usually holds a few hundred thousand to a million bacteria'],
      st: cell(8 * DAY, C_SEA), src: 'W98 Z11 S07 SP13', est: 1 },
    /* ---------- archaea: sunlit ocean ---------- */
    { id: 'mg2', k: 'arc', g: 'sea', w: 4.9e28, n: ['海洋性古細菌（ポセイドニア目）', 'Marine Group II archaea'], hab: ['外洋の表層', 'the open sunlit ocean'], env: 'sea', look: 'arc', col: '#c7a6ff', size: '1 µm',
      fact: ['海の表層にすむ古細菌。長いあいだ培養できず、遺伝子だけから存在が知られてきた', 'Surface-ocean archaea long known only from their genes'],
      st: cell(7 * DAY, C_SEA), src: 'W98', est: 1 },
    /* ---------- deep ocean (Whitman: 1.1e29 per year, turnover ~0.8 yr) ---------- */
    { id: 'nitro', k: 'arc', g: 'deep', w: 2.75e28, n: ['ニトロソプミルス', 'Nitrosopumilus'], hab: ['水深1000mの暗い海', 'the dark sea 1,000 m down'], env: 'deep', look: 'arc', col: '#b49cff', size: '0.5 µm',
      fact: ['アンモニアを酸化してエネルギーを得る古細菌。深海の微生物の大きな割合を占める', 'An archaeon living on ammonia oxidation — a large share of deep-sea microbes'],
      st: cell(300 * DAY, C_DEEP), src: 'W98', est: 1 },
    { id: 'sar202', k: 'bac', g: 'deep', w: 1.1e28, n: ['SAR202', 'SAR202'], hab: ['光の届かない深海', 'the lightless deep sea'], env: 'deep', look: 'rod', col: '#9ab8ff', size: '1 µm',
      fact: ['深海で、分解されにくい有機物を少しずつ食べていると考えられている', 'Thought to slowly eat hard-to-digest organic matter in the deep sea'],
      st: cell(300 * DAY, C_DEEP), src: 'W98', est: 1 },
    { id: 'deepactino', k: 'bac', g: 'deep', w: 4e27, n: ['深海の放線菌（アクチノバクテリア）', 'Deep-sea Actinobacteria'], hab: ['水深200mより深い海', 'the ocean below 200 m'], env: 'deep', look: 'rod', col: '#d9c97a', size: '0.5–1 µm',
      fact: ['表層のアクチノマリーナと同じ放線菌の門に属する単細胞細菌。世界の漸深層の調査でも優占グループのひとつで、光の乏しい海にすむ Acidimicrobiales などが知られる', 'Small single-celled relatives of surface Actinomarina in the same phylum. One of the dominant groups in global bathypelagic surveys, including deep lineages such as Acidimicrobiales'],
      st: cell(300 * DAY, C_DEEP), src: 'est', est: 1 },
    { id: 'deepoth', k: 'bac', g: 'deep', w: 6e27, n: ['その他の深海の細菌', 'Other deep-sea bacteria'], hab: ['水深200mより深い海', 'the ocean below 200 m'], env: 'deep', look: 'rod', col: '#86a8e8', size: '1 µm',
      fact: ['個別に挙げていない深海の細菌（バクテロイデス門やプランクトミケス門など）をまとめた枠。水深200m以深は光合成のできない地球最大の生息場所', 'A catch-all for deep-sea bacteria not listed separately, such as Bacteroidota and Planctomycetota. Below 200 m, the ocean is too dim for photosynthesis and is the largest habitat on Earth'],
      st: cell(300 * DAY, C_DEEP), src: 'W98 SA16', est: 1 }
  );
})(window.RO_SP);
