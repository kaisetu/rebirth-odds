/* 生まれる確率：演出の効果音と環境音（WebAudio で合成。外部の音源は使わない）。index.html の SFX.api() から、いまの音の窓口（文脈・音量の出口・ノイズ・tone・hiss）を借りる。
   音を切っているときや使えないときは何もしない（音は飾りなので、失敗しても演出は止めない）。
   環境音はすみかごとの小さなノイズで、一生のあいだだけ鳴らし、死んだとき・一時停止・タイトルへ戻るときに消す。 */
(function () {
  var F = window.RO_FX, H = null, S = F.snd, amb = null, hold = false, lb = null, SC = [0, 2, 4, 7, 9];
  F.inits.push(function (h) { H = h; });
  function A() { var s = H && H.sfx; return s && s.api ? s.api() : null; }
  function safe(fn) { return function () { try { return fn.apply(null, arguments); } catch (e) { if (window.console) console.warn('fx sound: ' + e.message); } }; }  /* 音は飾りなので止めないが、動作確認で気づけるよう警告は出す */

  /* 降下：ノイズが昇っていき、低い音が伸びる */
  S.dive = safe(function (D) {
    var a = A(); if (!a) return;
    var c = a.ctx, t = c.currentTime, n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    n.buffer = a.noise; n.loop = true;
    f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(240, t); f.frequency.exponentialRampToValueAtTime(3400, t + D * 0.62);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15, t + D * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + D * 0.82);
    n.connect(f); f.connect(g); g.connect(a.out); n.start(t); n.stop(t + D * 0.85);
    a.tone('sine', 62, 0, 0.09, D * 0.75, 210);
  });
  /* 生き物が現れる：やわらかな光 */
  S.emerge = safe(function () {
    var a = A(); if (!a) return;
    a.tone('sine', 110, 0, 0.09, 0.35, 55);
    [880, 1318.5, 1760].forEach(function (f, i) { a.tone('sine', f, i * 0.05, 0.045 - i * 0.008, 0.7); });
  });
  /* 段階が変わる：既存の stage の2音に、息づかいと上がる音をかさねる（段階が進むほど少し高く） */
  S.stage = safe(function (i) {
    var a = A(); if (!a) return;
    var f = 330 * Math.pow(2, (SC[i % 5] + (i >= 5 ? 12 : 0)) / 12);
    a.hiss(0.04, 3800, 0.35, 'highpass');
    a.tone('triangle', f, 0, 0.035, 0.28, f * 1.5);
  });
  /* 最期：息が昇っていくような音 */
  S.soul = safe(function () {
    var a = A(); if (!a) return;
    a.hiss(0.045, 900, 1.3, 'bandpass');
    a.tone('sine', 1046.5, 0.45, 0.03, 1.3, 1568);
  });
  /* 結果画面：新しい生き物・珍しい一生・実績はきらめく音階（札がはねるころ）、ふつうはやさしい2音 */
  S.result = safe(function (o) {
    var a = A(); if (!a) return;
    if (o.newKind || o.rare || o.ach) [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) { a.tone('sine', f, 0.95 + i * 0.09, 0.06, 1.0); });
    else { a.tone('sine', 392, 0.3, 0.05, 0.8); a.tone('sine', 523.25, 0.45, 0.045, 1.0); }
  });

  /* ---------- 環境音 ---------- */
  /* すみか → 音の種類。種類 → [フィルタの周波数, Q, ゆらぎの速さ(Hz), ゆらぎの幅(Hz), 音量, フィルタの種類] */
  var KIND = { sea: 'water', ocean: 'water', pond: 'water', tank: 'water', polar: 'water', seafloor: 'deep', deep: 'deep', soil: 'earth', sub: 'earth', burrow: 'earth', cave: 'earth', colony: 'earth',
    barn: 'room', farm: 'room', human: 'room', town: 'room', gut: 'body', rumen: 'body', air: 'wind', sky: 'wind', field: 'wind', paddy: 'wind', forest: 'wind', nest: 'wind', beach: 'surf', night: 'night', hive: 'hive' };
  var PAR = { water: [420, 0.8, 0.11, 160, 0.05, 'lowpass'], deep: [220, 0.7, 0.07, 80, 0.045, 'lowpass'], earth: [150, 0.7, 0.05, 40, 0.045, 'lowpass'], room: [320, 0.5, 0.08, 90, 0.03, 'lowpass'],
    body: [180, 0.9, 1.1, 60, 0.055, 'lowpass'], wind: [900, 0.9, 0.17, 400, 0.032, 'bandpass'], surf: [700, 0.6, 0.13, 450, 0.055, 'lowpass'], night: [1200, 1.4, 0.09, 500, 0.022, 'bandpass'], hive: [260, 2.2, 6.5, 70, 0.04, 'bandpass'] };
  /* 3秒の、少しこもったノイズ（つなぎ目が鳴らないよう、終わりを始めにまぜる） */
  function loopBuf(c) {
    if (lb && lb.c === c) return lb.b;
    var n = Math.floor(c.sampleRate * 3), fd = Math.floor(c.sampleRate * 0.25), len = n - fd, tmp = new Float32Array(n), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0), y = 0, i, k, pk = 0;
    for (i = 0; i < n; i++) { y = y * 0.97 + (Math.random() * 2 - 1) * 0.3; tmp[i] = y; if (Math.abs(y) > pk) pk = Math.abs(y); }
    for (i = 0; i < len; i++) { k = i < fd ? i / fd : 1; d[i] = (tmp[i] * k + (k < 1 ? tmp[len + i] * (1 - k) : 0)) * 0.9 / pk; }
    lb = { c: c, b: buf }; return buf;
  }
  function ambStart(kind) {
    var a = A(); if (!a) return null;
    var c = a.ctx, p = PAR[kind] || PAR.water, t = c.currentTime, src = c.createBufferSource(), f = c.createBiquadFilter(), lfo = c.createOscillator(), ld = c.createGain(), g = c.createGain();
    src.buffer = loopBuf(c); src.loop = true;
    f.type = p[5]; f.frequency.value = p[0]; f.Q.value = p[1];
    lfo.frequency.value = p[2]; ld.gain.value = p[3]; lfo.connect(ld); ld.connect(f.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hold ? 0.0002 : p[4], t + 1.6);
    src.connect(f); f.connect(g); g.connect(a.out); src.start(t, Math.random() * 2); lfo.start(t);
    return { src: src, lfo: lfo, g: g, gain: p[4], c: c, kind: kind };
  }
  /* ときどきの小さな音：水・深海は泡、夜は虫の声、風・浜はそよぎ。一時停止中は鳴らさない */
  function ambAccent(o) {
    if (o.kind !== 'water' && o.kind !== 'deep' && o.kind !== 'night' && o.kind !== 'wind' && o.kind !== 'surf' && o.kind !== 'earth') return;
    o.timer = setTimeout(function () {
      var a = A(), i, f;
      if (amb !== o) return;
      if (a && !hold) {
        if (o.kind === 'water' || o.kind === 'deep') { f = 480 + Math.random() * 520; a.tone('sine', f, 0, 0.012, 0.16, f * 1.5); }
        else if (o.kind === 'night') { for (i = 0; i < 3; i++) a.tone('sine', 4200 + Math.random() * 600, i * 0.09, 0.006, 0.05); }
        else if (o.kind === 'wind' || o.kind === 'surf') a.hiss(0.01, 1400, 1.4, 'bandpass');
        else if (o.kind === 'earth') a.hiss(0.005, 420 + Math.random() * 140, 0.38, 'bandpass'); /* 土中の小さなずれ：風より低く・弱く・短く */
      }
      ambAccent(o);
    }, 2600 + Math.random() * 4200);
  }
  function ambStop(o, sec) {
    var t = o.c.currentTime, v = Math.max(o.g.gain.value, 0.0002);
    if (o.timer) { clearTimeout(o.timer); o.timer = null; }
    o.g.gain.cancelScheduledValues(t); o.g.gain.setValueAtTime(v, t); o.g.gain.exponentialRampToValueAtTime(0.0001, t + sec);
    o.src.stop(t + sec + 0.05); o.lfo.stop(t + sec + 0.05);
  }
  S.amb = safe(function (env) {
    var kind = env ? (KIND[env] || 'water') : null, old = amb;
    if (old && old.kind === kind) return;
    amb = null;
    if (old) ambStop(old, 0.9);
    if (kind) { amb = ambStart(kind); if (amb) ambAccent(amb); }
  });
  F.stops.push(function () { S.amb(null); });
  F.def('pause', function (on) {
    hold = !!on;
    if (amb) safe(function () { var t = amb.c.currentTime; amb.g.gain.cancelScheduledValues(t); amb.g.gain.setTargetAtTime(hold ? 0 : amb.gain, t, 0.15); })();
  }, null);
  /* 音を入れ直したとき、一生の途中なら環境音も始める */
  F.def('sound', function (on) {
    var L = H.life();
    if (on && L && L.alive && !amb) S.amb(H.envOf(L));
  }, null);
})();
