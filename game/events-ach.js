/* 生まれる確率：一生の出来事の実績と記録（2026-12-09 から）。events-ui.js が数える「出会った出来事」（inochikuji.meta の棚 x.ev）を、実績と記録につなぐ。
   meta.js のあとに読み込む（meta.js の stats と records を包んで、出来事の数を足す）。出来事の部品がないときは何もしない。
   足す数字：c.st.ev＝出会った出来事の種類数、c.st.evTotal＝表の全部、c.st.evc＝種類（c）ごとの数、c.life.evn＝この一生で出会った数。形と決まりは meta-ach-1.js の先頭。 */
(function () {
  var M = window.RO_META, V = window.RO_EV;
  if (!M || !M.A || !M.stats || !V || !V.counts) return;
  var A = M.A, baseStats = M.stats, baseRec = M.records;
  function ge(key, to) { return function (c) { return [Math.min(c.st[key], to), to]; }; }
  function cat(key, to) { return function (c) { return [Math.min((c.st.evc && c.st.evc[key]) || 0, to), to]; }; }

  M.stats = function () {
    var st = baseStats.apply(M, arguments), q = { n: 0, total: V.list.length, c: {} };
    try { q = V.counts(); } catch (e) { /* no events counted */ }
    st.ev = q.n; st.evTotal = q.total; st.evc = q.c;
    return st;
  };
  if (baseRec) {
    M.records = function () {
      var out = baseRec.apply(M, arguments), q = M.stats();
      out.push({ l: ['出会った出来事', 'Events met'], v: q.ev + ' / ' + q.evTotal, s: '' });
      return out;
    };
  }

  A('ev1', ['はじめての出来事', 'A first event'], ['一生のなかで、出来事（天気・えさ・群れなど）に出会う', 'Meet an event in a life (weather, food, company…)'],
    function (c) { return c.st.ev >= 1; }, { sec: ['一生の出来事', 'Life events'], p: ge('ev', 1) });
  A('ev10', ['10の出来事', '10 events'], ['10種類の出来事に出会う', 'Meet 10 different events'],
    function (c) { return c.st.ev >= 10; }, { p: ge('ev', 10) });
  A('ev30', ['30の出来事', '30 events'], ['30種類の出来事に出会う', 'Meet 30 different events'],
    function (c) { return c.st.ev >= 30; }, { p: ge('ev', 30) });
  A('ev60', ['60の出来事', '60 events'], ['60種類の出来事に出会う', 'Meet 60 different events'],
    function (c) { return c.st.ev >= 60; }, { p: ge('ev', 60) });
  A('evwx', ['空もようを読む', 'Reading the sky'], ['天気や季節の出来事に、8種類出会う', 'Meet 8 different weather or season events'],
    function (c) { return ((c.st.evc && c.st.evc.wx) || 0) >= 8; }, { p: cat('wx', 8) });
  A('evbig', ['大きな影', 'A great shadow'], ['大きな影や足音が通りすぎる出来事に、3種類出会う', 'Meet 3 different events where something big passes by'],
    function (c) { return ((c.st.evc && c.st.evc.big) || 0) >= 3; }, { p: cat('big', 3) });
  A('evfood', ['えさにめぐまれる', 'Well fed'], ['えさの出来事に、8種類出会う', 'Meet 8 different food events'],
    function (c) { return ((c.st.evc && c.st.evc.food) || 0) >= 8; }, { p: cat('food', 8) });
  A('evcrowd', ['仲間にかこまれて', 'Among companions'], ['仲間の出来事に、6種類出会う', 'Meet 6 different company events'],
    function (c) { return ((c.st.evc && c.st.evc.crowd) || 0) >= 6; }, { p: cat('crowd', 6) });
  A('evlight', ['朝と夜をわたる', 'Through dawn and dusk'], ['光と時間の出来事に、8種類出会う', 'Meet 8 different light and time events'],
    function (c) { return ((c.st.evc && c.st.evc.light) || 0) >= 8; }, { p: cat('light', 8) });
  A('evmove', ['流れにゆられる', 'Drifting along'], ['流れたり運ばれたりする出来事に、4種類出会う', 'Meet 4 different drifting or carried events'],
    function (c) { return ((c.st.evc && c.st.evc.move) || 0) >= 4; }, { p: cat('move', 4) });
  A('evearth', ['土と水にふれる', 'Touching earth and water'], ['地面や水の出来事に、3種類出会う', 'Meet 3 different ground or water events'],
    function (c) { return ((c.st.evc && c.st.evc.earth) || 0) >= 3; }, { p: cat('earth', 3) });
  A('evbody', ['からだになじむ', 'Settling into a body'], ['からだや暮らしの出来事に、8種類出会う', 'Meet 8 different body or daily life events'],
    function (c) { return ((c.st.evc && c.st.evc.life) || 0) >= 8; }, { p: cat('life', 8) });
  A('evlife', ['出来事の多い一生', 'An eventful life'], ['ひとつの一生で、6つ以上の出来事に出会う', 'Meet 6 or more events in one life'],
    function (c) { return c.life.evn >= 6; }, { life: 1 });
})();
