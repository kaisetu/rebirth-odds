/* 生まれる確率：死因の名前（その3）。2026-12-09 以降に足す死因はここに書く。
   causes-2.js と同じく causes.js のあとに読み込まれ、同じ表（RO_DATA.CAUSE）に足される。形・直すときの決まりは causes.js と同じ
   （死因の記号: [['日本語', 'English'], '絵の名前' または null]。記号は生き物の表から使われているので変えない）。 */
/* 追加専用ファイルなので、既存キー（causes.js・causes-2.js や二重読み込み）と
   衝突したら上書きせず、警告を出して既存の表示を守る。表全体は凍結しない
   （将来の causes-4.js 等が同じ表へ足せるように）。 */
(function () {
  'use strict';
  var cause = window.RO_DATA.CAUSE;
  var additions = {
    eatenMaize: [['収穫され、食べ物・家畜のえさ・燃料になった', 'Harvested and used as food, animal feed or fuel'], null],
    eatenSoy: [['収穫され、油や豆腐・家畜のえさになった', 'Harvested and turned into oil, tofu or animal feed'], null],
    smoltDie: [['淡水の水槽で、病気や事故で死んだ', 'Died in a freshwater tank (disease or accident)'], null],
    cageDie: [['海のいけすで、病気・寄生虫・事故で死んだ', 'Died in a sea cage (disease, parasites or accident)'], null],
    eatenBarley: [['収穫され、ビールの麦芽・家畜のえさ・食べ物になった', 'Harvested and used for malt, animal feed or food'], null],
    eatenSorghum: [['収穫され、主食・家畜のえさ・お酒の原料になった', 'Harvested and used as food, animal feed or a brewing grain'], null],
    pressedRapeseed: [['収穫され、搾られて菜種油と家畜のえさ（かす）になった', 'Harvested and pressed into rapeseed (canola) oil and animal-feed meal'], null],
    pressedSunflower: [['収穫され、搾られてひまわり油になった', 'Harvested and pressed into sunflower oil'], null],
    eatenOats: [['収穫され、オートミールなどの食べ物・家畜のえさになった', 'Harvested and used as food such as oatmeal, or animal feed'], null]
  };
  Object.keys(additions).forEach(function (key) {
    if (Object.prototype.hasOwnProperty.call(cause, key)) {
      if (typeof console !== 'undefined' && typeof console.warn === 'function') {
        console.warn('causes-3.js: duplicate cause key skipped:', key);
      }
      return;
    }
    cause[key] = additions[key];
  });
})();
