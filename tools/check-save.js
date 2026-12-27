#!/usr/bin/env node
/*
  保存互換性の回帰検査。実際の index.html を、各ケース専用のブラウザ環境に開く。
  使い方: node tools/check-save.js [ケース名 ...]
  インストール済みの Chromium を使う場合は CHROMIUM_PATH に絶対パスを指定する。
*/
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const prefix = 'inochikuji.';
const meta = { v: 1, ach: { first: 117 }, x: { futureShelf: { value: 'keep' } } };
const standard = { best: 700, n: 3, seen: { pro: 2, ant: 1 }, bestBy: { pro: 90, ant: 700 }, minBy: { pro: 0.007, ant: 1e-7 }, rare: 0.001, minS: 1e-7, scope: 'bird', future: { version: 4 } };
const examples = [
  { name: 'legacy-without-minBy', legacy: true, rec: { best: 300, n: 4, seen: { pro: 3, strep: 1 }, bestBy: { pro: 210 }, rare: 0.0009, scope: 'bird' }, n: 4, seen: 2, scope: 'bird', keep: { seen: { pro: 3, strep: 1 }, bestBy: { pro: 210 } } },
  { name: 'current', rec: standard, n: 3, seen: 2, ant: 1, scope: 'bird', keep: { seen: { pro: 2 }, bestBy: { pro: 90 }, minBy: { pro: 0.007 } }, current: true },
  { name: 'null-collection', rec: { ...standard, seen: null }, n: 3, seen: 0, scope: 'bird', keep: { bestBy: { pro: 90 }, minBy: { pro: 0.007 } } },
  { name: 'null-best-scores', rec: { ...standard, bestBy: null }, n: 3, seen: 2, ant: 1, scope: 'bird', keep: { seen: { pro: 2 }, minBy: { pro: 0.007 } } },
  { name: 'array-maps', rec: { ...standard, seen: [], bestBy: [], minBy: [] }, n: 3, seen: 0, scope: 'bird' },
  { name: 'partial-map-values', rec: { best: -3, n: 4, seen: { pro: 2, strep: null, human: '2' }, bestBy: { pro: 90, strep: -1, human: '12' }, minBy: { pro: 0.002, strep: 2, human: null }, minS: null, rare: 2, scope: 9 }, n: 4, seen: 1, scope: 'all', keep: { seen: { pro: 2 }, bestBy: { pro: 90 }, minBy: { pro: 0.002 } }, damagedValues: true },
  { name: 'truncated-json', raw: '{', n: 0, seen: 0, scope: 'all' },
  { name: 'array-root', rec: [{ n: 9 }], n: 0, seen: 0, scope: 'all' },
  { name: 'healthy-artifact-snapshot', rec: standard, hot: { ...standard, n: 5, seen: { pro: 4, ant: 1 }, rare: 0.0003, scope: 'all' }, n: 5, seen: 2, ant: 1, scope: 'bird', keep: { seen: { pro: 4 }, bestBy: { pro: 90 }, minBy: { pro: 0.007 } }, hotRare: 0.0003 },
  { name: 'partial-artifact-snapshot', rec: standard, hot: { n: null, seen: [], bestBy: { pro: 'bad', ant: 800 }, minBy: null, rare: 0.0005 }, n: 3, seen: 2, ant: 1, scope: 'bird', keep: { seen: { pro: 2 }, bestBy: { pro: 90 }, minBy: { pro: 0.007 } }, hotBest: 800 },
  { name: 'write-denied', rec: standard, blocked: 'write', n: 3, seen: 2, ant: 1, scope: 'bird' },
  { name: 'storage-denied', blocked: 'all', n: 0, seen: 0, scope: 'all' },
];
const profiles = [
  { lang: 'ja-JP', label: '転生する', viewport: { width: 320, height: 568 } },
  { lang: 'en-US', label: 'Reborn', viewport: { width: 375, height: 667 } },
];
const expectStorage = (page) => page.evaluate(p => ({
  rec: localStorage.getItem(p + 'rec'),
  sound: localStorage.getItem(p + 'sound'),
  meta: localStorage.getItem(p + 'meta'),
  keys: Object.keys(localStorage).sort(),
}), prefix);
const state = page => page.evaluate(() => window.__inochikuji.state());
async function verify(browser, profile, ex) {
  const ctx = await browser.newContext({ viewport: profile.viewport, locale: profile.lang, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  try {
    const raw = ex.raw === undefined ? JSON.stringify(ex.rec) : ex.raw;
    await ctx.addInitScript(({ raw, meta, prefix, hot, blocked, legacy }) => {
      /* Seed exactly the first URL, so a reload cannot silently restore the fixture. */
      if (location.search === '?seed-save-check') {
        if (blocked !== 'all') {
          localStorage.setItem(prefix + 'rec', raw);
          localStorage.setItem(prefix + 'sound', '0');
          if (!legacy) localStorage.setItem(prefix + 'meta', JSON.stringify(meta));
        }
        if (hot) window.claude = { hot: { data: { rec: hot } } };
      }
      const denied = () => { throw new DOMException('storage denied for test', 'SecurityError'); };
      if (blocked === 'all') Object.defineProperty(window, 'localStorage', { get: denied });
      if (blocked === 'write') Storage.prototype.setItem = denied;
    }, { raw, meta, prefix, hot: ex.hot, blocked: ex.blocked, legacy: ex.legacy });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', req => { if (/^https?:/.test(req.url())) errors.push('unexpected network request'); });
    await page.goto(url + '?seed-save-check');
    assert.equal(await page.locator('#btnStart').textContent({ timeout: 3000 }), profile.label);
    const before = await state(page);
    assert.equal(before.phase, 'title');
    assert.equal(before.scope, ex.scope);
    assert.deepEqual([before.rec.n, before.rec.seen], [ex.n, ex.seen]);
    await page.tap('#btnZukan');
    assert.equal(await page.locator('#btnZkClose').isVisible(), true);
    await page.tap('#btnZkClose');
    const storedBefore = ex.blocked === 'all' ? null : await expectStorage(page);
    if (storedBefore) {
      assert.deepEqual([storedBefore.rec, storedBefore.sound], [raw, '0']);
      const m = JSON.parse(storedBefore.meta);
      if (ex.legacy) assert.ok(m.ach.first > 0); else assert.deepEqual(m, meta);
    }
    await page.evaluate(() => { const H = window.__inochikuji; H.setScope('all'); H.force('ant'); H.setSpeed(3); H.setAuto('smart'); });
    await page.tap('#btnStart');
    await page.evaluate(() => window.__inochikuji.skip());
    await page.tap('#btnLive');
    await page.waitForFunction(() => {
      const H = window.__inochikuji, s = H.state();
      if (s.phase === 'life' && s.speed < 2) H.setSpeed(3);
      return s.phase === 'result';
    }, null, { timeout: 35000, polling: 200 });
    const afterPlay = await state(page);
    assert.equal(afterPlay.entry, 'ant');
    assert.equal(afterPlay.rec.n, ex.n + 1, 'in-memory count at result');
    assert.deepEqual(errors, [], 'no browser errors before saving');
    const saved = ex.blocked === 'all' ? null : await expectStorage(page);
    if (!ex.blocked) {
      const j = JSON.parse(saved.rec), m = JSON.parse(saved.meta);
      for (const k of ['seen', 'bestBy', 'minBy']) {
        assert.ok(j[k] && typeof j[k] === 'object' && !Array.isArray(j[k]));
        for (const [id, expected] of Object.entries(ex.keep?.[k] || {})) assert.equal(j[k][id], expected);
        if (ex.damagedValues) for (const id of ['strep', 'human']) assert.ok(!Object.hasOwn(j[k], id));
      }
      assert.equal(j.n, ex.n + 1, 'stored count at result');
      assert.equal(j.seen.ant, (ex.ant || 0) + 1);
      assert.equal(j.scope, ex.scope);
      assert.equal(saved.sound, '0');
      assert.deepEqual(saved.keys, ['inochikuji.meta', 'inochikuji.rec', 'inochikuji.sound']);
      assert.equal(m.ach.first, JSON.parse(storedBefore.meta).ach.first);
      if (!ex.legacy) assert.deepEqual(m.x.futureShelf, meta.x.futureShelf);
      if (ex.rec?.future) assert.deepEqual(j.future, ex.rec.future);
      if (ex.current) {
        assert.ok(j.bestBy.ant >= standard.bestBy.ant);
        assert.ok(j.minBy.ant <= standard.minBy.ant);
        assert.ok(j.minS <= standard.minS);
      }
      if (ex.hotBest) assert.ok(j.bestBy.ant >= ex.hotBest);
      if (ex.hotRare) assert.ok(j.rare <= ex.hotRare);
    } else if (saved) assert.deepEqual(saved, storedBefore);
    await page.goto(url);
    await page.reload();
    assert.equal((await state(page)).phase, 'title');
    assert.equal((await state(page)).rec.n, ex.blocked ? ex.n : ex.n + 1, 'count after reopening and reloading');
    if (saved) assert.deepEqual(await expectStorage(page), saved);
    assert.deepEqual(errors, []);
  } finally {
    await ctx.close();
  }
}
(async () => {
  const names = process.argv.slice(2), selected = names.length ? examples.filter(ex => names.includes(ex.name)) : examples;
  assert.ok(selected.length > 0 && names.every(name => examples.some(ex => ex.name === name)), 'unknown case name');
  const folders = await Promise.all(profiles.map(async profile => {
    const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const out = [];
    try {
      for (const ex of selected) {
        try { await verify(browser, profile, ex); out.push({ case: ex.name, ok: true }); }
        catch (err) { out.push({ case: ex.name, ok: false, error: String(err) }); }
        console.error(profile.lang + ' ' + ex.name + ': ' + (out.at(-1).ok ? 'ok' : out.at(-1).error));
      }
    } finally { await browser.close(); }
    return { locale: profile.lang, screen: profile.viewport, cases: out };
  }));
  const cases = folders.flatMap(f => f.cases);
  const ok = cases.every(x => x.ok);
  console.log(JSON.stringify({ ok, count: cases.length, profiles: folders }, null, 2));
  process.exitCode = ok ? 0 : 1;
})().catch(err => { console.error(err); process.exitCode = 2; });
