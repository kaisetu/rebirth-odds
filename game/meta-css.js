/* 生まれる確率：実績と記録の画面の CSS（meta-ui.js が読み込み時に <style> として足す）。既存の色の変数（--paper・--mist・--gold・--mint・--hair）と .sheet・.chip・.zk-g などを使う。 */
(window.RO_META = window.RO_META || { ACH: [] }).CSS =
  '.mt-row{display:grid;grid-template-columns:1fr auto;gap:.1em .8em;align-items:baseline;padding:.55em .1em;border-bottom:1px solid var(--hair)}' +
    '.mt-row .l{font-size:.72em;color:var(--mist);font-weight:800}.mt-row .v{font:800 .86em/1.3 var(--font-num);text-align:right;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}' +
    '.mt-row .s{grid-column:1/3;font-size:.7em;color:var(--mist);font-weight:700;text-align:right}' +
    '.ach{display:grid;grid-template-columns:1.3em 1fr auto;gap:.15em .55em;align-items:start;padding:.55em .6em;border:1px solid var(--hair);border-radius:.7em;background:rgba(241,244,251,.04)}' +
    '.ach .ic{font-size:.9em;line-height:1.3;color:var(--mist)}.ach .nm{font-size:.8em;font-weight:800;line-height:1.3;overflow-wrap:anywhere}' +
    '.ach .ds{display:block;font-size:.66em;line-height:1.5;color:var(--mist);font-weight:700;margin-top:.15em;overflow-wrap:anywhere}' +
    '.ach .pg{font:800 .7em/1.4 var(--font-num);color:var(--mist);white-space:nowrap}.ach.done{border-color:rgba(255,212,121,.45);background:rgba(255,212,121,.07)}' +
    '.ach.done .ic,.ach.done .pg{color:var(--gold)}.ach.next{border-color:rgba(143,240,200,.55)}' +
    '.mt-bar{height:.28em;border-radius:1em;background:rgba(241,244,251,.12);overflow:hidden;margin:.3em 0 .1em}.mt-bar i{display:block;height:100%;background:var(--mint);border-radius:1em}' +
    '.mt-groups{display:flex;flex-wrap:wrap;gap:.3em;margin-bottom:.3em}.mt-g{font-size:.66em;font-weight:800;padding:.35em .6em;border-radius:2em;border:1px solid var(--hair);color:var(--mist)}' +
    '.mt-g.on{color:var(--paper);border-color:rgba(143,240,200,.5);background:rgba(143,240,200,.1)}' +
    '.mt-goal{font-size:.74em;line-height:1.5;color:var(--paper);background:rgba(143,240,200,.08);border:1px solid rgba(143,240,200,.35);border-radius:.7em;padding:.5em .7em}.mt-goal b{color:var(--mint)}' +
    '.meta-line{font-size:.74em;color:var(--mist);line-height:1.5;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}' +
    '#resAch{width:100%;display:grid;gap:.4em;text-align:left}.ach-new{border:1px solid rgba(255,212,121,.55);background:rgba(255,212,121,.09);border-radius:.8em;padding:.6em .75em;display:grid;gap:.35em;animation:achIn .5s ease-out both}' +
    '.ach-new h3{margin:0;font:800 .78em/1.2 var(--font-body);color:var(--gold)}.ach-new b{display:block;font-size:.84em;font-weight:800;line-height:1.35}' +
    '.ach-new small{display:block;font-size:.68em;color:var(--mist);font-weight:700;line-height:1.45}.ach-sum{font-size:.7em;color:var(--mist);text-align:center;line-height:1.5}' +
    '@keyframes achIn{from{opacity:0;transform:translateY(.4em)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.ach-new{animation:none}}' +
    /* forced-colors（ハイコントラスト）：色だけの区別が消えないよう、システムカラーと outline の線種で示す */
    '@media (forced-colors:active){.mt-bar{border:1px solid CanvasText;background:Canvas}.mt-bar i{background:Highlight!important}' +
    '.mt-g.on{outline:2px solid Highlight;outline-offset:-1px}' +
    '.ach.done,.ach-new{outline:2px solid Highlight;outline-offset:-2px}' +
    '.ach.next{outline:2px dashed CanvasText;outline-offset:-2px}' +
    '.mt-goal{border:1px solid CanvasText}' +
    /* 印刷：背景は刷られない前提で、白地に黒文字へ。行や札はページの境目で割らない */
    '@media print{.ach,.mt-row,.mt-g,.mt-goal,.ach-new,.meta-line{--paper:#000;--mist:#444;--gold:#000;--mint:#000;--hair:#999;color:#000;background:none;box-shadow:none;break-inside:avoid}' +
    '.ach{border:1px solid #999}.ach.done{border:1.5px solid #000}.ach.next{border:1.5px dashed #333}' +
    '.mt-goal,.ach-new{border:1.5px solid #000}.ach-new{animation:none;opacity:1;transform:none}' +
    '.mt-bar{background:none;border:1px solid #000}.mt-bar i{background:#000;print-color-adjust:exact;-webkit-print-color-adjust:exact}' +
    '.mt-g{border:1px solid #999;color:#444}.mt-g.on{border:2px solid #000;color:#000}}';
