/* 生まれる確率：死因の名前（その2）。causes.js が10KB に近いので、2026-12-07 以降に足す死因はここに書く。
   causes.js のあとに読み込まれ、同じ表（RO_DATA.CAUSE）に足される。形・直すときの決まりは causes.js と同じ
   （死因の記号: [['日本語', 'English'], '絵の名前' または null]。記号は生き物の表から使われているので変えない）。 */
/* 追加専用ファイルなので、既存キー（causes.js や二重読み込み）と
   衝突したら上書きせず、警告を出して既存の表示を守る。表全体は凍結しない
   （後続の causes-3.js 等が同じ表へ足せるように）。 */
(function () {
  var table = window.RO_DATA.CAUSE;
  var extra = {
    lambIll: [['子ひつじのうちに、寒さ・飢え・病気で死んだ', 'Died as a lamb (cold, hunger or illness)'], null],
    kidIll: [['子ヤギのうちに、寒さ・飢え・病気で死んだ', 'Died as a kid (cold, hunger or illness)'], null],
    duckIll: [['ひなのうちに、病気やけがで死んだ', 'Died as a duckling (illness or injury)'], null],
    flockIll: [['放牧や飼育のなかで、病気・けが・寒さで死んだ', 'Died on the farm or at pasture (disease, injury, cold)'], null],
    eatenRye: [['収穫され、黒パンやウイスキーの原料・家畜のえさになった', 'Harvested and used for dark bread, whisky or animal feed'], null]
  };
  var keys = Object.keys(extra);
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      if (typeof console !== 'undefined' && typeof console.warn === 'function') {
        console.warn('[causes-2.js] 死因キー "' + key + '" は既に登録されているため、既存値を保持します。');
      }
      continue;
    }
    table[key] = extra[key];
  }
})();
