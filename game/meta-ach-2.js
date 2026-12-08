/* 生まれる確率：実績の表（その2。珍しさ・生き延びる・時間・回数）。形と決まりは meta-ach-1.js の先頭に書いてある。 */
(function () {
  var A = window.RO_META.A, YR = 31557600;
  function ge(key, to) { return function (c) { return [Math.min(c.st[key], to), to]; }; }
  function rare(id, n, d, lim, sec) { A(id, n, d, function (c) { return c.st.rare <= lim; }, sec ? { sec: sec } : {}); }

  rare('rare6', ['100万分の1の命', 'One in a million'], ['全生物の中で 1/100万より低い確率の生き物に生まれる', 'Be born as a life with odds below 1 in a million among all life'], 1e-6, ['珍しい転生', 'Rare rebirths']);
  rare('rare12', ['1兆分の1の命', 'One in 10¹²'], ['全生物の中で 1/1兆より低い確率の生き物に生まれる', 'Be born as a life with odds below 1 in 10¹² among all life'], 1e-12);
  rare('rare16', ['1京分の1の命', 'One in 10¹⁶'], ['全生物の中で 1/1京より低い確率の生き物に生まれる', 'Be born as a life with odds below 1 in 10¹⁶ among all life'], 1e-16);
  rare('rare20', ['1垓分の1の命', 'One in 10²⁰'], ['全生物の中で 1/1垓より低い確率の生き物に生まれる', 'Be born as a life with odds below 1 in 10²⁰ among all life'], 1e-20);

  A('narrow3', ['千に一つの生き残り', 'One in a thousand'], ['結果の「ここまで生き延びる割合」が 1/1000 以下になる', 'End a life whose survival odds, shown in the result, are 1 in 1,000 or lower'],
    function (c) { return c.st.narrow <= 1e-3; }, { sec: ['生き延びる', 'Surviving'] });
  A('narrow6', ['百万に一つの生き残り', 'One in a million'], ['結果の「ここまで生き延びる割合」が 1/100万 以下になる', 'End a life whose survival odds, shown in the result, are 1 in a million or lower'],
    function (c) { return c.st.narrow <= 1e-6; });

  A('age1', ['1年を生きる', 'A whole year'], ['ひとつの一生で、1年以上生きる', 'Live a year or longer in one life'],
    function (c) { return c.st.age >= YR; }, { sec: ['長い一生', 'Long lives'] });
  A('age10', ['10年を生きる', 'A decade'], ['ひとつの一生で、10年以上生きる', 'Live ten years or longer in one life'],
    function (c) { return c.st.age >= 10 * YR; });
  A('age100', ['100年を生きる', 'A century'], ['ひとつの一生で、100年以上生きる', 'Live a hundred years or longer in one life'],
    function (c) { return c.st.age >= 100 * YR; });

  A('play10', ['10回の転生', '10 rebirths'], ['10回、一生を最後まで生きる', 'Live 10 lives to their end'],
    function (c) { return c.st.n >= 10; }, { p: ge('n', 10), sec: ['くり返し', 'Keep going'] });
  A('play50', ['50回の転生', '50 rebirths'], ['50回、一生を最後まで生きる', 'Live 50 lives to their end'],
    function (c) { return c.st.n >= 50; }, { p: ge('n', 50) });
  A('causes10', ['10通りの最期', '10 ways to go'], ['10種類の死因を見る', 'See 10 different causes of death'],
    function (c) { return c.st.causes >= 10; }, { p: ge('causes', 10) });
  A('causes30', ['30通りの最期', '30 ways to go'], ['30種類の死因を見る', 'See 30 different causes of death'],
    function (c) { return c.st.causes >= 30; }, { p: ge('causes', 30) });
  A('causes60', ['60通りの最期', '60 ways to go'], ['60種類の死因を見る', 'See 60 different causes of death'],
    function (c) { return c.st.causes >= 60; }, { p: ge('causes', 60) });
  A('scopes6', ['いろいろな範囲', 'Many ranges'], ['6つの範囲（全生物・鳥・人間など）で転生する', 'Be reborn in 6 different ranges (all life, birds, humans…)'],
    function (c) { return c.st.scopes >= 6; }, { p: ge('scopes', 6) });
})();
