/* 生まれる確率：実績と記録の本体（2026-12-08 から）。画面は meta-ui.js、実績の表は meta-ach-*.js。
   index.html から使う窓口：init(host) → 一生が終わるたびに onLife(L, 範囲) → renderTitle() / renderResult(新しい実績)。
   保存先は localStorage の inochikuji.meta（inochikuji.rec・inochikuji.sound は変えない）。読めない・書けない・壊れていても、ゲームはそのまま遊べる。
   形：{ v:1, ach:{記号:解放した時刻}, last:直前の生き物の id, scopes:{範囲:回数}, causes:{死因:回数}, guards:守った回数の合計,
        age:{s,id} いちばん長い一生, rare:{p,id}, narrow:{S,id}, kids:{n,id}, x:{他のモジュールの棚。events は x.ev＝出会った出来事の回数} }
   初回は、図鑑などの今までの記録（inochikuji.rec）から決まる実績は、静かに解放済みにする。 */
(function () {
  var M = window.RO_META = window.RO_META || { ACH: [] };
  var KEY = 'inochikuji.meta', H = null, S = null, isNew = true, cache = {};

  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function num(x) { return typeof x === 'number' && isFinite(x) ? x : 0; }
  function cnt(x) { return Math.floor(Math.max(0, num(x))); }
  function blank() { var d = function () { return Object.create(null); }; return { v: 1, ach: d(), last: '', scopes: d(), causes: d(), guards: 0, age: null, rare: null, narrow: null, kids: null, x: d() }; }
  /* a record { <field>: number, id: string } or null */
  function rec(x, f) { if (!isObj(x) || !(num(x[f]) > 0) || typeof x.id !== 'string') return null; var o = { id: x.id }; o[f] = x[f]; return o; }
  function load() {
    var s = blank(), raw = null;
    isNew = true; /* no save or damaged: older record fills in */
    try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = null; }
    if (raw === null || raw === undefined) return s;
    try {
      var j = JSON.parse(raw);
      if (isObj(j) && isObj(j.ach)) {
        isNew = false;
        Object.keys(j.ach).forEach(function (k) { if (num(j.ach[k]) > 0) s.ach[k] = j.ach[k]; });
        if (typeof j.last === 'string') s.last = j.last;
        ['scopes', 'causes'].forEach(function (f) { if (isObj(j[f])) Object.keys(j[f]).forEach(function (k) { if (cnt(j[f][k]) > 0) s[f][k] = cnt(j[f][k]); }); });
        s.guards = cnt(j.guards);
        s.age = rec(j.age, 's'); s.rare = rec(j.rare, 'p'); s.narrow = rec(j.narrow, 'S'); s.kids = rec(j.kids, 'n');
        if (isObj(j.x)) Object.assign(s.x, j.x);
      }
    } catch (e) { /* damaged: start again from nothing */ }
    return s;
  }
  function save() { try { window.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable: keep in memory */ } }

  /* how many groups and causes of death exist (counted from the tables, so new kinds are included) */
  function totals() {
    if (cache.t) return cache.t;
    var gs = {}, cs = { old: 1, unk: 1, hunger: 1, 'h:old': 1 };
    H.E.forEach(function (e) {
      gs[e.k + '.' + e.g] = 1;
      (e.st || []).forEach(function (s) {
        (s.c || []).forEach(function (x) { cs[x[0]] = 1; });
        if (s.dc) cs[s.dc] = 1;
        (s.fork || []).forEach(function (f) { if (f[1] === 'die' && f[2]) cs[f[2]] = 1; });
      });
    });
    Object.keys(H.HCAUSE || {}).forEach(function (k) { cs['h:' + k] = 1; });
    cache.t = { groups: Object.keys(gs).length, causes: Object.keys(cs).length };
    return cache.t;
  }
  M.stats = function () {
    var R = H.REC, seen = R.seen || {}, zk = 0, kings = {}, groups = {}, vert = false, t = totals(), nc = Object.keys(S.causes).length;
    H.E.forEach(function (e) {
      if (!seen[e.id]) return;
      zk++; kings[e.k] = 1; groups[e.k + '.' + e.g] = 1;
      if (e.k === 'ani' && /fish|amph|bird|mamm/.test(e.g)) vert = true;
    });
    return { n: num(R.n), zk: zk, zkTotal: H.E.length, kings: Object.keys(kings).length, kingsTotal: H.KORDER.length,
      groups: Object.keys(groups).length, groupsTotal: t.groups, vert: vert, human: !!seen.human,
      rare: typeof R.rare === 'number' && R.rare > 0 ? R.rare : 1, narrow: typeof R.minS === 'number' && R.minS > 0 ? R.minS : 1,
      causes: nc, causesTotal: Math.max(t.causes, nc), guards: S.guards, scopes: Object.keys(S.scopes).length, age: S.age ? S.age.s : 0 };
  };

  function evaluate(c) {
    var got = [];
    M.ACH.forEach(function (a) {
      if (S.ach[a.id] || (a.life && !c.life)) return;
      var ok = false;
      try { ok = !!a.f(c); } catch (e) { ok = false; }
      if (ok) { S.ach[a.id] = Date.now(); got.push(a); }
    });
    return got;
  }
  function isAd(s) { return !!(s && (s.ad || s.rep || s.loop)); }
  /* what the achievements need to know about the life that just ended */
  function lifeInfo(L, scope) {
    var e = L.e, st = L.stages || [], vis = L.visited || [], cell = !L.hum && !!(st[0] && st[0].end === 'div'), age = Math.max(0, num(L.age)), yrs = age / H.YR, adult = false, i;
    if (L.hum) adult = yrs >= 18;
    else if (cell) adult = (L.gen || 1) >= 2;
    else {
      for (i = 0; i < vis.length; i++) if (isAd(st[vis[i]])) adult = true;
      /* kinds with no adult stage of their own (ducks, farmed fish…): finishing the last stage is adulthood */
      if (isAd(st[L.si]) || (L.natural && L.si >= st.length - 1)) adult = true;
    }
    return { id: e.id, k: e.k, g: e.g, hum: !!L.hum, cell: cell, adult: adult, age: age, yrs: yrs, S: Math.min(1, Math.pow(10, -num(L.lg))), pAll: num(L.pAll) > 0 ? Math.min(1, L.pAll) : 1,
      guards: cnt(L.guards), evn: cnt(L.ev && L.ev.n), gen: L.gen || 1, kids: cnt(L.kids), cause: (L.hum ? 'h:' : '') + String(L.cause || 'unk'), scope: scope || '', same: false };
  }

  M.init = function (host) {
    H = host; S = load(); cache = {};
    try {
      /* a player with an older record: what the collection already proves is unlocked quietly (no "new" badges) */
      if (isNew && (num(H.REC.n) > 0 || Object.keys(H.REC.seen || {}).length)) { evaluate({ life: null, st: M.stats() }); save(); }
      if (M.ui && M.ui.init) M.ui.init(H, M);
    } catch (e) { if (window.console) console.error(e); }
  };
  M.ready = function () { return !!S && M.ACH.length > 0; };
  /* call after REC has been updated for the life that just ended; returns the achievements unlocked by it */
  M.onLife = function (L, scope) {
    if (!S || !L || !L.e || typeof L.e.id !== 'string') return [];
    var c = lifeInfo(L, scope);
    c.same = !!S.last && S.last === c.id; S.last = c.id;
    if (c.scope) S.scopes[c.scope] = (S.scopes[c.scope] || 0) + 1;
    S.causes[c.cause] = (S.causes[c.cause] || 0) + 1;
    S.guards += c.guards;
    if (!S.age || c.age > S.age.s) S.age = { s: c.age, id: c.id };
    if (!S.rare || c.pAll < S.rare.p) S.rare = { p: c.pAll, id: c.id };
    if (!S.narrow || c.S < S.narrow.S) S.narrow = { S: c.S, id: c.id };
    if (c.kids >= 1 && (!S.kids || c.kids > S.kids.n)) S.kids = { n: c.kids, id: c.id };
    var got = evaluate({ life: c, st: M.stats() });
    save();
    return got;
  };
  /* a small shelf for other modules (game/events-*.js): M.X(name) reads, M.X(name, value) writes and saves. Plain JSON only; readers must check what they read */
  M.X = function (k, v) { if (!S) return undefined; if (arguments.length < 2) return S.x[k]; S.x[k] = v; save(); return v; };
  M.done = function (id) { return !!(S && S.ach[id]); };
  M.count = function () { var d = 0; M.ACH.forEach(function (a) { if (S && S.ach[a.id]) d++; }); return { done: d, total: M.ACH.length }; };
  /* the unfinished achievement that is closest to done (those with a progress number first) */
  M.nextGoal = function () {
    var c = { life: null, st: M.stats() }, best = null, br = -2;
    M.ACH.forEach(function (a) {
      if (S.ach[a.id]) return;
      var p = null;
      try { p = a.p ? a.p(c) : null; } catch (e) { p = null; }
      var r = p && p[1] > 0 ? p[0] / p[1] : -1;
      if (r > br) { br = r; best = { a: a, p: p }; }
    });
    return best;
  };
  M.progress = function (a) { try { return a.p ? a.p({ life: null, st: M.stats() }) : null; } catch (e) { return null; } };
  /* the "records" list: [{ l: [ja, en], v: value text, s: small text }] */
  M.records = function () {
    var R = H.REC, st = M.stats(), out = [], seen = R.seen || {}, top = null, ja = H.JA;
    function nm(id) { return id && H.EBY[id] ? H.T(H.EBY[id].n) : ''; }
    function row(l, v, s) { out.push({ l: l, v: v, s: s || '' }); }
    function same(a, b) { return Math.abs(a - b) <= Math.abs(b) * 1e-6; }
    row(['転生した回数', 'Rebirths'], H.fmtInt(st.n) + (ja ? '回' : ''));
    row(['図鑑', 'Collection'], st.zk + ' / ' + st.zkTotal);
    if (S.age) row(['いちばん長い一生', 'Longest life'], H.dur(S.age.s), nm(S.age.id));
    if (st.n && st.rare < 1) row(['いちばん珍しい転生', 'Rarest rebirth'], H.prob(st.rare), S.rare && same(S.rare.p, st.rare) ? nm(S.rare.id) : '');
    if (st.n && st.narrow < 0.5) row(['いちばん細い生き残り', 'Narrowest survival'], H.prob(st.narrow), S.narrow && same(S.narrow.S, st.narrow) ? nm(S.narrow.id) : '');
    if (S.kids) row(['いちばん多く残した子', 'Most offspring'], H.kidsCount(S.kids.n), nm(S.kids.id));
    Object.keys(seen).forEach(function (id) { if (H.EBY[id] && (!top || seen[id] > seen[top])) top = id; });
    if (top) row(['いちばん多く生まれた生き物', 'Born most often as'], nm(top), '×' + H.fmtInt(seen[top]));
    row(['見た死因', 'Causes of death seen'], st.causes + ' / ' + st.causesTotal);
    row(['身を守りきった回数（通算）', 'Times you guarded yourself'], H.fmtInt(st.guards));
    return out;
  };
  /* for the automated check (tools/check.js) */
  M.debug = function () {
    var raw = null; try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = null; }
    return { ready: M.ready(), done: S ? Object.keys(S.ach) : [], total: M.ACH.length, saved: raw ? String(raw).length : 0, stats: S ? M.stats() : null };
  };
  M.renderTitle = function () { if (S && M.ui && M.ui.title) M.ui.title(); };
  M.renderResult = function (list) { if (S && M.ui && M.ui.result) M.ui.result(list || []); };
})();
