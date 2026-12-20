/* 生き物の表（細菌：深海。もとの「その他の深海の細菌」を、名前のある系統に分けた行）
   ここにある行（id＝名前）：deepgam＝アルテロモナスなど（深海のガンマプロテオバクテリア）、deeppseudo＝シュードモナス目（深海型）、sar11d＝ペラギバクターの深海型（SAR11）、sar324d＝SAR324（深海型）、sar406＝SAR406（マリニミクロビア）、nitrospina＝ニトロスピナ（亜硝酸酸化細菌）
   2026-12-10：species-bacteria-sea.js の deepoth（その他の深海の細菌）7.15×10²⁸ を、ここの5行（合計 6.15×10²⁸）と deepoth の残り（1.0×10²⁸）に分けた。深海の出生数の合計は変えていない。
   割合は、文献の順位や観測値（ガンマプロテオバクテリアが最多、SAR324 は水深300mで約14％、亜硝酸酸化細菌は深海の細胞の5％未満、SAR406 は低酸素の海で5％超など）に合うよう割り振った概算（est）。
   段階（成長して分裂へ）は、もとの deepoth と同じ（cell(300 * DAY, C_DEEP)）なので、生き残る確率の計算は変わらない。
   2026-12-17：deepgam 2.4×10²⁸ を deepgam の残り 2.0×10²⁸ と deeppseudo（シュードモナス目）4×10²⁷ に分けた。合計と段階は不変、id deepgam は維持。
   割合は Osorio-Pando et al. 2025（Microorganisms 13:1106、メキシコ湾南部 水深350〜3700mで Alteromonas 9.6％・Pseudomonadales 1.7％）の比（約15％）を丸めた概算（est）。
   書き方は species-base.js の先頭を見る。 */
(function (B) {
  var cell = B.cell, DAY = B.DAY, C_DEEP = B.C_DEEP;
  B.list.push(
    { id: 'deepgam', k: 'bac', g: 'deep', w: 2.0e28, n: ['アルテロモナスなど（深海のガンマプロテオバクテリア）', 'Alteromonas etc. (deep-sea Gammaproteobacteria)'], hab: ['水深数千mの暗い海', 'the dark sea, thousands of metres down'], env: 'deep', look: 'rod', col: '#7fb3ff', size: '2 µm',
      fact: ['水深4000m前後の海でも、細菌でいちばん多いグループ。世界の深海の調査で最も多かった遺伝子の型のうち、1位・2位・5位はアルテロモナス属の仲間だった', 'In waters around 4,000 m, Gammaproteobacteria are the most abundant bacterial group; the 1st, 2nd and 5th most abundant gene types (OTUs) worldwide belonged to Alteromonas'],
      st: cell(300 * DAY, C_DEEP), src: 'SA16', est: 1 },
    { id: 'deeppseudo', k: 'bac', g: 'deep', w: 4e27, n: ['シュードモナス目（深海型）', 'Pseudomonadales (deep-sea type)'], hab: ['水深数百〜数千mの暗い海', 'the dark sea, hundreds to thousands of metres down'], env: 'deep', look: 'rod', col: '#6fd3c7', size: '2 µm',
      fact: ['メキシコ湾南部の水深350〜3700mの調査では、シュードモナス目は遺伝子の約1.7％を占め、深いほど増えた。炭化水素を分解するアシネトバクターの仲間もこの目に入る（Osorio-Pando et al. 2025）', 'In the southern Gulf of Mexico at 350–3,700 m, Pseudomonadales made up about 1.7% of gene reads and increased with depth; hydrocarbon-degrading Acinetobacter belongs to this order (Osorio-Pando et al. 2025)'],
      st: cell(300 * DAY, C_DEEP), src: 'est', est: 1 },
    { id: 'sar11d', k: 'bac', g: 'deep', w: 1.6e28, n: ['ペラギバクターの深海型（SAR11）', 'Deep-ocean Pelagibacter (SAR11)'], hab: ['光の届かない深海', 'the lightless deep sea'], env: 'deep', look: 'sar11', col: '#a5ccff', size: '0.5 µm',
      fact: ['SAR11 は、世界の海水の細菌の25％以上を占めることが多い。光の届く層より深いところでは、表層とは別の亜系統（Ic）の遺伝子がもっとも多く見つかる', 'SAR11 often makes up 25% or more of all bacteria in seawater worldwide. Below the sunlit layer a different subclade (Ic) is the one found most in the genes'],
      st: cell(300 * DAY, C_DEEP), src: 'T14', est: 1 },
    { id: 'sar324d', k: 'bac', g: 'deep', w: 1.1e28, n: ['SAR324（深海型）', 'SAR324 (deep-sea type)'], hab: ['水深500mより深い海', 'the ocean below 500 m'], env: 'deep', look: 'rod', col: '#78c4d8', size: '1 µm',
      fact: ['水深500mより深い海で増え、水深1000mでは表層の約10倍になる。深海を代表する細菌のひとつで、サルガッソ海の水深300mでは細菌の約14％を占めた', 'It increases below 500 m and at 1,000 m is almost ten times as abundant as at the surface — a typical deep-sea bacterium; it was ~14% of bacteria at 300 m in the Sargasso Sea'],
      st: cell(300 * DAY, C_DEEP), src: 'B21 T09', est: 1 },
    { id: 'sar406', k: 'bac', g: 'deep', w: 6e27, n: ['SAR406（マリニミクロビア）', 'SAR406 (Marinimicrobia)'], hab: ['深い海・酸素の少ない海', 'the deep sea and low-oxygen waters'], env: 'deep', look: 'rod', col: '#b9a6ee', size: '1 µm',
      fact: ['深い海に多く、培養されたことのない系統。酸素の少ない海を好み、メキシコ湾の低酸素の海域では、場所によってはそこにいる細菌の5％を超えた', 'Common in deeper water and never grown in culture. It favours low-oxygen water; in the Gulf of Mexico’s hypoxic “dead zone” it exceeded 5% of the community at some sites'],
      st: cell(300 * DAY, C_DEEP), src: 'T17', est: 1 },
    { id: 'nitrospina', k: 'bac', g: 'deep', w: 4.5e27, n: ['ニトロスピナ（亜硝酸酸化細菌）', 'Nitrospina (nitrite oxidizers)'], hab: ['光の届かない深海', 'the lightless deep sea'], env: 'deep', look: 'rod', col: '#d3a8e8', size: '1 µm',
      fact: ['亜硝酸を硝酸に変えてエネルギーを得て、二酸化炭素を取りこむ。深海の微生物の細胞の5％未満しかいないのに、深海の炭素固定に大きな役割をはたしていた', 'Gains energy by turning nitrite into nitrate and takes up CO₂. Though under 5% of deep-sea microbial cells, nitrite oxidizers turned out to play a major role in dark-ocean carbon fixation'],
      st: cell(300 * DAY, C_DEEP), src: 'P17 B21', est: 1 }
  );
})(window.RO_SP);
