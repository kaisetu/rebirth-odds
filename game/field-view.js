/* 既存の図鑑・抽選・一生をつなぐ調査モード。範囲を切り替えても通常プレイの保存範囲は不変。 */
if (window.RO_TRIP) window.RO_TRIP.init = function (host) {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var dialog = $('tripPlan');
  if (typeof dialog.showModal !== 'function') return null;
  var model = window.RO_TRIP.create(host), home = $('btnTrip'), active = false, chosen = '', savedScope;
  function L(ja, en) { return host.JA ? ja : en; }
  function journal(box, r, result) {
    box.textContent = '';
    var name = r.earned.join(L('・', ', '));
    var title = result && name ? (r.score === 3 ? '★ ' : '● ') + name :
      L('調査手帳', 'Field journal');
    el('span', box, title);
    el('span', box, L('調査 ', 'Visited ') + r.visited + '/' + r.total +
      '  ·  ★ ' + r.stars + '/' + r.total);
  }
  function el(tag, parent, text, cls) {
    var node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    parent.appendChild(node);
    return node;
  }
  function picture(parent, row) {
    var portrait = el('canvas', parent);
    portrait.width = portrait.height = 100;
    portrait.setAttribute('aria-hidden', 'true');
    var c = portrait.getContext('2d');
    if (c) {
      var e = host.byId[row.id], look = e.st ? (e.st[0].look || e.look) : e.look;
      /* 細長い鞭毛を丸枠に収める。他の種類や本編の絵の倍率は変えない。 */
      var radius = look === 'flag' ? 35 : look === 'vib' ? 40 : 49;
      c.translate(50, 50);
      host.creature(c, e, radius, 0, true);
    }
  }
  function updateHome() {
    var r = model.report(), n = r.steps.length;
    home.textContent = '';
    var path = el('span', home, '', 'tripDots');
    path.setAttribute('aria-hidden', 'true');
    if (n) path.classList.add('hasTrip');
    for (var i = 0; i < 3; i++) {
      if (r.steps[i]) picture(path, r.steps[i]); else el('i', path);
    }
    var title = el('span', home, L('調査の旅', 'Field trip'));
    el('small', title, !n ? L('3回の転生で3種類を探そう', 'Find 3 kinds in 3 lives') :
      n === 3 ? L('前回 ' + r.score + '/3種 ・ 新しい旅へ', 'Last: ' + r.score + '/3 · New trip') :
      L('続きから ・ ' + (n + 1) + '回目へ', 'Resume · Life ' + (n + 1) + ' of 3'));
    el('b', home, '›').setAttribute('aria-hidden', 'true');
    home.hidden = false;
  }
  function stamps(box, steps) {
    box.textContent = '';
    var track = el('ol', box, '', 'tripTrack'), seen = [];
    for (var i = 0; i < 3; i++) {
      var row = steps[i], slot = el('li', track);
      if (!row) {
        el('span', slot, String(i + 1), 'tripEmpty');
        slot.setAttribute('aria-label', L((i + 1) + '回目は未調査', 'Life ' + (i + 1) + ': open'));
        continue;
      }
      var e = host.byId[row.id], repeat = seen.indexOf(row.id) !== -1;
      picture(slot, row);
      el('small', slot, repeat ? L('重複', 'Repeat') : row.first ? L('図鑑＋1', 'New!') : L('記録', 'Logged'),
        repeat ? 'duplicate' : '');
      el('span', slot, host.T(e.n), 'tripName');
      seen.push(row.id);
    }
  }
  function select(plan, opt) {
    chosen = opt.id;
    var btns = $('tripRanges').children;
    for (var j = 0; j < btns.length; j++) {
      btns[j].setAttribute('aria-pressed', String(btns[j].dataset.range === chosen));
    }
    var note;
    if (plan.round === 1 && opt.size === 1)
      note = L('ここは1種類。2回目は別の範囲を選ぼう。', 'Only one kind here. Switch on your second life.');
    else if (plan.round === 2 && !opt.switching && !opt.enough)
      note = L('3種類を狙うなら、今ここで範囲を変えよう。', 'Switch now for a shot at three kinds.');
    else if (plan.locked) note = L('切替済み。最後はこの範囲で転生します。', 'Switch used. This is your final range.');
    else if (opt.switching) note = plan.round === 2 ?
      (opt.enough ? L('ここで切り替えると、最後もこの範囲です。', 'Switch now and keep this range for life 3.') :
        L('ここで切り替えると、3種類は揃いません。', 'Switching here rules out three different kinds.')) :
      L('最後の転生で範囲を切り替えます。', 'Use your switch for the last life.');
    else if (plan.round === 2) note = L('切替を最後まで残せます。', 'Save your switch for the last life.');
    else note = L('範囲内の出生数の比率で抽選します。', 'Each draw uses birth counts in the range.');
    $('tripHint').textContent = note;
    $('tripFresh').textContent = L('次の転生で図鑑に加わる確率 ', 'New collection entry on this draw: ') + opt.fresh;
    $('tripGo').textContent = L(opt.name + 'で転生する', 'Reborn · ' + opt.name);
  }
  function open() {
    if (dialog.open) return;
    var plan = model.plan(), rows = model.report().steps, list = $('tripRanges');
    var desired = plan.last || host.scope(), pick = plan.options[0], button;
    $('tripRound').textContent = L('調査の旅', 'Field trip') + '  ' + plan.round + ' / 3';
    $('tripRule').textContent = plan.round === 1 ?
      L('3回の転生で、図鑑の異なる3種類を記録しよう。範囲を変えられるのは1回だけ。',
        'Find three different kinds in three lives. You may switch ranges once.') :
      L('3回で3種類。範囲の切替は1回まで。', 'Three lives, three kinds. One switch.');
    $('tripHelp').open = false;
    journal($('tripBook'), model.report(), false);
    $('tripPreview').hidden = plan.round === 1;
    if (plan.round !== 1) stamps($('tripPreview'), rows);
    $('tripLegend').textContent = plan.repeat ?
      L('図鑑の登録数と、最後に2種類目を引く確率', 'Collected · Chance of a second kind on the last draw') :
      plan.round === 3 ? L('図鑑の登録数と、この範囲で3種類目を引く確率', 'Collected · Chance of a third different kind on this draw') :
      L('図鑑の登録数と、ここから同じ範囲で3種類が揃う確率', 'Collected · Chance of 3 distinct kinds if you stay in this range');
    list.textContent = '';
    plan.options.forEach(function (opt) {
      var b = el('button', list);
      b.type = 'button'; b.dataset.range = opt.id;
      el('strong', b, opt.name);
      if (opt.mark) el('i', b, opt.mark === 2 ? '★' : '●', 'tripMark')
        .setAttribute('aria-label', opt.mark === 2 ? L('3種達成', 'Three kinds') : L('調査済', 'Visited'));
      el('span', b, opt.known + '/' + opt.size);
      el('b', b, opt.odds);
      b.onclick = function () { select(plan, opt); };
      if (opt.id === desired) { pick = opt; button = b; }
    });
    select(plan, pick);
    dialog.showModal();
    $('tripBody').scrollTop = 0;
    var current = button || list.firstChild;
    if (current.getBoundingClientRect().bottom <= $('tripBody').getBoundingClientRect().bottom) {
      current.focus({ preventScroll: true });
    }
  }
  $('tripHelp').querySelector('summary').textContent = L('調査手帳と確率の見方', 'Field journal and odds');
  $('tripHelp').querySelector('p').textContent = L(
    '一生を終えた範囲に●。3種類揃うとその旅で使った範囲に★。次の旅にも残ります。左は図鑑の登録数。右は残りもこの範囲で引いた場合の確率。毎回の重みは「データ出典」の年間出生数。重複もあり、人間は国や性別によらず1種類です。',
    'Finish a life for ●. Find three kinds to earn ★ in each range used on that trip. Marks carry over. Left: kinds collected. Right: odds if you stay here for the remaining lives. Draws use annual births from Data sources. Repeats are possible. Humans count as one kind.');
  home.onclick = open;
  $('btnTripClose').setAttribute('aria-label', L('閉じる', 'Close'));
  $('btnTripClose').onclick = function () { dialog.close(); };
  $('tripGo').onclick = function () {
    if (!dialog.open || !model.begin(chosen)) return;
    if (!active) savedScope = host.scope();
    active = true;
    dialog.close();
    $('tripLife').textContent = L('調査の旅 ・ ', 'Field trip · ') + model.plan().round + ' / 3';
    $('tripLife').hidden = false;
    host.start(chosen);
  };
  updateHome();
  return {
    finish: function (id, first) {
      if (active && model.finish(id, first)) updateHome();
    },
    result: function () {
      var box = $('tripResult');
      box.hidden = !active;
      if (!active) return;
      var r = model.report(), end = r.steps.length === 3;
      box.textContent = '';
      var line = el('div', box, '', 'tripTotals');
      var goal = !end ? L('調査の旅', 'Field trip') : r.score === 3 ? L('調査達成！', 'Trip complete!') : L('旅の結末', 'Trip results');
      el('strong', line, goal + '  ' + r.score + L('/3種', '/3'));
      el('span', line, L('図鑑 ＋', 'Collection +') + r.first);
      stamps(el('div', box), r.steps);
      journal(el('div', box, '', 'tripBook'), r, true);
      $('btnRetry').textContent = end ? L('新しい旅', 'New trip') : L('次の範囲へ', 'Next range');
    },
    retry: function () { if (active) open(); return active; },
    home: function () {
      if (!active) return;
      model.cancel(); active = false; host.restore(savedScope);
      $('tripLife').hidden = $('tripResult').hidden = true;
      $('btnRetry').textContent = host.retry;
    }
  };
};
