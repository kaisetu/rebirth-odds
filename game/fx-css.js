/* 生まれる確率：演出の刷新の見た目（fx.js のあとに読む）。動きを減らす設定のときは、JS がクラスを付けないので動かない（念のため CSS でも止める）。 */
window.RO_FX.css([
  '@keyframes fxUp{from{opacity:0;transform:translateY(.6em)}to{opacity:1;transform:none}}',
  '@keyframes fxPop{0%{opacity:0;transform:scale(.5)}60%{opacity:1;transform:scale(1.1)}100%{opacity:1;transform:none}}',
  '@keyframes fxRing{0%{box-shadow:0 0 0 0 var(--fxc,#8ff0c8)}100%{box-shadow:0 0 0 1.2em transparent}}',
  '@keyframes fxIn{from{opacity:0;transform:translateY(1.2em) scale(.97)}to{opacity:1;transform:none}}',
  '@keyframes fxBadge{0%{opacity:0;transform:scale(.4)}55%{opacity:1;transform:scale(1.18)}100%{opacity:1;transform:none}}',
  /* 当選の画面：上から順に出る（どれも「backwards」なので、動かなくても文字は消えたままにならない） */
  '#reveal.fxs #revPath{animation:fxUp .45s 0s backwards}',
  '#reveal.fxs #revName{animation:fxUp .45s .08s backwards}',
  '#reveal.fxs #revCanvas{border-radius:50%;animation:fxPop .65s .02s backwards,fxRing .9s .5s ease-out}',
  '#reveal.fxs .prob{animation:fxUp .45s .3s backwards}',
  '#reveal.fxs #revBirths{animation:fxUp .45s .42s backwards}',
  '#reveal.fxs #revFact{animation:fxUp .45s .52s backwards}',
  '#reveal.fxs #btnLive{animation:fxUp .4s .62s backwards}',
  /* 結果画面：枠が入り、行が順に出て、記録の札がはねる */
  '#result.fxr .card{animation:fxIn .42s cubic-bezier(.2,.9,.3,1) backwards}',
  '#result.fxr #resWhere{animation:fxUp .4s .12s backwards}',
  '#result.fxr #resCause{animation:fxUp .4s .26s backwards}',
  '#result.fxr .life-lbl,#result.fxr .big{animation:fxUp .4s .4s backwards}',
  '#result.fxr #resPct{animation:fxUp .4s .75s backwards}',
  '#result.fxr .badge{animation:fxBadge .6s 1s backwards}',
  '#result.fxr #resFacts>div{animation:fxUp .35s calc(.9s + var(--i,0) * .05s) backwards}',
  /* 降下の演出：くじの画面に全画面の canvas をかさねる。終わるまで、くじの札は隠し、背景の暗幕は外す */
  '#fxDive{position:absolute;inset:0;width:100%;height:100%;z-index:6;display:block;cursor:pointer}',
  '#lottery{transition:background-color .35s}',
  '#lottery.fxrun{background:transparent}',
  '#lottery.fxrun .card{visibility:hidden}',
  /* 表示環境への対応：ハイコントラストでは輪（box-shadow）が消えるので outline で示し、印刷では遅延中の文字が消えたままにならないよう止める */
  '@media (forced-colors:active){#reveal #revCanvas{outline:2px solid Highlight;outline-offset:2px}' +
  '#result .badge{outline:1px solid Highlight;outline-offset:-1px}' +
  '#reveal .card,#result .card{border-color:CanvasText}}',
  '@media print{#reveal.fxs *,#result.fxr *,#result.fxr .card{animation:none!important}#fxDive{display:none!important}#lottery.fxrun .card{visibility:visible!important}}',
  '@media (prefers-reduced-motion:reduce){#reveal.fxs *,#result.fxr *,#result.fxr .card{animation:none!important}#lottery{transition:none}}'
].join('\n'));
