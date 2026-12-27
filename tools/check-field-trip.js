#!/usr/bin/env node
/* 調査の旅の回帰テスト。node tools/check-field-trip.js [--shots=保存先]
   既存のフックで種類を選ぶ。一生は本物の更新処理、クリック・キー入力はブラウザの操作。 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const url = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
const shots = (process.argv.find(s => s.startsWith('--shots=')) || '').slice(8);
if (shots) fs.mkdirSync(shots, { recursive: true });
const rec = { n: 4, seen: { human: 2, ant: 2 }, scope: 'fish', rare: 1e-25, minS: 0.12,
  best: 92, bestBy: { ant: 92, human: 30 }, minBy: { ant: 0.12, human: 0.5 } };

async function test(browser, ja, denied) {
  const language = ja ? 'ja-JP' : 'en-US', label = denied ? 'blocked' : ja ? 'ja' : 'en';
  const viewport = denied ? { width: 320, height: 568 } :
    ja ? { width: 390, height: 844 } : { width: 1280, height: 800 };
  const touch = ja || denied;
  const p = await browser.newPage({ viewport, locale: language, isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' });
  p.setDefaultTimeout(8000);
  const errors = [], requests = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (['error','warning'].includes(m.type())) errors.push(m.text()); });
  p.on('request', r => { if (!r.url().startsWith('file:')) requests.push(r.url()); });
  const shot = async name => { if (shots) await p.screenshot({ path: path.join(shots, label + '-' + name + '.png') }); };
  const press = async selector => {
    if (touch) return p.tap(selector);
    await p.focus(selector); await p.keyboard.press('Enter');
  };
  const read = key => p.evaluate(k => JSON.parse(localStorage.getItem('inochikuji.' + k)), key);
  const state = () => p.evaluate(() => window.__inochikuji.state());
  const scope = id => '#tripRanges [data-range="' + id + '"]';
  const active = async () => p.locator('#tripRanges [aria-pressed=true]').getAttribute('data-range');
  const inside = async () => assert(await p.evaluate(() =>
    ['tripPlan', 'tripBody', 'tripRanges', 'tripGo'].every(id => {
      const el = document.getElementById(id);
      const b = el.getBoundingClientRect();
      return el.scrollWidth <= el.clientWidth + 1 && b.left >= 0 && b.right <= innerWidth + 1
        && (id !== 'tripGo' || (b.top >= 0 && b.bottom <= innerHeight && b.height >= 38));
    })));
  if (denied) await p.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Unavailable'); } });
  });
  await p.goto(url);
  if (!denied) {
    await p.evaluate(r => {
      localStorage.setItem('inochikuji.rec', JSON.stringify(r));
      localStorage.setItem('inochikuji.sound', '0');
      localStorage.setItem('inochikuji.trip.v1', '{bad');
    }, rec);
    await p.reload();
  }
  await shot('0-home');
  await press('#btnTrip');
  await inside();
  assert.equal(await active(), denied ? 'all' : rec.scope);
  assert.equal(await p.locator('#tripRanges button').count(), 11);
  /* 独立計算：3回の並びをすべて列挙し、各範囲の表示と比較。 */
  const odds = await p.evaluate(() => Array.from(document.querySelectorAll('#tripRanges button'), b => {
    const weights = Object.values(window.__inochikuji.entryOdds(b.dataset.range));
    let chance = 0;
    for (let i = 0; i < weights.length; i++) for (let j = 0; j < weights.length; j++) {
      if (i === j) continue;
      for (let k = 0; k < weights.length; k++) if (k !== i && k !== j) chance += weights[i]*weights[j]*weights[k];
    }
    return [100 * chance, b.querySelector('b').textContent];
  }));
  for (const [expected, text] of odds) {
    const tol = expected >= 10 ? 0.0501 : expected >= 1 ? 0.0051 : Math.max(0.0001, expected * 0.051);
    assert(Math.abs(parseFloat(text.replace('<','')) - expected) <= tol, expected + ' / ' + text);
  }
  await press(scope('human'));
  assert((await p.textContent('#tripFresh')).endsWith(denied ? ' 100%' : ' 0%'));
  await shot('1-plan');
  await press('#tripHelp summary');
  assert(await p.locator('#tripHelp p').isVisible());
  assert.equal((await state()).phase, 'title');
  await p.keyboard.press('Escape');
  assert.equal((await state()).phase, 'title');
  assert.equal((await state()).scope, denied ? 'all' : rec.scope);
  if (!denied) assert.deepEqual(await read('rec'), rec);
  // 中断は回数を消費しない。通常の範囲とセーブはそのまま。
  await press('#btnTrip'); await press(scope('human')); await press('#tripGo');
  await press('#lottery'); await p.waitForSelector('#btnLive'); await press('#btnLive');
  await press('#btnPause'); await press('#btnQuit');
  assert.equal((await state()).scope, denied ? 'all' : rec.scope);
  if (!denied) assert.deepEqual(await read('rec'), rec);

  async function play(id, range, n) {
    await press(scope(range));
    if (id !== 'human') await p.evaluate(k => window.__inochikuji.force(k), id);
    await press('#tripGo');
    assert.equal((await state()).scope, range);
    await press('#lottery');
    await p.waitForSelector('#btnLive');
    assert((await p.textContent('#tripLife')).endsWith(n + ' / 3'));
    assert.equal((await state()).entry, id);
    await press('#btnLive');
    await p.waitForFunction(() => {
      const h = window.__inochikuji, s = h.state();
      if (s.phase === 'life' && s.speed === 1) h.setSpeed(3);
      return s.phase === 'result';
    }, null, { timeout: 130000, polling: 120 });
    assert.equal(await p.locator('#tripResult canvas').count(), n);
    assert.equal(await p.locator('#tripResult li').count(), 3);
    assert(await p.locator('#resFacts > div').count() > 0);
    assert(await p.locator('#resSrc').innerText());
    await shot('result' + n);
    if (!denied) {
      const r = await read('rec');
      assert.equal(r.n, rec.n + n); assert.equal(r.scope, rec.scope);
      assert.deepEqual(Object.keys(r).sort(), Object.keys(rec).sort());
      assert.equal(r.seen.ant, 2); assert.equal(r.bestBy.ant, 92); assert.equal(r.minBy.ant, 0.12);
      assert.equal(await read('sound'), 0); assert((await read('meta')).ach.first);
      assert.equal((await read('trip.v1')).length, n);
    }
  }
  await press('#btnTrip'); await play('human', 'human', 1);
  await press('#btnTitle');
  assert.equal((await state()).scope, denied ? 'all' : rec.scope);
  if (!denied) await p.reload();
  await shot('resume-home');
  await press('#btnTrip'); await inside();
  assert.equal(await active(), 'human');
  assert.equal(await p.textContent(scope('human') + ' b'), '0%');
  assert.equal(await p.locator('#tripPreview canvas').count(), 1);
  await shot('2-resume');
  if (!denied) {
    await play(ja ? 'broiler' : 'human', ja ? 'bird' : 'human', 2);
    await press('#btnRetry'); await inside();
    assert.equal(await p.locator('#tripRanges button').count(), ja ? 1 : 11);
    assert.equal(await active(), ja ? 'bird' : 'human');
    if (!ja) assert.equal(await p.textContent(scope('bird') + ' b'), '100%');
    if (ja) {
      await p.setViewportSize({width:568,height:320});
      await inside();
      assert(await p.locator('#tripRanges > button:only-child').evaluate(b => {
        const area = document.getElementById('tripBody').getBoundingClientRect();
        const odds = b.querySelector('b').getBoundingClientRect();
        const btn = b.getBoundingClientRect();
        return btn.height >= 44 && odds.bottom <= area.bottom && odds.top >= area.top;
      }), '横向き・切替済の最終回で確率まで見える');
      await p.setViewportSize(viewport);
    }
    await shot('3-shift');
    await play('layer', 'bird', 3);
    const target = ja ? '3/3' : '2/3';
    assert((await p.textContent('#tripResult strong')).includes(target));
    assert.equal(await p.locator('#tripResult .duplicate').count(), ja ? 0 : 1);
    assert.equal((await read('trip.v1')).filter(x => x.first).length, ja ? 2 : 1);
    await press('#btnRetry');
    assert.equal(await p.locator('#tripRanges button').count(), 11);
    await press('#btnTripClose'); await press('#btnTitle');
    assert.equal((await state()).scope, 'fish');
    assert.equal(await p.textContent('#btnRetry'), ja ? 'もう一度転生' : 'Reborn again');
    assert.equal((await read('trip.v1')).length, 3);
    await p.evaluate(() => window.__inochikuji.force('cod'));
    await press('#btnStart'); await press('#lottery'); await p.waitForSelector('#btnLive');
    assert(await p.locator('#tripLife').isHidden());
    assert.equal((await state()).scope, 'fish'); assert.equal((await state()).entry, 'cod');
    await press('#btnLive'); await press('#btnPause'); await press('#btnQuit');
    assert.equal((await read('trip.v1')).length, 3);
  }
  assert.deepEqual(errors, []); assert.deepEqual(requests, []);
  await p.close();
  return { label, viewport, testedRanges: odds.length, rounds: denied ? 1 : 3, errors, requests };
}

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const runs = await Promise.all([test(browser, true, false), test(browser, false, false), test(browser, false, true)]);
    console.log(JSON.stringify({ ok: true, runs }, null, 2));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
