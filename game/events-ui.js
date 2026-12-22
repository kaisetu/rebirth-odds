/* 生まれる確率：一生の出来事の動きと画面（2026-12-09 から。大きな変更・第2段）。表は events*.js、演出は events-fx.js、実績は events-ach.js。
   index.html から使う窓口（失敗してもゲームは続く。1回でも例外が出たら出来事は止まる）：
     init(host)             … boot で1回。host は index.html の evCall('init', …) にある
     tick(L, dt)            … 毎フレーム、stepLife のあとに。段階が変わったら出来事を予約し、進み具合が来たら短い文と演出で知らせる
     draw(ctx, t, L, 範囲)  … render() で、危険を描いたあとに。演出と「守りきった」の一言を重ねる
     end(L)                 … 一生が終わったとき（finishLife）。最期を物語に足し、出会った出来事を inochikuji.meta に数える
     renderResult(L)        … 結果画面で、「この一生の物語」を並べる（events-story.js）
     holdText(L)            … 長押しボタンの名前（生き物ごと。なければ null）
   出来事は見せ方だけ：stepLife の死亡の抽選（rnd）には触らない。出来事の乱数は Math.random で、simulate の結果は変わらない。
   L.ev に、この一生の出来事の状態と物語（story）を持つ。物語の行：{ t: 年齢（秒）, k: 種類, x: 文, p: 残す優先度 }。 */
