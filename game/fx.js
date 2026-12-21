/* 生まれる確率：演出の刷新（2026-12-10 から。大きな変更・第3段）。見せ方だけで、確率・生存率・死因・乱数（rnd）には触らない（simulate は変わらない）。
   ファイル：fx.js（窓口と、当選・結果画面の文字の順次表示）、fx-css.js（見た目）、fx-dive.js（転生の降下：地球→すみか→生き物）、fx-life.js（段階の切りかわり・最期）、fx-sound.js（効果音・環境音）。
   index.html の fxCall から使う窓口（例外が1回でも出たら演出は止まり、ゲームはそのまま続く）：
     init(host)　reset()　dive(b, done)→true|false　backEnv(e)　revealed(e)　life(L)　pause(on)　sound(on)　stage(L)　pop(L, t)　draw(c, t, L, 範囲)　dead(L)　result(L, o) */
(function () {
  var F = window.RO_FX = { inits: [], stops: [], snd: {}, quick: 0 }, H = null, off = false, bg = null;
  F.fail = function (e) {
    off = true; if (window.console) console.error(e);
    try { finishCount(lifeEl); } catch (err) { /* already failing */ }
    F.stops.forEach(function (f) { try { f(); } catch (err) { /* already failing */ } });
  };
  F.def = function (name, fn, dflt) {
    F[name] = function () {
      if (off || !H) return dflt;
      try { return fn.apply(null, arguments); } catch (e) { F.fail(e); return dflt; }
    };
  };
  F.css = function (txt) { if (typeof document === 'undefined') return; var s = document.createElement('style'); s.textContent = txt; document.head.appendChild(s); };
  F.init = function (host) { try { H = host; F.inits.forEach(function (f) { f(host); }); } catch (e) { F.fail(e); } };
  /* 小さな道具：番号から決まるばらつき・なめらかな段・行き過ぎて戻る動き・色（#rrggbb）の透明度つき表記 */
  F.hsh = function (i, s) { var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  F.sm = function (a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  F.back = function (x) { x = Math.min(1, Math.max(0, x)); return 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); };
  F.rgba = function (hex, a) {
    var h = String(hex || '#9fe8c8').replace('#', ''), n;
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    n = parseInt(h, 16); if (isNaN(n)) n = 0x9fe8c8;
    return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a.toFixed(3) + ')';
  };
  /* 生き物が生まれる最初のすみか。降下の演出のあと、当選の画面の背景もこのすみかにする */
  F.envKey = function (e) { return (e && ((e.st && e.st[0] && e.st[0].env) || e.env)) || 'sea'; };
  F.setBg = function (e) { bg = F.envKey(e); };
  var lifeEl = null;
  function stopCount(el) {
    var r;
    if (!el) return;
    el._fx = (el._fx || 0) + 1;
    if (el._fxT) { clearTimeout(el._fxT); el._fxT = null; }
    if (el._fxR != null) {
      r = el._fxR; el._fxR = null;
      if (typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(r);
    }
    el._fxTxt = null; el._fxLast = null;
    if (el === lifeEl) lifeEl = null;
  }
  function finishCount(el) {
    if (!el) return;
    if (el._fxTxt != null && el.textContent === el._fxLast) el.textContent = el._fxTxt;
    stopCount(el);
  }
  F.def('reset', function () { bg = null; stopCount(lifeEl); F.stops.forEach(function (f) { f(); }); }, null);
  F.def('backEnv', function (e) { return bg && e ? bg : null; }, null);

  function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  F.def('revealed', function (e) {
    var box = document.getElementById('reveal');
    if (e && !bg) F.setBg(e);
    if (!box || H.reduced) return;
    box.style.setProperty('--fxc', (e && e.col) || '#8ff0c8'); restart(box, 'fxs');
  }, null);

  /* 数字がひとつだけの文字列（3.2年・12日・1,234 yr）は 0 から数え上げる。途中で次の画面になっても、ほかの文字は壊さない */
  function countUp(el, ms) {
    var txt, m, v, dec, comma, t0, tok;
    if (!el) { stopCount(lifeEl); return; }
    if (lifeEl && lifeEl !== el) stopCount(lifeEl);
    stopCount(el);
    txt = el.textContent; m = /^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/.exec(txt);
    if (!m) return;
    v = parseFloat(m[2].replace(/,/g, '')); dec = (m[2].split('.')[1] || '').length; comma = m[2].indexOf(',') >= 0;
    if (!(v > 0) || typeof window.requestAnimationFrame !== 'function' || typeof performance === 'undefined' || typeof performance.now !== 'function') return;
    tok = el._fx; lifeEl = el; el._fxTxt = txt; t0 = performance.now();
    function fmt(x) { var p = x.toFixed(dec).split('.'); if (comma) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.'); }
    function put(u) {
      var out;
      if (el._fx !== tok) return;
      out = u < 1 ? m[1] + fmt(v * (1 - Math.pow(1 - u, 3))) + m[3] : txt;
      el._fxLast = out; el.textContent = out;
      if (u >= 1) stopCount(el);
    }
    function step(now) {
      if (el._fx !== tok) return;
      el._fxR = null;
      var u = Math.max(0, Math.min(1, (now - t0) / ms));
      put(u);
      if (u < 1 && el._fx === tok) el._fxR = window.requestAnimationFrame(step);
    }
    el._fxT = setTimeout(function () { put(1); }, ms + 250);
    put(0);
    el._fxR = window.requestAnimationFrame(step);
  }
  /* 結果画面：枠が入り、行が順に出て、生きた時間が数え上がる。o は { newKind, rare, ach }（音の選び方に使う） */
  F.def('result', function (L, o) {
    var box = document.getElementById('result'), rows, i;
    if (box && !H.reduced) {
      rows = box.querySelectorAll('#resFacts > div');
      for (i = 0; i < rows.length; i++) rows[i].style.setProperty('--i', Math.min(i, 12));
      restart(box, 'fxr'); countUp(document.getElementById('resLife'), 900);
    } else {
      stopCount(lifeEl);
    }
    if (F.snd.result) F.snd.result(o || {});
  }, null);
})();
