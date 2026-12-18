/* 生まれる確率：結果画面の「この一生の物語」（events-ui.js の続き。2026-12-09 から）。
   events-ui.js が一生のあいだに溜めた物語（L.ev.story）を、結果画面の実績の枠の下に並べる。画面の部品は、読み込まれたときに自分で作って足す。
   同じ行は「×3」にまとめ、11行以上になるときはまず10行だけ見せる（誕生・最期・段階の変わり目を先に残す）。
   「ほか N 件をすべて見る」ボタンで全件を時系列に開ける（新しい一生では閉じた状態から）。 */
(function () {
  var V = window.RO_EV, box = null, open = false, seen = null;
  var CSS = '#resStory{width:100%;text-align:left;border:1px solid var(--hair);background:rgba(241,244,251,.04);border-radius:.8em;padding:.6em .75em}' +
    '#resStory h3{margin:0 0 .4em;font:800 .78em/1.2 var(--font-body);color:var(--sky)}' +
    '#resStory ol{list-style:none;margin:0;padding:0;display:grid;gap:.3em}' +
    '#resStory li{display:grid;grid-template-columns:3.6em 1fr;gap:.55em;align-items:baseline;font-size:.72em;line-height:1.5}' +
    '#resStory .sa{font:800 .92em/1.5 var(--font-num);color:var(--mist);text-align:right;white-space:nowrap;overflow-wrap:normal}' +
    '#resStory .sx{font-weight:700;overflow-wrap:anywhere;word-break:keep-all}' +
    '#resStory li.ev .sx{color:var(--gold)}#resStory li.guard .sx{color:var(--sky)}#resStory li.end .sx{color:var(--coral)}#resStory li.born .sx{color:var(--mint)}' +
    '#resStory .smore{display:block;width:100%;margin-top:.45em;padding:.4em;background:none;border:1px solid var(--hair);border-radius:.5em;color:var(--sky);font:700 .7em var(--font-body);cursor:pointer;text-align:center}' +
    '#resStory .smore:focus-visible{outline:2px solid var(--sky);outline-offset:2px}';

  (V.inits = V.inits || []).push(function () {
    var bar = document.getElementById('resAch') || document.getElementById('resBadge'), st = document.createElement('style');
    st.id = 'evCss'; st.textContent = CSS; document.head.appendChild(st);
    if (bar && bar.parentNode) { box = V.el('div'); box.id = 'resStory'; box.hidden = true; bar.parentNode.insertBefore(box, bar.nextSibling); }
  });

  V.renderResult = V.ok(function (L) {
    var H = V.host(), el = V.el, ev = L && L.ev, items = [], last = null, more = 0, total = 0, ol, btn;
    if (!box) return;
    if (L !== seen) { seen = L; open = false; }
    if (!ev || ev.story.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    ev.story.forEach(function (s) { if (last && last.k === s.k && last.x === s.x) last.n++; else { last = { t: s.t, k: s.k, x: s.x, p: s.p, n: 1 }; items.push(last); } });
    total = items.length;
    if (total > 10 && !open) {
      more = total - 10;
      items = items.map(function (s, i) { return i; }).sort(function (a, b) { return items[b].p - items[a].p || a - b; }).slice(0, 10).sort(function (a, b) { return a - b; }).map(function (i) { return items[i]; });
    }
    box.innerHTML = '';
    box.appendChild(el('h3', '', H.JA ? 'この一生の物語' : 'The story of this life'));
    ol = el('ol');
    items.forEach(function (s) {
      var li = el('li', s.k);
      li.appendChild(el('span', 'sa', s.k === 'born' ? (H.JA ? '誕生' : 'Born') : H.dur(s.t)));
      li.appendChild(el('span', 'sx', s.x + (s.n > 1 ? ' ×' + s.n : '')));
      ol.appendChild(li);
    });
    box.appendChild(ol);
    if (total > 10) {
      btn = el('button', 'smore', open ? (H.JA ? '閉じる（10行だけ見る）' : 'Show less') : (H.JA ? 'ほか ' + more + ' 件をすべて見る' : 'Show all (+' + more + ' more)'));
      btn.type = 'button';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.addEventListener('click', function () { open = !open; V.renderResult(L); });
      box.appendChild(btn);
    }
    box.hidden = false;
  });
})();