(function () {
  var V = window.RO_EV, H = null, off = false;
  var CD = 6.5, MAXL = 26, FXD = 3.4;
  var GEN = [2, 5, 10, 25, 50, 100, 250, 500, 1000, 5000], LOOP = [2, 3, 5, 10, 20, 50];
  function ok(fn, dflt) {
    return function () {
      if (off || !H) return dflt;
      try { return fn.apply(null, arguments); } catch (e) { off = true; if (window.console) console.error(e); return dflt; }
    };
  }
  function el(tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; }

  /* events met so far: { id: times } kept on the shared shelf of game/meta.js (inochikuji.meta); in memory when that is not there */
  function seenAll() {
    var M = window.RO_META, s = null;
    try { s = M && M.X ? M.X('ev') : null; } catch (e) { s = null; }
    return s && typeof s === 'object' && !Array.isArray(s) ? s : (V.mem = V.mem || {});
  }
  V.counts = function () {
    var s = seenAll(), n = 0, c = {};
    Object.keys(s).forEach(function (id) { var r = V.by[id]; if (r && s[id] > 0) { n++; c[r.c] = (c[r.c] || 0) + 1; } });
    return { n: n, total: V.list.length, c: c };
  };

  function start(L) {
    var ev = L.ev = { key: '', si: L.si, gen: 1, loop: 0, q: [], used: {}, fired: [], n: 0, last: -99, fx: [], story: [], g: 0, d: 0, gn: 0, kt: 1, cap: null, ended: 0 };
    ev.story.push({ t: 0, k: 'born', x: H.born(L), p: 9 });
    return ev;
  }
  function add(L, k, x, p) { L.ev.story.push({ t: L.age, k: k, x: x, p: p }); }
  function eggish(L) { var s = L.stages[L.si]; return !L.hum && (s.off === 'egg' || s.off === 'seed' || s.off === 'spore'); }

  /* one event for this stage: the habitat's list, minus what this life has had, filtered by kind, stage and (humans) age; ones you have not met yet are likelier */
  function pick(L) {
    var ev = L.ev, s = L.stages[L.si], en = H.envOf(L), egg = eggish(L), age = L.hum ? s.a0 : -1, seen = seenAll(), tot = 0, c = [], x, i;
    V.list.forEach(function (r) {
      if (r.env !== en || ev.used[r.id]) return;
      if (r.k && r.k.split(' ').indexOf(L.e.k) < 0) return;
      if ((r.e === 0 && egg) || (r.e === 1 && !egg)) return;
      if (r.ag ? (!L.hum || age < r.ag[0] || age >= r.ag[1]) : L.hum) return;
      var w = (r.w || 1) * (seen[r.id] > 0 ? 1 : 2.5); tot += w; c.push([r, w]);
    });
    if (!c.length) return null;
    x = Math.random() * tot; i = 0;
    while (i < c.length - 1 && (x -= c[i][1]) > 0) i++;
    return c[i][0];
  }
  /* on entering a stage (or the next turn of a loop or division): maybe plan one or two events, each at a point of the stage's progress */
  function plan(L) {
    var ev = L.ev, s = L.stages[L.si], g = s.g || 3, loopy = !!(s.loop || s.end === 'div'), n = 1, i, r;
    ev.q = [];
    if (ev.n >= MAXL) return;
    if (Math.random() > (L.hum ? 0.6 : loopy ? 0.38 : Math.min(0.9, 0.22 + g * 0.07))) return;
    if (!loopy && g >= 8 && Math.random() < 0.35) n = 2;
    for (i = 0; i < n; i++) { r = pick(L); if (!r) break; ev.used[r.id] = 1; ev.q.push({ at: 0.2 + Math.random() * 0.6, r: r }); }
    ev.q.sort(function (a, b) { return a.at - b.at; });
  }
  function moved(L, ev, key) {
    var s = L.stages[L.si], first = ev.key === '';
    ev.key = key;
    if (!first) {
      if (L.si !== ev.si) add(L, 'stage', H.JA ? '「' + H.T(s.n) + '」になった' : 'Now: ' + H.T(s.n), 6);
      else if (L.gen !== ev.gen && GEN.indexOf(L.gen) >= 0) add(L, 'div', H.JA ? '分裂して、' + L.gen + '世代目になった' : 'Divided: generation ' + L.gen, 5);
      else if (L.loopN !== ev.loop && LOOP.indexOf(L.loopN + 1) >= 0) add(L, 'loop', H.JA ? '「' + H.T(s.n) + '」の' + (L.loopN + 1) + '年目に入った' : H.T(s.n) + ': year ' + (L.loopN + 1), 5);
    }
    ev.si = L.si; ev.gen = L.gen; ev.loop = L.loopN;
    plan(L);
  }
  function threatNear(L) { var i, th; for (i = 0; i < L.threats.length; i++) { th = L.threats[i]; if (!th.deco && th.st === 'come') return true; } return false; }
  function fire(L, ev, r) {
    var now = H.clock();
    ev.last = now; ev.n++; ev.fired.push(r.id);
    H.banner('◇ ' + H.T(r.t), 2.8);
    ev.fx.push({ id: V.fx[r.fx] ? r.fx : 'spark', t0: now, d: FXD });
    add(L, 'ev', H.T(r.t), 4);
  }
  function holdOf(L) { var e = L.e; return V.hold[e.id] || V.hold[e.k + '.' + e.g] || V.hold[e.k] || null; }
  /* a danger came close and went away while you were holding: say how, under the creature, and keep it in the story */
  function guarded(L, ev, th) {
    var hd = holdOf(L), w = V.warn[th.kind] || V.warn.x, verb = hd ? H.T([hd[2], hd[3]]) : '';
    var cap = H.JA ? (verb ? verb + 'やり過ごした' : 'うまくやり過ごした') : (verb ? 'You ' + verb + ' and it passed' : 'You held out and it passed');
    ev.cap = { x: cap, t0: H.clock() };
    if (++ev.gn <= 12) add(L, 'guard', H.T(w) + (H.JA ? '。' : '. ') + cap, 3);
  }
  function watch(L, ev) {
    var i, th, kn = Math.floor(L.kids);
    for (i = 0; i < L.threats.length; i++) {
      th = L.threats[i];
      if (th.st !== 'leave' || th.deco || th.evSeen) continue;
      th.evSeen = true;
      if (L.guards > ev.g) { ev.g++; guarded(L, ev, th); } else if (L.dodges > ev.d) ev.d++;
    }
    if (kn >= ev.kt && L.stages[L.si].end !== 'div') { add(L, 'kids', (H.JA ? '子を残した：' : 'Offspring: ') + H.kidsCount(kn), 5); while (ev.kt <= kn) ev.kt *= 10; }
  }

  V.ok = ok; V.el = el; V.host = function () { return H; };
  V.init = function (host) {
    if (H) return;
    try { H = host; (V.inits || []).forEach(function (f) { f(host); }); } catch (e) { off = true; if (window.console) console.error(e); }
  };
  V.tick = ok(function (L) {
    if (!L || !L.alive) return;
    var ev = L.ev || start(L), key = L.si + ':' + L.loopN + ':' + L.gen, i, r;
    if (key !== ev.key) moved(L, ev, key);
    if (ev.q.length && !L.dying && H.clock() - ev.last >= CD && !H.busy() && !threatNear(L)) {
      for (i = 0; i < ev.q.length; i++) if (L.prog >= ev.q[i].at) { r = ev.q[i].r; ev.q.splice(i, 1); fire(L, ev, r); break; }
    }
    watch(L, ev);
  });
  V.draw = ok(function (c, t, L, R) {
    var ev = L && L.ev, now, i, f, p, k, a, ct, mw;
    if (!ev) return;
    now = H.clock();
    for (i = ev.fx.length - 1; i >= 0; i--) {
      f = ev.fx[i]; p = (now - f.t0) / f.d;
      /* a broken entry (NaN progress, unknown fx name) must not throw and stop events for the session */
      if (!(p >= 0) || p >= 1 || typeof V.fx[f.id] !== 'function') { ev.fx.splice(i, 1); continue; }
      k = Math.min(1, p * 4, (1 - p) * 2.5); k = k * k * (3 - 2 * k);
      c.save(); try { V.fx[f.id](c, k, H.reduced ? 0 : now, R, p); } finally { c.restore(); }
    }
    if (ev.cap) {
      a = (now - ev.cap.t0) / 2.3;
      if (!(a >= 0) || a >= 1) ev.cap = null;
      else {
        ct = H.center(); c.save();
        c.globalAlpha = Math.min(1, a * 8, (1 - a) * 2.5); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 13px ' + H.font;
        c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = 'rgba(6,10,20,0.78)'; c.fillStyle = '#d4eeff';
        mw = Math.min(330, Math.max(40, (R && R.w > 0 ? R.w : 354) - 24));
        c.strokeText(ev.cap.x, ct.x, ct.y + 76 - a * 6, mw); c.fillText(ev.cap.x, ct.x, ct.y + 76 - a * 6, mw);
        c.restore();
      }
    }
  });
  V.end = ok(function (L) {
    var ev = L.ev || start(L), s, M;
    if (ev.ended) return; /* once per life: a second call must not recount events */
    ev.ended = 1;
    s = seenAll(); M = window.RO_META;
    add(L, 'end', (H.JA ? '最期：' : 'End: ') + H.cause(L), 9);
    if (!ev.fired.length) return;
    ev.fired.forEach(function (id) { s[id] = (s[id] > 0 ? s[id] : 0) + 1; });
    try { if (M && M.X) M.X('ev', s); } catch (e) { /* kept in memory */ }
  });
  V.holdText = ok(function (L) {
    var h = L && !L.hum ? holdOf(L) : null;
    return h ? H.T([h[0], h[1]]) : null;
  }, null);
  /* for the automated check (tools/check.js): show one event right now */
  V.force = ok(function (L) { var r = L && L.ev ? pick(L) : null; if (!r) return false; L.ev.used[r.id] = 1; fire(L, L.ev, r); return true; }, false);
  V.debug = function (L) {
    var ev = L && L.ev, s = null;
    try { s = V.counts(); } catch (e) { s = null; }
    return { off: off, ready: !!H, events: V.list.length, n: ev ? ev.n : 0, story: ev ? ev.story.length : 0, fx: ev ? ev.fx.length : 0, cap: !!(ev && ev.cap), fired: ev ? ev.fired.slice() : [], seen: s, box: (function () { var b = document.getElementById('resStory'); return !!b && !b.hidden; })() };
  };
})();
