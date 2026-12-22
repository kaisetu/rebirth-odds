/* 生き物の表の道具と置き場。species-*.js より先に読み込む（index.html の <script> の順）。
   生き物は game/species-*.js に1行ずつ書く。1つのファイルは10KB 以下（いっぱいになったら species-animals-6.js のように新しいファイルを作り、index.html の <script> に足す）。
   行の形：{ id, k 界, g なかま, w 1年の出生数, n 名前[日,英], hab, env, look, col, size, fact[日,英], st 段階の配列, src 出典の略号（index.html の SRCN）, est 1 なら推定を含む }
   段階：st(名前[日,英], 実時間（秒）, 生存率, ゲーム秒, { c 死因[[名前,割合]…], act 長押しで守れる, off 守れない理由, end 'die'|'div'|'fork'|'loop', fork, rep, sz 大きさ, … })。単細胞は cell(実時間, 死因)。
   DAY・HR・MIN・YR は秒。C_SEA などはよく使う死因の組み合わせ。ここに push された行が、index.html の var E になる（並びが図鑑とくじの並び）。 */
window.RO_SP = (function () {
  var MIN = 60, HR = 3600, DAY = 86400, YR = 31557600;
  /* 死因の表は段階ごとに複製する。C_SEA など共有の表をそのまま渡すと、1つの段階で
     並べ替えや書き換えをしたときに、同じ表を使う全ての生き物へ波及してしまうため。
     共有の表自体は凍らせて、直接の書き換えも防ぐ（段階側の複製は凍らせない）。 */
  function cloneCauses(c) {
    if (!Array.isArray(c)) return c;
    var out = new Array(c.length);
    for (var i = 0; i < c.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(c, i)) continue;
      out[i] = Array.isArray(c[i]) ? c[i].slice() : c[i];
    }
    return out;
  }
  function freezeCauses(c) {
    if (!Object.freeze) return c;
    for (var i = 0; i < c.length; i++) Object.freeze(c[i]);
    return Object.freeze(c);
  }
  /* オプション o は n/T/S/g を上書きしない（meta-ach-1.js の A() と同じ約束。
     破れたら登録せず止める。列挙は自前のキーだけにし、継承分は混ぜない）。 */
  function st(n, T, S, g, o) {
    var s = { n: n, T: T, S: S, g: g };
    if (o) {
      var ks = Object.keys(o);
      for (var i = 0; i < ks.length; i++) {
        var k = ks[i];
        if (k === 'n' || k === 'T' || k === 'S' || k === 'g')
          throw new Error('RO_SP.st: option overrides ' + k + ' (' + (Array.isArray(n) ? n[0] : n) + ')');
        s[k] = k === 'c' ? cloneCauses(o[k]) : o[k];
      }
    }
    return s;
  }
  /* a single-celled life: grow, then divide (in a steady population about half divide, half die) */
  function cell(T, c, o) { return [st(['成長して分裂へ', 'Growing toward division'], T, 0.5, 14, Object.assign({ c: c, act: true, end: 'div', sd: 0.3 }, o || {}))]; }
  return {
    MIN: MIN, HR: HR, DAY: DAY, YR: YR, st: st, cell: cell, list: [],
    C_SEA: freezeCauses([['graze', 0.42], ['phage', 0.31], ['unk', 0.27]]),
    C_DEEP: freezeCauses([['phage', 0.4], ['graze', 0.3], ['unk', 0.3]]),
    C_SOIL: freezeCauses([['graze', 0.3], ['nemaEat', 0.2], ['phage', 0.2], ['dry', 0.3]]),
    C_SUB: freezeCauses([['starveC', 0.6], ['phage', 0.2], ['unk', 0.2]]),
    C_RUM: freezeCauses([['digested', 0.6], ['protozoa', 0.25], ['phage', 0.15]]),
    C_GUT: freezeCauses([['excreted', 0.7], ['phage', 0.15], ['immune', 0.15]])
  };
})();
