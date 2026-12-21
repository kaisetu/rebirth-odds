/* 生まれる確率：転生の降下の演出（地球 → すみか → 生き物）。くじが終わってから当選の画面が出るまでの約2.4秒（4回めからは約1.5秒）。
   くじの画面（#lottery）に全画面の canvas（#fxDive）をかさねて描く：宇宙に浮かぶ地球 → 雲の中へ落ちていく → 雲を突き抜けるとすみか → 光の中から生き物が現れる。
   すみかの背景は下のゲームの canvas に index.html が描く（backEnv）ので、ここでは雲の層に穴をあけて見せる。タップか Enter・Space キーで飛ばせる。
   動きを減らす設定のときは出さない（すぐ当選の画面）。確率にはかかわらない。 */
(function () {
  var F = window.RO_FX, TAU = Math.PI * 2, H = null, run = null, hsh = F.hsh, sm = F.sm, rgba = F.rgba;
  F.inits.push(function (h) { H = h; });
  /* 大陸（経度, 緯度, 角度の大きさ, 色） */
  var LAND = [[-0.6, 0.35, 0.34, '#4f9a55'], [0.1, 0.5, 0.22, '#79a95a'], [0.8, 0.05, 0.3, '#8fae62'], [-0.1, -0.4, 0.28, '#c4b27c'], [1.5, -0.45, 0.2, '#5b9a58'], [-1.7, -0.1, 0.26, '#6aa65a'], [2.4, 0.4, 0.22, '#7db05f']];

  function planet(g, cx, cy, R, rot) {
    var i, b, lon, cb, la, vis, x, y, a, og, sh;
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
    og = g.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.05, cx, cy, R);
    og.addColorStop(0, '#3d95d6'); og.addColorStop(0.7, '#1b66a8'); og.addColorStop(1, '#0b2f5a');
    g.fillStyle = og; g.fillRect(cx - R, cy - R, R * 2, R * 2);
    for (i = 0; i < LAND.length; i++) {
      b = LAND[i]; lon = b[0] + rot; cb = Math.cos(b[1]); vis = Math.cos(lon) * cb;
      if (vis < 0.03) continue;
      g.fillStyle = b[3]; g.beginPath();
      g.ellipse(cx + R * cb * Math.sin(lon), cy - R * Math.sin(b[1]), R * b[2] * Math.max(0.22, vis), R * b[2], 0, 0, TAU); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath();
    for (i = 0; i < 16; i++) {
      lon = hsh(i, 4) * TAU + rot * 1.4; la = (hsh(i, 5) - 0.5) * 2.2; cb = Math.cos(la); vis = Math.cos(lon) * cb;
      if (vis < 0.03) continue;
      a = (0.09 + 0.12 * hsh(i, 6)) * R; x = cx + R * cb * Math.sin(lon); y = cy - R * Math.sin(la);
      g.moveTo(x + a * 1.8 * Math.max(0.22, vis), y); g.ellipse(x, y, a * 1.8 * Math.max(0.22, vis), a * 0.7, 0, 0, TAU);
    }
    g.fill();
    sh = g.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R * 1.02);
    sh.addColorStop(0, 'rgba(255,255,255,0.16)'); sh.addColorStop(0.55, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,8,24,0.62)');
    g.fillStyle = sh; g.fillRect(cx - R, cy - R, R * 2, R * 2);
    g.restore();
  }

  /* 1コマ。u は 0〜1（0〜0.3 宇宙の地球、0.3〜0.62 雲へ落ちる、0.58〜0.8 突き抜けてすみか、0.7〜 生き物が現れる、0.94〜 当選の画面へとけ込む） */
  function scene(g, W, Hh, e, u, tt, sc) {
    var cx = W / 2, cy = Hh * 0.46, m = Math.min(W, Hh), dg = Math.hypot(W, Hh), i, a, d1, d2, x, y, sp, sa, z, r0, R, at, sk, hz, fl, hr, hg;
    g.setTransform(sc || 1, 0, 0, sc || 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, Hh);
    sp = g.createLinearGradient(0, 0, 0, Hh); sp.addColorStop(0, '#02040c'); sp.addColorStop(1, '#0a1630');
    g.fillStyle = sp; g.fillRect(0, 0, W, Hh);
    sa = 1 - sm(0.3, 0.58, u);
    if (sa > 0.01) {
      g.fillStyle = '#fff';
      for (i = 0; i < 70; i++) { g.globalAlpha = sa * (0.2 + 0.5 * (0.5 + 0.5 * Math.sin(tt * 2 + i * 1.7))) * (0.4 + hsh(i, 3)); g.fillRect(hsh(i, 1) * W, hsh(i, 2) * Hh, 1.5, 1.5); }
      g.globalAlpha = 1;
    }
    z = sm(0.26, 0.64, u); r0 = m * (0.25 + 0.03 * Math.min(1, u / 0.3)); R = r0 * Math.exp(z * Math.log(dg * 2.4 / r0));
    if (u < 0.8) {
      if (R < dg) {
        at = g.createRadialGradient(cx, cy, R * 0.97, cx, cy, R * 1.13); at.addColorStop(0, 'rgba(130,200,255,0.55)'); at.addColorStop(1, 'rgba(130,200,255,0)');
        g.fillStyle = at; g.beginPath(); g.arc(cx, cy, R * 1.13, 0, TAU); g.fill();
      }
      planet(g, cx, cy, R, tt * 0.35 + 0.7);
    }
    /* 落ちていく速さの線 */
    sk = sm(0.3, 0.5, u) * (1 - sm(0.62, 0.74, u));
    if (sk > 0.01) {
      g.strokeStyle = 'rgba(200,230,255,' + (0.35 * sk).toFixed(3) + ')'; g.lineWidth = 1.4; g.beginPath();
      for (i = 0; i < 34; i++) {
        a = hsh(i, 7) * TAU; d1 = (0.12 + 0.55 * hsh(i, 8)) * dg * 0.5 * (1 + 0.8 * sk); d2 = d1 + dg * 0.18 * sk * (0.5 + hsh(i, 9));
        g.moveTo(cx + Math.cos(a) * d1, cy + Math.sin(a) * d1); g.lineTo(cx + Math.cos(a) * d2, cy + Math.sin(a) * d2);
      }
      g.stroke();
    }
    /* 雲を突き抜ける：白い光と、中心から広がる穴（下のゲームの canvas に描かれたすみかが見える） */
    hz = sm(0.58, 0.8, u);
    if (hz > 0) {
      fl = Math.sin(Math.PI * sm(0.56, 0.72, u)) * 0.55;
      if (fl > 0.01) { g.fillStyle = 'rgba(255,255,255,' + fl.toFixed(3) + ')'; g.fillRect(0, 0, W, Hh); }
      hr = hz * dg * 1.5 + 4;
      g.globalCompositeOperation = 'destination-out';
      hg = g.createRadialGradient(cx, cy, hr * 0.35, cx, cy, hr); hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = hg; g.fillRect(0, 0, W, Hh);
      g.globalCompositeOperation = 'source-over';
    }
    /* すみかの名前 */
    a = sm(0.6, 0.7, u) * (1 - sm(0.9, 0.96, u));
    if (a > 0.01 && e && e.hab) {
      g.font = '800 ' + Math.round(m * 0.05) + 'px ' + H.font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      g.globalAlpha = a; g.lineWidth = 5; g.strokeStyle = 'rgba(6,10,20,0.7)'; g.strokeText('◎ ' + H.T(e.hab), cx, Hh * 0.74);
      g.fillStyle = '#f1f4fb'; g.fillText('◎ ' + H.T(e.hab), cx, Hh * 0.74); g.globalAlpha = 1;
    }
    /* 生き物が光の中から現れる */
    a = sm(0.7, 0.78, u);
    if (a > 0) {
      var Rc = m * 0.21 * Math.max(0.01, F.back((u - 0.7) / 0.22)), col = (e && e.col) || '#9fe8c8', E2 = H.ENV[F.envKey(e)] || H.ENV.sea, rp = Math.min(1, (u - 0.72) / 0.28), dgr, bl;
      g.globalCompositeOperation = 'lighter';
      bl = g.createRadialGradient(cx, cy, 0, cx, cy, Rc * 2.6); bl.addColorStop(0, rgba(col, 0.5 * a)); bl.addColorStop(1, rgba(col, 0));
      g.fillStyle = bl; g.beginPath(); g.arc(cx, cy, Rc * 2.6, 0, TAU); g.fill();
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = a;
      dgr = g.createRadialGradient(cx, cy - Rc * 0.1, Rc * 0.08, cx, cy, Rc); dgr.addColorStop(0, E2.g[0]); dgr.addColorStop(1, E2.g[2]);
      g.fillStyle = dgr; g.beginPath(); g.arc(cx, cy, Rc, 0, TAU); g.fill();
      g.save(); g.translate(cx, cy + Rc * 0.02); H.creature(g, e, Rc, tt); g.restore();
      if (rp > 0) { g.strokeStyle = rgba(col, 0.6 * (1 - rp)); g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, Rc * (1.1 + 0.9 * rp), 0, TAU); g.stroke(); }
      g.globalAlpha = 1;
    }
  }

  function fire(r) { try { r.done(); } catch (e) { if (window.console) console.error(e); } }
  /* 片づける。call が true で、まだ当選の画面を呼んでいなければ呼ぶ（stop() からは呼ばない） */
  function finish(call) {
    var r = run; if (!r) return; run = null;
    window.cancelAnimationFrame(r.raf); clearTimeout(r.timer);
    r.cv.removeEventListener('pointerdown', r.skip);
    window.removeEventListener('keydown', r.key, true);
    r.panel.classList.remove('fxrun');
    if (r.cv.parentNode) r.cv.parentNode.removeChild(r.cv);
    if (call && !r.called) { r.called = true; fire(r); }
  }
  function frame(now) {
    var r = run, u;
    if (!r) return;
    try {
      u = (now - r.t0) / (r.D * 1000);
      if (u >= 1) { finish(true); return; }
      u = Math.max(0, u);
      scene(r.g, r.W, r.H, r.e, u, now / 1000, r.sc);
      r.cv.style.opacity = (1 - sm(0.94, 1, u)).toFixed(3);
      if (!r.sounded && u > 0.74) { r.sounded = true; F.snd.emerge(); }
      if (!r.called && u >= 0.93) { r.called = true; r.panel.classList.remove('fxrun'); fire(r); }
      r.raf = window.requestAnimationFrame(frame);
    } catch (e) {
      F.fail(e);
      if (!r.called) { r.called = true; fire(r); }
    }
  }
  /* b = くじの結果。done は当選の画面を出す関数。始めたら true */
  F.def('dive', function (b, done) {
    var p, W, Hh, cv, g, r, dpr;
    if (run || H.reduced || !b || !b.e) return false;
    p = document.getElementById('lottery'); if (!p) return false;
    W = p.clientWidth; Hh = p.clientHeight; if (W < 60 || Hh < 60) return false;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv = document.createElement('canvas'); cv.id = 'fxDive'; cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); cv.setAttribute('aria-hidden', 'true');
    g = cv.getContext('2d'); if (!g) return false;
    F.setBg(b.e);
    r = run = { cv: cv, g: g, W: W, H: Hh, sc: dpr, e: b.e, panel: p, done: done, D: F.quick ? 0.3 : (H.plays() < 4 ? 2.4 : 1.5), t0: performance.now(), called: false, sounded: false, raf: 0 };
    p.classList.add('fxrun'); p.insertBefore(cv, p.firstChild);
    r.skip = function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); finish(true); };
    cv.addEventListener('pointerdown', r.skip);
    /* キーでも飛ばせる。index.html の keydown より先に capture で止める（降下中の
       Enter で当選画面を飛ばさない・ボタンも押さない）。repeat は飲み込むだけ */
    r.key = function (ev) {
      if (ev.isComposing || ev.keyCode === 229 || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      ev.preventDefault(); ev.stopPropagation();
      if (!ev.repeat) finish(true);
    };
    window.addEventListener('keydown', r.key, true);
    r.timer = setTimeout(function () { finish(true); }, r.D * 1000 + 800);
    r.raf = window.requestAnimationFrame(frame);
    F.snd.dive(r.D);
    return true;
  }, false);
  F.stops.push(function () { finish(false); });
  /* 自動チェック用：1コマを好きな canvas に描く */
  F.test = F.test || {};
  F.test.dive = function (g, W, Hh, e, u) { scene(g, W, Hh, e, u, 3.7); };
})();
