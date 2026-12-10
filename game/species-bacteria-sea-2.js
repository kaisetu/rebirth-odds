/* 生き物の表（細菌：海の表層。もとの「その他の海の細菌」を、名前のある系統に分けた行）
   ここにある行（id＝名前）：sar116＝SAR116、actino＝アクチノマリーナ、verruco＝ウェルコミクロビウム門（海）、sar324s＝SAR324（表層〜浅い海の型）
   2026-12-10：species-bacteria-sea.js の seaoth（その他の海の細菌）1.97×10²⁹ を、ここの4行（合計 1.6×10²⁹）と seaoth の残り（3.7×10²⁸）に分けた。海の表層の出生数の合計は変えていない。
   割合は、文献の観測値の範囲（SAR116 は細菌の1〜17％、アクチノマリーナは1〜5％、ウェルコミクロビウム門は平均2％、SAR324 は表層で約2％）に収まるよう割り振った概算（est）。
   段階（成長して分裂へ）は、もとの seaoth と同じ（cell(8 * DAY, C_SEA)）なので、生き残る確率の計算は変わらない。
   書き方は species-base.js の先頭を見る。読み込む順（index.html の <script> の順）が、そのまま図鑑とくじの並びになる。 */
(function (B) {
  var cell = B.cell, DAY = B.DAY, C_SEA = B.C_SEA;
  B.list.push(
    { id: 'sar116', k: 'bac', g: 'sea', w: 6e28, n: ['SAR116（アルファプロテオバクテリア）', 'SAR116 (Alphaproteobacteria)'], hab: ['外洋の表層', 'the open sunlit ocean'], env: 'sea', look: 'rod', col: '#f2b4e6', size: '1 µm',
      fact: ['海の表層に広くいる細菌。遺伝子の調べでは細菌の1〜17％を占めた報告があり、サルガッソ海では夏に20〜25％に達した。海の硫黄の循環にかかわる', 'A widespread surface-ocean lineage: gene surveys put it at 1–17% of bacteria, and in the Sargasso Sea it reached 20–25% in summer. It takes part in the ocean’s sulfur cycle'],
      st: cell(8 * DAY, C_SEA), src: 'R21 T09', est: 1 },
    { id: 'actino', k: 'bac', g: 'sea', w: 4e28, n: ['アクチノマリーナ（海の放線菌）', 'Actinomarina (marine Actinobacteria)'], hab: ['熱帯〜温帯の光の届く海', 'sunlit tropical and temperate seas'], env: 'sea', look: 'rod', col: '#dcea8e', size: '0.3 µm',
      fact: ['直径約0.3µm、体積約0.013µm³の、とても小さな細菌。ゲノムは約100万塩基対（1Mb）以下と推定される。地中海のクロロフィルの多い層では、全細菌の約4％を占めた', 'An ultra-small bacterium about 0.3 µm across (volume ~0.013 µm³), with a genome estimated at about 1 Mb or less. In the Mediterranean’s chlorophyll-rich layer it made up nearly 4% of all bacteria'],
      st: cell(8 * DAY, C_SEA), src: 'G13', est: 1 },
    { id: 'verruco', k: 'bac', g: 'sea', w: 3e28, n: ['ウェルコミクロビウム門（海）', 'Verrucomicrobia (ocean)'], hab: ['沿岸から外洋の海水', 'coastal and open seawater'], env: 'sea', look: 'rod', col: '#ffcf9c', size: '1 µm',
      fact: ['海水の細菌の遺伝子のうち、平均で約2％を占める。ドイツ沖のヘルゴラントの沿岸では、フィルターで3〜10µmにこしとった画分で最大32％に達した例がある', 'On average about 2% of bacterial gene sequences in seawater; off the German island of Helgoland they reached up to 32% in the 3–10 µm filter fraction'],
      st: cell(8 * DAY, C_SEA), src: 'F12', est: 1 },
    { id: 'sar324s', k: 'bac', g: 'sea', w: 3e28, n: ['SAR324（表層〜浅い海の型）', 'SAR324 (shallow-water type)'], hab: ['外洋の表層から水深100mまで', 'the open ocean, surface to 100 m'], env: 'sea', look: 'rod', col: '#8fd6ee', size: '1 µm',
      fact: ['デルタプロテオバクテリアの仲間とされる系統。サルガッソ海では表層で細菌の約2％だが、水深300mでは約14％に増える。深い海のほうがずっと多い', 'A lineage grouped with the Deltaproteobacteria. In the Sargasso Sea it is ~2% of bacteria at the surface but ~14% at 300 m — far more common deeper down'],
      st: cell(8 * DAY, C_SEA), src: 'T09', est: 1 }
  );
})(window.RO_SP);
