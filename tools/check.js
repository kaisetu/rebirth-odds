#!/usr/bin/env node
/*
  index.html の動作確認（スマホ縦画面の大きさ）。タイトルから結果画面まで何回か遊び、
  コンソールのエラーと、結果画面まで進めたかを JSON で出す。問題がなければ終了コード 0。
  実績（保存と判定）と、一生の出来事（出来事を1つ出して帯が出るか・演出20種が描けるか・結果画面に「この一生の物語」が出るか）も確かめる。
  演出（game/fx*.js）：転生の降下が出るか・11の場面が描けるか（1コマの秒数も出す）・結果画面の順次表示が付くか・効果音の道具が動くか。
  window.__inochikuji（自動チェック用のフック）を使う。Playwright が必要。

  使い方:
    node tools/check.js
    node tools/check.js --entries=ant,pro,human,tree --lang=en-US --size=375x667 --shots=/tmp/shots

    --entries  遊ぶ種類の id をカンマ区切りで（human は「人間」の範囲で国もくじ引き。scope:bird のように書くと、その範囲でくじ引き。既定: ant,pro,human）
    --lang     ja-JP（既定）か en-US
    --size     画面の大きさ（既定: 390x844）
    --shots    スクリーンショットを保存するフォルダ（等倍。見た目を変えたときだけ使う）
*/
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const args = {};
process.argv.slice(2).forEach(a => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); if (m) args[m[1]] = m[2] === undefined ? true : m[2]; });
const entries = String(args.entries || 'ant,pro,human').split(',').filter(Boolean);
const lang = String(args.lang || 'ja-JP');
const size = String(args.size || '390x844').split('x').map(Number);
const shots = args.shots ? String(args.shots) : null;
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: lang });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  const shot = async name => { if (shots) await page.screenshot({ path: path.join(shots, name + '.png') }); };

  await page.goto(url);
  await page.waitForTimeout(500);
  await shot('0-title');
  /* the collection, the data sheet and the achievements sheet (game/meta*.js) open and close */
  for (const pair of [['#btnZukan', '#btnZkClose'], ['#btnData', '#btnAbClose'], ['#btnMeta', '#btnMtClose']]) { await page.tap(pair[0]); await page.waitForTimeout(150); await page.tap(pair[1]); }

  const runs = [];
  for (let n = 0; n < entries.length; n++) {
    const id = entries[n], t0 = Date.now();
    await page.evaluate(k => { const H = window.__inochikuji; if (k === 'human') H.setScope('human'); else if (k.indexOf('scope:') === 0) H.setScope(k.slice(6)); else { H.setScope('all'); H.force(k); } }, id);
    await page.tap(n === 0 ? '#btnStart' : '#btnRetry');
    /* the first lottery runs its whole animation; the others are skipped with a tap */
    /* the descent (game/fx-dive.js) shows on the lottery screen before the reveal card: look for its canvas */
    let diveSeen = false; const seeDive = async () => { diveSeen = diveSeen || await page.evaluate(() => !!document.getElementById('fxDive')); };
    if (n === 0) { for (let i = 0; i < 80 && await page.isHidden('#reveal'); i++) { await seeDive(); await page.waitForTimeout(200); } }
    else { await page.waitForTimeout(300); await page.tap('#lottery'); await seeDive(); }
    await shot(n + 1 + '-' + id + '-a-reveal');
    await page.tap('#btnLive');
    await page.waitForTimeout(800);
    await shot(n + 1 + '-' + id + '-b-life');
    /* life events (game/events*.js): one is shown on the spot with a banner; the story box shows on the result screen */
    /* the banner is read in the same breath: at ×3 the next stage can put its own banner over it within a quarter of a second */
    const evFired = await page.evaluate(() => { const ok = window.__inochikuji.fireEvent(); return { ok: ok === true, banner: (document.getElementById('bannerTxt') || {}).textContent || '' }; });
    await page.waitForTimeout(250);
    const evNow = await page.evaluate(() => ({ e: window.__inochikuji.events() }));
    await shot(n + 1 + '-' + id + '-b2-event');
    /* ×3 carries over from the last life and drops back to ×1 in stages where the creature can protect itself; this check keeps it on to finish quickly */
    if ((await page.evaluate(() => window.__inochikuji.state().speed)) < 2) await page.tap('#btnSpeed');
    await page.evaluate(() => window.__inochikuji.setAuto('smart'));
    let st = null;
    for (let i = 0; i < 1200; i++) {
      st = await page.evaluate(() => window.__inochikuji.state()); if (st.phase === 'result') break;
      if (st.phase === 'life' && st.speed < 2) await page.tap('#btnSpeed');
      await page.waitForTimeout(200);
    }
    await page.evaluate(() => window.__inochikuji.setAuto(null));
    await page.waitForTimeout(300);
    const res = await page.evaluate(() => ({ rows: document.querySelectorAll('#resFacts > div').length, zooms: document.querySelectorAll('#resFacts .zm').length, story: document.querySelectorAll('#resStory li').length, storyShown: !!document.getElementById('resStory') && !document.getElementById('resStory').hidden, fxr: document.getElementById('result').classList.contains('fxr') }));
    await shot(n + 1 + '-' + id + '-c-result');
    runs.push({ entry: st.entry, reached: st.phase === 'result', cause: st.cause, size: st.size, rows: res.rows, zooms: res.zooms, seconds: Math.round((Date.now() - t0) / 1000), events: { fired: evFired.ok, banner: /^◇/.test(evFired.banner), n: evNow.e ? evNow.e.n : 0, story: res.story, storyShown: res.storyShown }, fx: { dive: diveSeen, result: res.fxr } });
  }
  /* ×3 carries over into the next life, but drops back to ×1 when the creature can protect itself (a bacterium can, from its first stage) */
  await page.evaluate(() => { const H = window.__inochikuji; H.setSpeed(3); H.setScope('all'); H.force('strep'); });
  await page.tap('#btnRetry'); await page.waitForTimeout(300); await page.tap('#lottery'); await page.waitForTimeout(300);
  await page.tap('#btnLive'); await page.waitForTimeout(300);
  const sp = await page.evaluate(() => window.__inochikuji.state());
  const speedOk = sp.entry === 'strep' && sp.act === true && sp.speed === 1;
  /* achievements and records: the first finished life unlocks "first" and is saved under inochikuji.meta */
  const meta = await page.evaluate(() => window.__inochikuji.meta());
  const metaOk = !!(meta && meta.ready && meta.done.indexOf('first') >= 0 && meta.saved > 0);
  /* the 20 canvas effects of the events (game/events-fx.js) draw without throwing, at the start, the middle and the end of their run */
  const fxCheck = await page.evaluate(() => {
    const V = window.RO_EV, out = { n: 0, errors: [] };
    if (!V || !V.fx) return { n: 0, errors: ['RO_EV.fx がない'] };
    const c = document.createElement('canvas'); c.width = 360; c.height = 640; const g = c.getContext('2d');
    Object.keys(V.fx).forEach(k => [0, 0.5, 1].forEach(p => { try { g.save(); V.fx[k](g, p, 3.7 + p, { x: 0, y: 0, w: 360, h: 640 }, p); g.restore(); out.n++; } catch (e) { out.errors.push(k + ': ' + e.message); } }));
    return out;
  });
  const evState = await page.evaluate(() => window.__inochikuji.events());
  /* the descent draws at 11 moments for 3 kinds without throwing (cost per frame on a phone-sized canvas is reported); the sound tools run */
  const diveCheck = await page.evaluate(() => {
    const F = window.RO_FX, out = { n: 0, ms: 0, errors: [] };
    if (!F || !F.test || !F.test.dive) return { n: 0, ms: 0, errors: ['RO_FX.test.dive がない'] };
    const c = document.createElement('canvas'); c.width = 390; c.height = 844; const g = c.getContext('2d'), L = window.RO_SP.list, es = [L[0], L[Math.floor(L.length / 2)], L[L.length - 1]], t0 = performance.now();
    es.forEach(e => { for (let i = 0; i <= 10; i++) { try { F.test.dive(g, 390, 844, e, i / 10); out.n++; } catch (err) { out.errors.push(e.id + ' ' + i + ': ' + err.message); } } });
    out.ms = +((performance.now() - t0) / Math.max(1, out.n)).toFixed(2);
    try { const S = F.snd; S.dive(1); S.emerge(); S.stage(3); S.soul(); S.result({ newKind: true }); S.result({}); S.amb('sea'); S.amb('soil'); S.amb(null); } catch (err) { out.errors.push('snd: ' + err.message); }
    return out;
  });
  const fxOk = diveCheck.errors.length === 0 && diveCheck.n === 33 && runs.every(r => r.fx.dive && r.fx.result);
  const evOk = !!(evState && evState.ready && !evState.off && evState.events > 0 && fxCheck.errors.length === 0 && runs.every(r => r.events.fired && r.events.banner && r.events.n >= 1 && r.events.storyShown && r.events.story >= 2));
  await browser.close();
  const ok = errors.length === 0 && speedOk && metaOk && evOk && fxOk && runs.every(r => r.reached && r.rows > 0);
  console.log(JSON.stringify({ ok: ok, lang: lang, size: size.join('x'), runs: runs, speedDropsInActStage: speedOk, meta: { ok: metaOk, unlocked: meta ? meta.done.length : 0, total: meta ? meta.total : 0 }, events: { ok: evOk, table: evState ? evState.events : 0, fxDrawn: fxCheck.n, fxErrors: fxCheck.errors }, fx: { ok: fxOk, diveFrames: diveCheck.n, diveMsPerFrame: diveCheck.ms, errors: diveCheck.errors }, errors: errors }, null, 1));
  process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
