/* 生まれる確率：実績と記録の画面（meta.js の続き）。「実績・記録」のシート、タイトルの一行（つぎの目標）、結果画面の「新しい実績」。
   画面の部品は、読み込まれたときに自分で作って index.html に足す（このファイルがなくても、ゲームはそのまま遊べる）。
   見た目の CSS もここから足す（既存の色の変数と .sheet・.chip・.zk-g などを使う）。 */
(function () {
  var M = window.RO_META, H = null, tab = 'ach', sheet = null, line = null, resBox = null, opener = null;
  var CSS = M.CSS || '';

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; }
  function T(p) { return H.T(p); }
  function L(ja, en) { return H.JA ? ja : en; }
  function btn(id, label) { var b = el('button', 'btn ghost small', label); b.id = id; b.type = 'button'; return b; }

  /* "Achievements 7/32 · Next goal: …" (the title shows the goal's name, the result its whole condition) */
  function summaryText(full) {
    var cnt = M.count(), g = M.nextGoal(), t = L('実績 ', 'Achievements ') + cnt.done + '/' + cnt.total;
    if (g) t += L(' ・ つぎの目標：', ' · Next goal: ') + T(full ? g.a.d : g.a.n) + (g.p && g.p[1] > 1 ? L('（あと' + (g.p[1] - g.p[0]) + '）', ' (' + (g.p[1] - g.p[0]) + ' to go)') : '');
    return t;
  }

  function renderAch(body) {
    var g = M.nextGoal(), st = M.stats();
    if (g) {
      var box = el('div', 'mt-goal'), b = el('b', '', L('つぎの目標　', 'Next goal  ')); box.appendChild(b); box.appendChild(document.createTextNode(T(g.a.n) + L('：', ': ') + T(g.a.d)));
      body.appendChild(box);
    }
    M.ACH.forEach(function (a) {
      if (a.sec) { var h = el('div', 'zk-g'); h.appendChild(el('span', '', T(a.sec))); body.appendChild(h); }
      var done = M.done(a.id), p = done ? null : M.progress(a), row = el('div', 'ach' + (done ? ' done' : '') + (g && g.a === a ? ' next' : ''));
      row.appendChild(el('span', 'ic', done ? '★' : '☆'));
      var tx = el('span', 'tx'); tx.appendChild(el('span', 'nm', T(a.n))); tx.appendChild(el('span', 'ds', T(a.d)));
      if (p && p[1] > 1) { var bar = el('div', 'mt-bar'), i = el('i'); i.style.width = Math.min(100, p[0] / p[1] * 100).toFixed(1) + '%'; bar.appendChild(i); tx.appendChild(bar); }
      row.appendChild(tx);
      row.appendChild(el('span', 'pg', done ? L('達成', 'Done') : (p && p[1] > 1 ? p[0] + '/' + p[1] : '')));
      body.appendChild(row);
    });
    if (st.n === 0) body.appendChild(el('p', 'sheet-sub', L('一生を最後まで生きると、実績が少しずつ解放されます。', 'Live a life to its end and achievements start to unlock.')));
  }
  function renderRec(body) {
    M.records().forEach(function (r) {
      var row = el('div', 'mt-row'); row.appendChild(el('span', 'l', T(r.l))); row.appendChild(el('span', 'v', r.v));
      if (r.s) row.appendChild(el('span', 's', r.s));
      body.appendChild(row);
    });
  }
  /* the collection by kingdom, and by group inside each kingdom */
  function renderGrp(body) {
    var seen = H.REC.seen || {};
    H.KORDER.forEach(function (k) {
      var list = H.E.filter(function (e) { return e.k === k; }), z = list.filter(function (e) { return seen[e.id]; }).length;
      var h = el('div', 'zk-g'); h.appendChild(el('span', '', T(H.KING[k].n))); h.appendChild(el('span', '', z + ' / ' + list.length)); body.appendChild(h);
      var bar = el('div', 'mt-bar'), i = el('i'); i.style.width = (list.length ? z / list.length * 100 : 0).toFixed(1) + '%'; i.style.background = H.KING[k].col; bar.appendChild(i); body.appendChild(bar);
      var order = [], by = {};
      list.forEach(function (e) { if (!by[e.g]) { by[e.g] = [0, 0]; order.push(e.g); } by[e.g][1]++; if (seen[e.id]) by[e.g][0]++; });
      var box = el('div', 'mt-groups');
      order.forEach(function (g) { box.appendChild(el('span', 'mt-g' + (by[g][0] ? ' on' : ''), T(H.GROUP[g] || g) + ' ' + by[g][0] + '/' + by[g][1])); });
      body.appendChild(box);
    });
  }
  function render() {
    var cnt = M.count(), st = M.stats(), body = $('mtBody'), tabs = $('mtTabs');
    $('mtSub').textContent = L('実績 ', 'Achievements ') + cnt.done + ' / ' + cnt.total + L(' ・ 図鑑 ', ' · Collection ') + st.zk + ' / ' + st.zkTotal;
    $('mtBar').style.width = (cnt.total ? cnt.done / cnt.total * 100 : 0).toFixed(1) + '%';
    tabs.innerHTML = '';
    [['ach', L('実績', 'Achievements')], ['rec', L('記録', 'Records')], ['grp', L('なかま', 'Groups')]].forEach(function (t) {
      var b = el('button', 'chip' + (t[0] === tab ? ' on' : ''), t[1]); b.type = 'button'; b.setAttribute('aria-pressed', t[0] === tab ? 'true' : 'false');
      b.addEventListener('click', function () {
        tab = t[0]; render(); body.scrollTop = 0;
        var on = $('mtTabs').querySelector('[aria-pressed="true"]');
        if (on) try { on.focus({ preventScroll: true }); } catch (e) { /* focus is a nicety */ }
      });
      tabs.appendChild(b);
    });
    body.innerHTML = '';
    (tab === 'ach' ? renderAch : tab === 'rec' ? renderRec : renderGrp)(body);
  }
  function open() {
    if (!sheet) return;
    opener = document.activeElement;
    render(); sheet.hidden = false;
    try { $('btnMtClose').focus({ preventScroll: true }); } catch (e) { /* focus is a nicety */ }
  }
  function close() {
    if (!sheet) return;
    sheet.hidden = true;
    try { if (opener && opener.focus) opener.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  M.ui = {
    init: function (host) {
      H = host;
      var st = document.createElement('style'); st.id = 'metaCss'; st.textContent = CSS; document.head.appendChild(st);
      var ab = $('about'), recs = $('recs'), z = $('btnZukan'), bar = $('resBadge');
      if (ab && ab.parentNode) {
        sheet = document.createElement('section'); sheet.id = 'meta'; sheet.className = 'panel overlay'; sheet.hidden = true; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'mtTitle');
        sheet.innerHTML = '<div class="sheet"><div class="sheet-h"><h2 id="mtTitle"></h2><button id="btnMtClose" class="icon-btn" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>' +
          '<p class="sheet-sub" id="mtSub"></p><div class="zk-bar" aria-hidden="true"><i id="mtBar"></i></div><div class="chips zk-tabs" id="mtTabs" role="group"></div><div class="sheet-body scroll" id="mtBody" tabindex="0"></div></div>';
        ab.parentNode.insertBefore(sheet, ab.nextSibling);
        $('mtTitle').textContent = L('実績と記録', 'Goals & records');
        $('btnMtClose').setAttribute('aria-label', L('閉じる', 'Close'));
        $('btnMtClose').addEventListener('click', close);
      }
      if (recs && recs.parentNode) { line = el('div', 'recs meta-line'); line.id = 'metaLine'; recs.parentNode.insertBefore(line, recs.nextSibling); }
      if (z && z.parentNode) { var b1 = btn('btnMeta', L('実績・記録', 'Goals')); z.parentNode.insertBefore(b1, z.nextSibling); b1.addEventListener('click', open); }
      if (bar && bar.parentNode) { resBox = el('div'); resBox.id = 'resAch'; resBox.hidden = true; bar.parentNode.insertBefore(resBox, bar.nextSibling); }
      /* the sheet sits on top of the title or the result: Esc closes it, Enter must not start a new
         life behind it, and Tab stays inside the sheet (wrapping at both ends) */
      window.addEventListener('keydown', function (e) {
        if (!sheet || sheet.hidden) return;
        if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); close(); }
        else if (e.key === 'Enter') { var ae = document.activeElement; if (!(ae && ae.tagName === 'BUTTON')) { e.stopImmediatePropagation(); e.preventDefault(); } }
        else if (e.key === 'Tab') {
          var f = sheet.querySelectorAll('button:not([disabled]), [tabindex="0"]'), cur = document.activeElement, i, at = -1;
          if (!f.length) return;
          for (i = 0; i < f.length; i++) if (f[i] === cur) at = i;
          if (at < 0 || (e.shiftKey && at === 0) || (!e.shiftKey && at === f.length - 1)) {
            e.stopImmediatePropagation(); e.preventDefault();
            try { f[e.shiftKey ? f.length - 1 : 0].focus({ preventScroll: true }); } catch (err) { /* ignore */ }
          }
        }
      }, true);
      M.ui.title();
    },
    title: function () { if (line) line.textContent = M.ACH.length ? summaryText(false) : ''; },
    result: function (list) {
      if (!resBox) return;
      resBox.innerHTML = '';
      if (!M.ACH.length) { resBox.hidden = true; return; }
      if (list.length) {
        var box = el('div', 'ach-new'); box.appendChild(el('h3', '', L('新しい実績', 'New achievements') + (list.length > 1 ? ' ×' + list.length : '')));
        list.slice(0, 4).forEach(function (a) { var r = el('div'); r.appendChild(el('b', '', '★ ' + T(a.n))); r.appendChild(el('small', '', T(a.d))); box.appendChild(r); });
        if (list.length > 4) box.appendChild(el('small', '', L('ほか ' + (list.length - 4) + ' 件（「実績」で見られます）', '+' + (list.length - 4) + ' more (see Goals)')));
        resBox.appendChild(box);
        try { if (H.sfx && H.sfx.divide) H.sfx.divide(); } catch (e) { /* sound is optional */ }
      }
      resBox.appendChild(el('div', 'ach-sum', summaryText(true)));
      var more = btn('btnMeta2', L('実績・記録を見る', 'See goals & records')); more.style.justifySelf = 'center'; more.addEventListener('click', open); resBox.appendChild(more);
      resBox.hidden = false;
    },
    open: open, close: close
  };
})();
