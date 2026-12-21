/* 生まれる確率：一生のなかの演出（段階が変わるとき・最期）。画面にかさねて描くだけで、確率・生存率・死因には触らない。
   段階が変わる：生き物がふくらみ、色つきの波紋と火花が広がり、「前の段階を生き延びた割合」が下に出る（出典は表の生存率そのもの）。
   最期：たましいの粒が昇り、「最期：…」の一言が出る（そのあと2秒で結果画面）。動きを減らす設定のときは、波紋・火花・粒を出さず、文字だけ。 */
(function () {
  var F = window.RO_FX, TAU = Math.PI * 2, H = null, hsh = F.hsh, sm = F.sm, rgba = F.rgba;
  F.inits.push(function (h) { H = h; });
  function st(L) { return L.fx2 || (L.fx2 = { si: L.si, t0: -99, d0: -99, cap: '', ct: '' }); }
  /* 一生の始まり：いまの段階の番号を覚え、環境音を始める */
  F.def('life', function (L) { var f = st(L); f.si = L.si; if (F.snd.amb) F.snd.amb(H.envOf(L)); }, null);
  F.def('stage', function (L) {
    var f = st(L), ps = L.stages[f.si], S;
    f.si = L.si; f.t0 = H.clock(); f.cap = '';
    if (ps && !L.hum) {
      S = ps.loop ? Math.pow(ps.S, ps.loop) : ps.S;
      if (S > 0 && S < 0.995) f.cap = (H.JA ? '前の段階を生き延びた割合：' : 'Survived the last stage: ') + H.prob(S);
    }
    if (F.snd.stage) F.snd.stage(L.si);
    if (F.snd.amb) F.snd.amb(H.envOf(L));
  }, null);
  /* 生き物の拡大率（段階が変わった直後に少しふくらむ） */
  F.def('pop', function (L, t) {
    var f = L.fx2, a;
    if (!f || H.reduced) return 1;
    a = t - f.t0;
    return a >= 0 && a < 0.6 ? 1 + 0.13 * Math.sin(Math.PI * a / 0.6) : 1;
  }, 1);
  F.def('dead', function (L) {
    var f = st(L);
    /* 段階変化直後に死んだとき、前の段階の演出が最期と重ならないように打ち切る */
    f.t0 = -99; f.cap = '';
    f.d0 = H.clock(); f.ct = (H.JA ? '最期：' : 'End: ') + H.cause(L);
    if (F.snd.soul) F.snd.soul();
    if (F.snd.amb) F.snd.amb(null);
  }, null);

  function label(c, txt, x, y, al, size, maxW) {
    var fs = size, w;
    if (!txt || al <= 0) return;
    c.font = '800 ' + fs + 'px ' + H.font;
    if (maxW > 0) {
      w = c.measureText(txt).width;
      if (w > maxW) {
        fs = Math.max(10, Math.floor(size * maxW / w));
        c.font = '800 ' + fs + 'px ' + H.font;
      }
    }
    c.globalAlpha = al; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 4;
    c.strokeStyle = 'rgba(6,10,20,0.75)';
    if (maxW > 0) { c.strokeText(txt, x, y, maxW); c.fillStyle = '#f1f4fb'; c.fillText(txt, x, y, maxW); }
    else { c.strokeText(txt, x, y); c.fillStyle = '#f1f4fb'; c.fillText(txt, x, y); }
    c.globalAlpha = 1;
  }
  /* render() の最後に。c は論理座標に合わせてある */
  F.def('draw', function (c, t, L) {
    var f = L.fx2, ar, cx, cy, col, mw, a, k, i, e1, an, dd, px, py, rr, d, life, rise;
    if (!f) return;
    ar = H.area(); cx = ar.cx; cy = ar.cy; col = L.e.col || '#8ff0c8'; mw = Math.min(320, Math.max(40, cx * 2 - 24));
    c.save();
    a = t - f.t0;
    if (a >= 0 && a < 3.4) {
      if (!H.reduced) {
        for (i = 0; i < 2; i++) {
          k = (a - i * 0.16) / 1.0; if (k <= 0 || k >= 1) continue;
          e1 = 1 - Math.pow(1 - k, 3);
          c.strokeStyle = rgba(col, 0.6 * (1 - k)); c.lineWidth = 0.8 + 3.2 * (1 - k);
          c.beginPath(); c.arc(cx, cy, 20 + (i ? 120 : 170) * e1, 0, TAU); c.stroke();
        }
        k = a / 1.2;
        if (k < 1) {
          e1 = 1 - Math.pow(1 - k, 2); c.fillStyle = rgba(col, 0.9 * (1 - k)); c.beginPath();
          for (i = 0; i < 14; i++) {
            an = i / 14 * TAU + hsh(i, 1) * 0.5; dd = (26 + 110 * e1) * (0.65 + 0.5 * hsh(i, 2)); px = cx + Math.cos(an) * dd; py = cy + Math.sin(an) * dd; rr = 2.6 * (1 - k) + 0.4;
            c.moveTo(px + rr, py); c.arc(px, py, rr, 0, TAU);
          }
          c.fill();
        }
      }
      if (f.cap) label(c, f.cap, cx, ar.bottom - 46 + (1 - Math.min(1, a / 0.4)) * 6, sm(0, 0.25, a) * (1 - sm(2.6, 3.2, a)), 12.5, mw);
    }
    if (!L.alive && f.d0 > -90) {
      d = t - f.d0; life = Math.min(1, d / 1.9); rise = 1 - Math.pow(1 - life, 2.2);
      if (!H.reduced) {
        for (i = 0; i < 24; i++) {
          k = hsh(i, 3);
          c.globalAlpha = (1 - life) * (0.35 + 0.5 * k) * sm(0, 0.15, d - k * 0.3);
          c.fillStyle = i % 3 ? col : '#ffffff'; c.beginPath();
          c.arc(cx + (hsh(i, 4) - 0.5) * 46 + Math.sin(d * 2 + i) * (6 + 10 * k), cy + 6 - rise * (50 + 190 * k), 1.3 + 2.4 * hsh(i, 5), 0, TAU); c.fill();
        }
        c.globalAlpha = 1;
      }
      label(c, f.ct, cx, cy + 96, sm(0.45, 1, d) * (1 - sm(1.85, 2, d)), 15, mw);
    }
    c.restore();
  }, null);
  /* 自動チェック用：段階の波紋と最期を、決まった時刻で描いてみる */
  F.test = F.test || {};
  F.test.life = function (c, L, t) { F.draw(c, t, L); };
})();
