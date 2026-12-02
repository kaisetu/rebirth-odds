/* 生き物の表の道具と置き場。species-*.js より先に読み込む（index.html の <script> の順）。
   生き物は game/species-*.js に1行ずつ書く。1つのファイルは10KB 以下（いっぱいになったら species-animals-6.js のように新しいファイルを作り、index.html の <script> に足す）。
   行の形：{ id, k 界, g なかま, w 1年の出生数, n 名前[日,英], hab, env, look, col, size, fact[日,英], st 段階の配列, src 出典の略号（index.html の SRCN）, est 1 なら推定を含む }
   段階：st(名前[日,英], 実時間（秒）, 生存率, ゲーム秒, { c 死因[[名前,割合]…], act 長押しで守れる, off 守れない理由, end 'die'|'div'|'fork'|'loop', fork, rep, sz 大きさ, … })。単細胞は cell(実時間, 死因)。
   DAY・HR・MIN・YR は秒。C_SEA などはよく使う死因の組み合わせ。ここに push された行が、index.html の var E になる（並びが図鑑とくじの並び）。 */
window.RO_SP = (function () {
  var MIN = 60, HR = 3600, DAY = 86400, YR = 31557600;
  function st(n, T, S, g, o) { var s = { n: n, T: T, S: S, g: g }; for (var k in o) s[k] = o[k]; return s; }
  /* a single-celled life: grow, then divide (in a steady population about half divide, half die) */
  function cell(T, c, o) { return [st(['成長して分裂へ', 'Growing toward division'], T, 0.5, 14, Object.assign({ c: c, act: true, end: 'div', sd: 0.3 }, o || {}))]; }
  return {
    MIN: MIN, HR: HR, DAY: DAY, YR: YR, st: st, cell: cell, list: [],
    C_SEA: [['graze', 0.42], ['phage', 0.31], ['unk', 0.27]],
    C_DEEP: [['phage', 0.4], ['graze', 0.3], ['unk', 0.3]],
    C_SOIL: [['graze', 0.3], ['nemaEat', 0.2], ['phage', 0.2], ['dry', 0.3]],
    C_SUB: [['starveC', 0.6], ['phage', 0.2], ['unk', 0.2]],
    C_RUM: [['digested', 0.6], ['protozoa', 0.25], ['phage', 0.15]],
    C_GUT: [['excreted', 0.7], ['phage', 0.15], ['immune', 0.15]]
  };
})();
