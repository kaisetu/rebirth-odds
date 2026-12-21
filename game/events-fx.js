/* 生まれる確率：一生の出来事の演出（画面にかさねて描く）。events.js の先頭にある「演出」の名前ごとに1つ。
   形：F.名前 = function (c, k, t, R, p) { … }
     c … キャンバスの文脈（ゲームの座標。保存と復元は呼ぶ側がする）　k … 強さ 0〜1（出て消えるときに自然に変わる）
     t … 時刻（秒。動きを減らす設定のときは 0 で止まる）　R … いま見えている範囲 { x, y, w, h }　p … 出来事の進み 0〜1
   軽さのため、丸・線・グラデーションだけで描き、位置は番号から決める（毎フレーム新しい配列を作らない）。 */
(function () {
  var _F = window.RO_EV.fx, F = Object.create(null), TAU = Math.PI * 2, n;
  function h(i, s) { var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
  function tint(c, R, col, a) { c.globalAlpha = a; c.fillStyle = col; c.fillRect(R.x, R.y, R.w, R.h); c.globalAlpha = 1; }
  function rgba(rgb, a) { return 'rgba(' + rgb + ',' + a.toFixed(3) + ')'; }

  F.rain = function (c, k, t, R) {
    var i, x, y;
    tint(c, R, '#0a1c3a', 0.16 * k);
    c.strokeStyle = rgba('205,228,255', 0.5 * k); c.lineWidth = 1.3; c.beginPath();
    for (i = 0; i < 46; i++) { x = R.x + h(i, 1) * R.w; y = R.y + (h(i, 2) * R.h + t * (460 + h(i, 3) * 260)) % R.h; c.moveTo(x, y); c.lineTo(x - 4, y + 15); }
    c.stroke();
  };
  F.storm = function (c, k, t, R) {
    var i, x, y, f = t * 0.8, ph = f - Math.floor(f);
    tint(c, R, '#050c1c', 0.3 * k);
    c.strokeStyle = rgba('205,228,255', 0.55 * k); c.lineWidth = 1.5; c.beginPath();
    for (i = 0; i < 70; i++) { x = R.x + h(i, 4) * R.w; y = R.y + (h(i, 5) * R.h + t * (620 + h(i, 6) * 300)) % R.h; c.moveTo(x, y); c.lineTo(x - 9, y + 20); }
    c.stroke();
    if (t > 0 && ph < 0.2 && h(Math.floor(f), 7) > 0.5) tint(c, R, '#eaf2ff', 100 * k * ph * ph * Math.pow(1 - ph * 5, 3));
  };
  F.current = function (c, k, t, R) {
    var i, sp, len, x, y;
    tint(c, R, '#cfe6ff', 0.05 * k);
    c.strokeStyle = rgba('225,240,255', 0.32 * k); c.lineWidth = 1.6; c.beginPath();
    for (i = 0; i < 22; i++) { sp = 140 + h(i, 8) * 160; len = 30 + h(i, 9) * 60; x = R.x - 60 + (h(i, 10) * (R.w + 120) + t * sp) % (R.w + 120); y = R.y + h(i, 11) * R.h; c.moveTo(x, y); c.lineTo(x + len, y + Math.sin(x * 0.02 + i) * 4); }
    c.stroke();
  };
  F.wind = function (c, k, t, R) {
    var i, x, y;
    c.strokeStyle = rgba('240,248,255', 0.4 * k); c.lineWidth = 1.5; c.beginPath();
    for (i = 0; i < 18; i++) { x = R.x - 80 + (h(i, 13) * (R.w + 160) + t * (260 + h(i, 12) * 260)) % (R.w + 160); y = R.y + h(i, 14) * R.h; c.moveTo(x, y); c.quadraticCurveTo(x + 24, y - 6 - h(i, 15) * 8, x + 50, y + 3); }
    c.stroke();
  };
  F.bloom = function (c, k, t, R) {
    var i, x, y, r, a;
    tint(c, R, '#ffe08a', 0.07 * k);
    for (i = 0; i < 38; i++) {
      x = R.x + h(i, 16) * R.w + Math.sin(t * 0.9 + i) * 10; y = R.y + R.h - (h(i, 17) * R.h + t * (18 + h(i, 18) * 26)) % R.h; r = 1.6 + h(i, 19) * 3;
      a = 0.35 + 0.4 * Math.pow(Math.sin(t * 2 + i * 1.7), 2);
      c.fillStyle = rgba('255,238,160', a * k); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
  };
  F.shadow = function (c, k, t, R, p) {
    var rx = R.w * 0.3, ry = R.h * 0.07, x = R.x - R.w * 0.35 + p * R.w * 1.7, y = R.y + R.h * 0.3;
    c.fillStyle = rgba('2,6,16', 0.34 * k);
    c.beginPath(); c.ellipse(x, y, rx, ry, -0.12, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x - rx * 0.95, y + ry * 0.2, rx * 0.35, ry * 0.45, 0.2, 0, TAU); c.fill();
  };
  /* a school of small fish crossing the screen */
  F.school = function (c, k, t, R, p) {
    var i, x, y, s;
    c.fillStyle = rgba('8,24,40', 0.5 * k);
    for (i = 0; i < 16; i++) {
      x = R.x - 90 + p * (R.w + 180) + (h(i, 20) - 0.5) * 120; y = R.y + R.h * (0.28 + 0.4 * h(i, 21)) + Math.sin(t * 3 + i) * 5 + (h(i, 22) - 0.5) * 50; s = 6 + h(i, 23) * 4;
      c.beginPath(); c.ellipse(x, y, s * 1.6, s * 0.6, 0, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(x - s * 1.4, y); c.lineTo(x - s * 2.4, y - s * 0.7); c.lineTo(x - s * 2.4, y + s * 0.7); c.closePath(); c.fill();
    }
  };
  /* a crowd of small dark shapes passing by (ants, people, livestock) */
  F.herd = function (c, k, t, R, p) {
    var i, x, y, s;
    c.fillStyle = rgba('10,14,24', 0.42 * k);
    for (i = 0; i < 18; i++) {
      x = R.x - 40 + p * (R.w + 80) + (h(i, 24) - 0.5) * 140; y = R.y + R.h * (0.34 + 0.34 * h(i, 25)) + Math.sin(t * 2 + i * 2) * 3; s = 3 + h(i, 26) * 2.5;
      c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.beginPath(); c.arc(x - s * 1.6, y, s * 0.7, 0, TAU); c.fill();
    }
  };
  /* birds or bats: small V shapes flapping across the sky */
  F.flock = function (c, k, t, R, p) {
    var i, x, y, f;
    c.strokeStyle = rgba('10,14,24', 0.5 * k); c.lineWidth = 1.8; c.beginPath();
    for (i = 0; i < 12; i++) {
      x = R.x - 40 + p * (R.w + 80) + (h(i, 27) - 0.5) * 130; y = R.y + R.h * (0.18 + 0.3 * h(i, 28)) + Math.sin(t * 2 + i) * 6; f = Math.sin(t * 9 + i * 1.3) * 3;
      c.moveTo(x - 7, y - 3 + f); c.lineTo(x, y); c.lineTo(x + 7, y - 3 + f);
    }
    c.stroke();
  };
  F.glow = function (c, k, t, R) {
    var i, a, x, y, r;
    for (i = 0; i < 26; i++) {
      a = Math.sin(t * 1.6 + h(i, 29) * 6.3); if (a < 0.2) continue; a = (a - 0.2) / 0.8;
      x = R.x + h(i, 30) * R.w; y = R.y + h(i, 31) * R.h; r = 2 + h(i, 32) * 2.5;
      c.fillStyle = rgba('120,255,225', 0.18 * a * k); c.beginPath(); c.arc(x, y, r * 3, 0, TAU); c.fill();
      c.fillStyle = rgba('190,255,240', 0.75 * a * k); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
  };
  F.snow = function (c, k, t, R) {
    var i, x, y;
    tint(c, R, '#bcd8ff', 0.06 * k);
    c.fillStyle = rgba('255,255,255', 0.75 * k);
    for (i = 0; i < 40; i++) { x = R.x + h(i, 33) * R.w + Math.sin(t * 0.8 + i) * 12; y = R.y + (h(i, 34) * R.h + t * (22 + h(i, 35) * 34)) % R.h; c.beginPath(); c.arc(x, y, 1.2 + h(i, 36) * 2, 0, TAU); c.fill(); }
  };
  F.heat = function (c, k, t, R) {
    var i, x, y;
    tint(c, R, '#ff9a3c', 0.1 * k);
    c.strokeStyle = rgba('255,230,190', 0.2 * k); c.lineWidth = 2; c.beginPath();
    for (i = 0; i < 9; i++) { x = R.x + R.w * (i + 0.5) / 9; c.moveTo(x, R.y + R.h); for (y = R.y + R.h; y > R.y; y -= 26) c.lineTo(x + Math.sin(y * 0.05 + t * 2 + i) * 6, y); }
    c.stroke();
  };
  F.dust = function (c, k, t, R) {
    var i, x, y;
    tint(c, R, '#8a6a3a', 0.1 * k);
    c.fillStyle = rgba('214,184,132', 0.55 * k);
    for (i = 0; i < 36; i++) { x = R.x + (h(i, 37) * R.w + t * (30 + h(i, 38) * 60)) % R.w; y = R.y + h(i, 39) * R.h + Math.sin(t * 1.3 + i) * 8; c.beginPath(); c.arc(x, y, 1 + h(i, 40) * 2.2, 0, TAU); c.fill(); }
  };
  F.leaves = function (c, k, t, R) {
    var i, x, y, cols = ['230,170,60', '190,120,50', '150,190,70', '220,120,60'];
    for (i = 0; i < 16; i++) {
      x = R.x + h(i, 41) * R.w + Math.sin(t * 0.9 + i) * 24; y = R.y + (h(i, 42) * R.h + t * (40 + h(i, 43) * 40)) % R.h;
      c.fillStyle = rgba(cols[i % 4], 0.8 * k); c.beginPath(); c.ellipse(x, y, 7, 3.2, t * (1 + h(i, 44)) + i, 0, TAU); c.fill();
    }
  };
  F.rays = function (c, k, t, R) {
    var i, x, w, g;
    tint(c, R, '#fff2c0', 0.05 * k);
    for (i = 0; i < 5; i++) {
      x = R.x + R.w * (0.1 + 0.2 * i) + Math.sin(t * 0.4 + i) * 14; w = 26 + h(i, 45) * 30;
      g = c.createLinearGradient(0, R.y, 0, R.y + R.h * 0.85); g.addColorStop(0, rgba('255,244,200', 0.26 * k)); g.addColorStop(1, 'rgba(255,244,200,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(x, R.y); c.lineTo(x + w, R.y); c.lineTo(x + w - 130, R.y + R.h * 0.85); c.lineTo(x - 130, R.y + R.h * 0.85); c.closePath(); c.fill();
    }
  };
  F.night = function (c, k, t, R) {
    var i;
    tint(c, R, '#040a24', 0.34 * k);
    c.fillStyle = '#fff';
    for (i = 0; i < 24; i++) { c.globalAlpha = k * (0.35 + 0.5 * Math.abs(Math.sin(t * 0.9 + i * 2.1))); c.beginPath(); c.arc(R.x + h(i, 46) * R.w, R.y + h(i, 47) * R.h * 0.55, 0.9 + h(i, 48) * 1.1, 0, TAU); c.fill(); }
    c.globalAlpha = 1;
  };
  F.bubbles = function (c, k, t, R) {
    var i, x, y;
    c.strokeStyle = rgba('220,245,255', 0.55 * k); c.lineWidth = 1.2;
    for (i = 0; i < 26; i++) { x = R.x + h(i, 49) * R.w + Math.sin(t * 1.2 + i) * 8; y = R.y + R.h - (h(i, 50) * R.h + t * (40 + h(i, 51) * 60)) % R.h; c.beginPath(); c.arc(x, y, 2 + h(i, 52) * 5, 0, TAU); c.stroke(); }
  };
  F.ripple = function (c, k, t, R, p) {
    var j, q;
    c.lineWidth = 1.6;
    for (j = 0; j < 4; j++) {
      q = (p * 2.2 + j * 0.27) % 1;
      c.strokeStyle = rgba('220,240,255', 0.5 * k * (1 - q)); c.beginPath(); c.ellipse(R.x + R.w * (0.2 + 0.6 * h(j, 53)), R.y + R.h * (0.35 + 0.4 * h(j, 54)), 10 + q * 90, 4 + q * 36, 0, 0, TAU); c.stroke();
    }
  };
  F.spark = function (c, k, t, R) {
    var i, a, x, y, s;
    c.lineWidth = 1.2;
    for (i = 0; i < 28; i++) {
      a = Math.sin(t * 2.2 + h(i, 55) * 6.3); if (a < 0) continue;
      x = R.x + h(i, 56) * R.w; y = R.y + h(i, 57) * R.h; s = (2 + h(i, 58) * 3) * (0.5 + a * 0.5);
      c.strokeStyle = rgba('255,236,170', 0.8 * a * k); c.beginPath(); c.moveTo(x - s, y); c.lineTo(x + s, y); c.moveTo(x, y - s); c.lineTo(x, y + s); c.stroke();
    }
  };
  F.fog = function (c, k, t, R) {
    var i, x, y, r, g;
    for (i = 0; i < 4; i++) {
      x = R.x + R.w * h(i, 59) + Math.sin(t * 0.25 + i * 2) * 40; y = R.y + R.h * (0.15 + 0.7 * h(i, 60)); r = R.w * 0.55;
      g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba('240,246,255', 0.2 * k)); g.addColorStop(1, 'rgba(240,246,255,0)');
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    }
  };
  /* guard: broken c/k/t/R/p must not throw, loop forever, or paint with a stale alpha/color */
  function fin(v) { return typeof v === 'number' && isFinite(v); }
  function wrap(fn) { return function (c, k, t, R, p) {
    if (!c || !R || !fin(R.x) || !fin(R.y) || !fin(R.w) || !fin(R.h) || R.w <= 0 || R.h <= 0 || !fin(k) || k <= 0) return;
    fn.call(this, c, k > 1 ? 1 : k, fin(t) && t > 0 ? t : 0, R, fin(p) && p > 0 ? (p > 1 ? 1 : p) : 0);
  }; }
  for (n in F) _F[n] = wrap(F[n]);
})();
