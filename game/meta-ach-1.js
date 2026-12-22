/* 生まれる確率：実績の表（その1）。実績と記録の本体は meta.js、画面は meta-ui.js。
   実績は1つの一生が終わるたびに調べ、新しく満たしたものを解放する（保存先は localStorage の inochikuji.meta）。
   形：A(記号, 名前[日,英], 条件の説明[日,英], f, { life, p, sec })
     f(c)   条件を満たすなら true。c.st は通算の数字（図鑑・回数など）、c.life は今の一生（過去の記録だけから調べるときは null）。
     life:1 の実績は c.life が要る（一生の中身で決まるもの）。
     p(c)   進み具合 [いま, 目標]（任意。次の目標の選び方と進みの棒に使う）。
     sec    この実績から新しい区切り [日,英] が始まる（画面の見出し）。
   表の並びが画面の並び。記号（左の ' ' の文字）は保存されるので変えない。足すときは meta-ach-2.js か新しいファイルに。 */
(function () {
  var M = window.RO_META = window.RO_META || {};
  M.ACH = M.ACH || [];
  /* 登録の約束を守る: id は空でない文字列で重ならない（inochikuji.meta に保存される）、n/d は空でない文字列2つの組、f は関数、
     o は省略か普通のオブジェクトで、id/n/d/f を上書きせず、あれば p は関数・sec は空でない文字列2つの組。破れたら登録せず止める（半端な実績を残さない）。 */
  function pair(v) {
    return Array.isArray(v) && v.length === 2 && typeof v[0] === 'string' && !!v[0] && typeof v[1] === 'string' && !!v[1];
  }
  M.A = function (id, n, d, f, o) {
    if (typeof id !== 'string' || !id) throw new Error('RO_META.A: invalid id (' + typeof id + ')');
    if (typeof f !== 'function') throw new Error('RO_META.A: f must be a function (' + id + ')');
    if (o != null && (typeof o !== 'object' || Array.isArray(o))) throw new Error('RO_META.A: invalid options (' + id + ')');
    for (var i = 0; i < M.ACH.length; i++) if (M.ACH[i] && M.ACH[i].id === id) throw new Error('RO_META.A: duplicate id (' + id + ')');
    var a = { id: id, n: n, d: d, f: f }, keys = o != null ? Object.keys(o) : [];
    for (var j = 0; j < keys.length; j++) {
      var k = keys[j];
      if (k === 'id' || k === 'n' || k === 'd' || k === 'f') throw new Error('RO_META.A: option overrides ' + k + ' (' + id + ')');
      var v = o[k];
      if (k === 'p' && v != null && typeof v !== 'function') throw new Error('RO_META.A: p must be a function (' + id + ')');
      if (k === 'sec' && v != null && !pair(v)) throw new Error('RO_META.A: invalid sec (' + id + ')');
      a[k] = v;
    }
    if (!pair(n)) throw new Error('RO_META.A: invalid n (' + id + ')');
    if (!pair(d)) throw new Error('RO_META.A: invalid d (' + id + ')');
    M.ACH.push(a); return a;
  };
  var A = M.A;
  function ge(key, to) { return function (c) { return [Math.min(c.st[key], to), to]; }; }

  A('first', ['はじめての転生', 'First rebirth'], ['一生を最後まで生きる', 'Live one life to its end'],
    function (c) { return c.st.n >= 1; }, { sec: ['はじめの一歩', 'First steps'], p: function (c) { return [Math.min(c.st.n, 1), 1]; } });
  A('again', ['もう一度、同じ命に', 'The same life again'], ['同じ生き物に2回続けて生まれる', 'Be born as the same kind twice in a row'],
    function (c) { return !!c.life.same; }, { life: 1 });
  A('adult', ['大人になる', 'Coming of age'], ['成体まで生き延びる（人間は18歳、細胞は分裂まで）', 'Survive to adulthood (18 for humans, one division for cells)'],
    function (c) { return c.life.adult; }, { life: 1 });
  A('kids', ['子を残す', 'Leave offspring'], ['最期の前に子を残す（細胞は分裂する）', 'Leave offspring before the end (a cell divides)'],
    function (c) { return c.life.kids >= 1; }, { life: 1 });
  A('divide', ['分裂をくり返す', 'Divide and divide'], ['細胞として3回分裂する（4世代目になる）', 'As a cell, divide 3 times (reach the 4th generation)'],
    function (c) { return c.life.cell && c.life.gen >= 4; }, { life: 1 });

  A('guard3', ['身を守りきる', 'Holding on'], ['ひとつの一生で、長押しで3回身を守りきる', 'Guard yourself 3 times by holding, in one life'],
    function (c) { return c.life.guards >= 3; }, { life: 1, sec: ['長押しで守る', 'Holding on'] });
  A('guards50', ['守りの経験者', 'Seasoned defender'], ['長押しで身を守りきった回数が、通算50回になる', 'Guard yourself 50 times in total'],
    function (c) { return c.st.guards >= 50; }, { p: ge('guards', 50) });

  A('vert', ['背骨のある命', 'A backbone'], ['魚・両生類・は虫類・鳥・哺乳類・人間のどれかに生まれる', 'Be born as a fish, amphibian, reptile, bird, mammal or human'],
    function (c) { return c.st.vert; }, { sec: ['なかま', 'Kinds of life'] });
  A('human', ['人間に生まれる', 'Born human'], ['人間に転生する', 'Be reborn as a human'],
    function (c) { return c.st.human; });
  A('human90', ['長生きの人間', 'A long human life'], ['人間として90歳まで生きる', 'Live to 90 as a human'],
    function (c) { return c.life.hum && c.life.yrs >= 90; }, { life: 1 });
  A('kings6', ['六つの界', 'All six kingdoms'], ['細菌・古細菌・原生生物・菌類・植物・動物のそれぞれに、1度は生まれる', 'Be born at least once as bacteria, archaea, a protist, a fungus, a plant and an animal'],
    function (c) { return c.st.kings >= c.st.kingsTotal; }, { p: function (c) { return [c.st.kings, c.st.kingsTotal]; } });
  A('groups12', ['なかま巡り', 'Around the groups'], ['12のなかま（海の細菌・鳥・哺乳類など）に、1度ずつ生まれる', 'Be born into 12 groups (marine bacteria, birds, mammals…), once each'],
    function (c) { return c.st.groups >= 12; }, { p: ge('groups', 12) });
  A('groupsAll', ['すべてのなかま', 'Every group'], ['図鑑にあるすべてのなかまに、1度ずつ生まれる', 'Be born into every group in the collection, once each'],
    function (c) { return c.st.groups >= c.st.groupsTotal; }, { p: function (c) { return [c.st.groups, c.st.groupsTotal]; } });

  A('zk10', ['図鑑10種', 'Collection: 10'], ['10種類の生き物に生まれる', 'Be born as 10 different kinds'],
    function (c) { return c.st.zk >= 10; }, { p: ge('zk', 10), sec: ['図鑑', 'Collection'] });
  A('zk30', ['図鑑30種', 'Collection: 30'], ['30種類の生き物に生まれる', 'Be born as 30 different kinds'],
    function (c) { return c.st.zk >= 30; }, { p: ge('zk', 30) });
  A('zk50', ['図鑑50種', 'Collection: 50'], ['50種類の生き物に生まれる', 'Be born as 50 different kinds'],
    function (c) { return c.st.zk >= 50; }, { p: ge('zk', 50) });
  A('zkAll', ['図鑑コンプリート', 'Complete collection'], ['図鑑のすべての生き物に生まれる', 'Be born as every kind in the collection'],
    function (c) { return c.st.zk >= c.st.zkTotal; }, { p: function (c) { return [c.st.zk, c.st.zkTotal]; } });
})();

