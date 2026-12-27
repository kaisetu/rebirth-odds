/* 調査の旅：3回の一生と1回だけ使える範囲変更。抽選・生存・既存のセーブは本編が担当。 */
window.RO_TRIP = {
  create: function (host) {
    'use strict';
    var key = 'inochikuji.trip.v1', pending = '', log = [];
    var bookKey = 'inochikuji.trip.stamps.v1', marks = Object.create(null), earned = [];
    var ranges = host.scopes.map(function (s) {
      var kinds = host.list(s.id);
      return { id: s.id, name: host.T(s.n), kinds: kinds, total: host.weight(kinds) };
    });
    function accepts(range, id) {
      return ranges.some(function (r) {
        return range === r.id && r.kinds.some(function (e) { return e.id === id; });
      });
    }
    function switched(rows) {
      return rows.reduce(function (n, row, i) {
        return n + (i && row.range !== rows[i - 1].range ? 1 : 0);
      }, 0);
    }
    function valid(row) {
      return row && typeof row.first === 'boolean' && typeof row.id === 'string' &&
        accepts(row.range, row.id) && host.rec.seen[row.id] > 0;
    }
    try {
      var text = host.store.get(key, '[]');
      var rows = text.length <= 1024 ? JSON.parse(text) : null;
      if (Array.isArray(rows) && rows.length <= 3 && rows.every(valid) && switched(rows) <= 1) {
        log = rows.map(function (r) { return { id: r.id, first: r.first, range: r.range }; });
      }
    } catch (e) { /* 読めなくても既存の記録には手を加えない */ }

    /* 旅ごとの成績とは別に、訪ねた範囲をまたいで印を集める。1=調査済、2=三種達成。
       現行の範囲だけを読む。古い旅からの復元・手帳の閲覧だけでは保存しない。 */
    function mergeBook() {
      try {
        var raw = host.store.get(bookKey, '{}');
        var book = raw.length <= 2048 ? JSON.parse(raw) : null;
        if (!book || typeof book !== 'object' || Array.isArray(book)) return;
        ranges.forEach(function (r) {
          var v = book[r.id];
          if (v === 1 || v === 2) marks[r.id] = Math.max(marks[r.id] || 0, v);
        });
      } catch (e) { /* 手帳だけが壊れていても旅の続きは遊べる */ }
    }
    function recordMarks() {
      var rank = ids(log).length === 3 ? 2 : 1;
      earned = [];
      log.forEach(function (row) {
        if (rank > (marks[row.range] || 0)) {
          marks[row.range] = rank;
          earned.push(ranges.find(function (r) { return r.id === row.range; }).name);
        }
      });
    }
    mergeBook();
    recordMarks();
    earned = [];

    function ids(records) {
      var unique = [];
      records.forEach(function (r) { if (unique.indexOf(r.id) < 0) unique.push(r.id); });
      return unique;
    }
    function report() {
      return { steps: log.slice(), score: ids(log).length, first: log.filter(function (r) { return r.first; }).length,
        total: ranges.length, visited: Object.keys(marks).length, earned: earned.slice(),
        stars: ranges.filter(function (r) { return marks[r.id] === 2; }).length };
    }
    /* 同じ範囲で残りの回も引いた場合。使った種類を除く。ただし分母は変えず、
       3回とも違う並びの確率を各組み合わせの積×6（残り2回は×2）で1回の走査で合算。 */
    function distinct(kinds, total, left) {
      var one = 0, two = 0, three = 0;
      kinds.forEach(function (e) {
        var p = e.w / total;
        three += two * p;
        two += one * p;
        one += p;
      });
      return left === 3 ? 6 * three : left === 2 ? 2 * two : one;
    }
    function percent(p, certain) {
      if (!p) return '0%';
      if (certain) return '100%';
      if (p >= 0.995) return '≥99.5%';
      if (p < 0.01) return p < 0.000001 ? '<0.0001%' : Number((p * 100).toPrecision(2)) + '%';
      return host.prob(p);
    }
    function plan() {
      /* 終了した旅は次の1回が完了するまで保存。キャンセルしても前回の記録を失わない。 */
      var run = log.length === 3 ? [] : log, used = ids(run), i = run.length;
      var last = i ? run[i - 1].range : '', locked = switched(run) > 0;
      var options = ranges.filter(function (r) { return !locked || r.id === last; }).map(function (r) {
        var known = r.kinds.filter(function (e) { return host.rec.seen[e.id] > 0; });
        var different = r.kinds.filter(function (e) { return used.indexOf(e.id) < 0; });
        var unseen = r.kinds.filter(function (e) { return !host.rec.seen[e.id]; });
        /* 1 - p ではごく小さい確率を失う。図鑑未登録の出生数は直接合算。 */
        var newChance = host.weight(unseen) / r.total;
        var chance = distinct(different, r.total, 3 - i);
        return { id: r.id, name: r.name, known: known.length, size: r.kinds.length,
          odds: percent(chance, i === 2 && different.length === r.kinds.length),
          fresh: percent(newChance, !known.length), switching: i > 0 && last !== r.id,
          mark: marks[r.id] || 0, enough: different.length >= 3 - i };
      });
      return { round: i + 1, last: last, locked: locked, repeat: used.length < i, options: options };
    }
    function begin(range) {
      if (pending || !plan().options.some(function (o) { return o.id === range; })) return false;
      pending = range;
      return true;
    }
    function finish(id, first) {
      if (!pending || !accepts(pending, id)) return false;
      if (log.length === 3) log = [];
      log.push({ id: id, range: pending, first: !!first });
      pending = '';
      mergeBook();
      recordMarks();
      /* store 側が例外を処理。書き込み不可なら今の画面のまま遊べる。 */
      host.store.set(key, JSON.stringify(log));
      host.store.set(bookKey, JSON.stringify(marks));
      return true;
    }
    return { report: report, plan: plan, begin: begin, finish: finish, cancel: function () { pending = ''; } };
  }
};
