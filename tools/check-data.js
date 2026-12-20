#!/usr/bin/env node
/*
  game/ の表（生き物・死因・人間の国・身長）の整合性を確かめる。ブラウザは使わず、数秒で終わる。
  表を直したあとに実行する：node tools/check-data.js（問題がなければ終了コード 0、JSON を出す）
  確かめること：
   - index.html の <script src="game/…"> のファイルがすべてあり、game/ のファイルがすべて読み込まれている
   - 死因：[['日本語', 'English'], '絵の名前' または null] の形、近づくものの種類が index.html の描画にあるか
   - 生き物：日英の組・出生数・段階（生存率 0〜1、時間、終わり方、分かれ道の割合の合計が1、行き先と死因の記号）・出典の略号・絵の名前（look。index.html の描画にない名前は既定の絵に落ちる）・色（#rrggbb。shade がその形を前提にする）
   - 人間：国・地域の行の形、出生数が多い順、所得グループ・地域の記号、身長の表と国の英語名の対応、年齢の列の長さ
   - 実績（game/meta-ach-*.js・events-ach.js）：id が重ならない記号か、名前と条件が日英の組か、f・p が動くか
   - 一生の出来事（game/events*.js）：id が重ならない記号か、日英の組・長さ、演出と種類の名前、なかま・年齢の指定、すべての生き物のすべての段階で出せる出来事があるか
  使い方：node tools/check-data.js [--root=別のフォルダ]（--root は試験用。既定はこのリポジトリ）
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const args = {};
process.argv.slice(2).forEach(a => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); if (m) args[m[1]] = m[2] === undefined ? true : m[2]; });
const root = args.root ? path.resolve(String(args.root)) : path.resolve(__dirname, '..');
const problems = [];
const bad = msg => { if (problems.length < 60) problems.push(msg); };

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="(game\/[^"]+)"><\/script>/g)].map(m => m[1]);
const onDisk = fs.readdirSync(path.join(root, 'game')).filter(f => f.endsWith('.js')).map(f => 'game/' + f);

srcs.forEach(s => { if (!onDisk.includes(s)) bad('index.html が読み込む ' + s + ' がない'); });
onDisk.forEach(f => { if (!srcs.includes(f)) bad(f + ' は index.html から読み込まれていない（<script src> を足す）'); });

const sandbox = { window: {} };
vm.createContext(sandbox);
srcs.forEach(s => {
  const p = path.join(root, s);
  if (!fs.existsSync(p)) return;
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: s }); } catch (e) { bad(s + ' を読み込めない：' + e.message); }
});
const D = sandbox.window.RO_DATA || {}, SP = sandbox.window.RO_SP || {};
const CAUSE = D.CAUSE || {}, LIST = SP.list || [];

const pair = v => Array.isArray(v) && v.length === 2 && v.every(x => typeof x === 'string' && x.length > 0);

/* 絵の名前（look・死因の近づくものの種類）は、index.html の描画（case '…' と look === '…'）にあるものだけ。
   ない名前は既定の絵に落ちて、書き間違いに気づけない。 */
const LOOKS = {};
[...html.matchAll(/(?:case|look ===) '([A-Za-z0-9]+)'/g)].forEach(m => { LOOKS[m[1]] = 1; });
if (!Object.keys(LOOKS).length) bad('index.html から絵の名前（case / look ===）を取り出せない');

/* causes */
Object.keys(CAUSE).forEach(k => {
  const v = CAUSE[k];
  if (!(Array.isArray(v) && pair(v[0]) && (v[1] === null || typeof v[1] === 'string'))) bad('死因 ' + k + ' の形が違う');
  else if (v[1] && !LOOKS[v[1]]) bad('死因 ' + k + ' の近づくものの種類 ' + v[1] + ' が index.html の描画にない');
});

/* species */
const srcBlock = (html.match(/var SRCN = \{[\s\S]*?\};/) || [''])[0];
const KINGS = ['bac', 'arc', 'pro', 'fun', 'pla', 'ani'];
const ids = {};
LIST.forEach(e => {
  const w = e.id || '(id なし)';
  if (ids[e.id]) bad('生き物の id が重なっている：' + e.id);
  ids[e.id] = 1;
  if (!KINGS.includes(e.k)) bad(w + '：k（界）が違う ' + e.k);
  if (typeof e.g !== 'string') bad(w + '：g（なかま）がない');
  if (!(e.w > 0)) bad(w + '：w（1年の出生数）が正の数でない');
  if (!pair(e.n)) bad(w + '：n（名前）が日英の組でない');
  if (e.id !== 'human' && !pair(e.hab)) bad(w + '：hab が日英の組でない');
  if (!pair(e.fact)) bad(w + '：fact が日英の組でない');
  if (!e.size) bad(w + '：size（大きさ）がない');
  if (e.look !== undefined && !LOOKS[e.look]) bad(w + '：look（絵の名前）' + e.look + ' が index.html の描画にない');
  if (!/^#[0-9a-fA-F]{6}$/.test(e.col || '')) bad(w + '：col（色）が #rrggbb の形でない：' + e.col);
  (String(e.src || '').split(' ').filter(Boolean)).forEach(k => { if (!new RegExp('\\b' + k + ':').test(srcBlock)) bad(w + '：出典の略号 ' + k + ' が index.html の SRCN にない'); });
  const st = e.st;
  if (st === null || st === undefined) { if (e.id !== 'human') bad(w + '：st（段階）がない'); return; }
  if (!Array.isArray(st) || !st.length) { bad(w + '：st が配列でない'); return; }
  st.forEach((s, i) => {
    const q = w + ' の段階' + (i + 1) + '（' + ((s.n && s.n[0]) || '名前なし') + '）';
    if (!pair(s.n)) bad(q + '：名前が日英の組でない');
    if (!(s.T > 0)) bad(q + '：T（実時間）が正の数でない');
    if (!(s.S > 0 && s.S <= 1)) bad(q + '：S（生存率）が 0〜1 でない：' + s.S);
    if (!(s.g > 0)) bad(q + '：g（ゲーム秒）が正の数でない');
    if (s.sz !== undefined && !(typeof s.sz === 'string' || pair(s.sz))) bad(q + '：sz（大きさ）の形が違う');
    if (s.look !== undefined && !LOOKS[s.look]) bad(q + '：look（絵の名前）' + s.look + ' が index.html の描画にない');
    (s.c || []).forEach(c => { if (!CAUSE[c[0]]) bad(q + '：死因 ' + c[0] + ' が causes にない'); if (!(c[1] > 0)) bad(q + '：死因 ' + c[0] + ' の割合が正の数でない'); });
    if (s.dc && !CAUSE[s.dc]) bad(q + '：dc の死因 ' + s.dc + ' が causes にない');
    if (s.end !== undefined && !['die', 'div', 'fork'].includes(s.end)) bad(q + '：end が違う ' + s.end);
    if (s.end === 'fork') {
      if (!Array.isArray(s.fork) || !s.fork.length) bad(q + '：fork がない');
      else {
        const sum = s.fork.reduce((a, f) => a + f[0], 0);
        if (Math.abs(sum - 1) > 0.011) bad(q + '：fork の割合の合計が1でない（' + sum.toFixed(3) + '）');
        s.fork.forEach(f => {
          if (f[1] === 'die') { if (!CAUSE[f[2]]) bad(q + '：fork の死因 ' + f[2] + ' が causes にない'); }
          else if (!(Number.isInteger(f[1]) && f[1] >= 0 && f[1] < st.length)) bad(q + '：fork の行き先 ' + f[1] + ' が段階の番号でない');
        });
      }
    }
    if (i === st.length - 1 && !s.end && !s.loop) bad(q + '：最後の段階に end（die など）がない');
  });
});

/* humans */
const HC = (D.HC1 || []).concat(D.HC2 || []);
const INC = ['L', 'LM', 'UM', 'H'], REG = ['SA', 'EA', 'SSA', 'NA', 'LA', 'ME', 'EU', 'CA'];
[['HC1', D.HC1], ['HC2', D.HC2]].forEach(([nm, arr]) => {
  (arr || []).forEach((c, i) => {
    const q = nm + ' の ' + (c && c[1]);
    if (!Array.isArray(c) || c.length < 9) { bad(nm + ' の ' + (i + 1) + ' 行目の形が違う'); return; }
    if (typeof c[0] !== 'string' || typeof c[1] !== 'string') bad(q + '：名前が文字列でない');
    if (!(c[2] > 0)) bad(q + '：出生数が正の数でない');
    if (!(c[3] > 40 && c[3] < 95 && c[4] > 40 && c[4] < 95)) bad(q + '：平均寿命が 40〜95 の外');
    if (!(c[5] > 0.5 && c[5] < 250)) bad(q + '：5歳未満死亡率が 0.5〜250 の外');
    if (!INC.includes(c[6])) bad(q + '：所得グループの記号が違う ' + c[6]);
    if (!REG.includes(c[7])) bad(q + '：地域の記号が違う ' + c[7]);
    if (!(c[8] >= 0 && c[8] <= 2)) bad(q + '：マラリアの重みが 0〜2 でない');
    if (i > 0 && c[2] > arr[i - 1][2]) bad(q + '：出生数が多い順になっていない（直前の ' + arr[i - 1][1] + ' より多い）');
  });
});
const names = HC.map(c => c && c[1]), seen = {};
names.forEach(n => { if (seen[n]) bad('国・地域の英語名が重なっている：' + n); seen[n] = 1; });
if (D.HHT && D.HHT_NEAR) {
  names.forEach(n => { if (!(n in D.HHT) && !(n in D.HHT_NEAR)) bad('身長の表（humans-height.js）にない国・地域：' + n); });
  Object.keys(D.HHT).concat(Object.keys(D.HHT_NEAR)).forEach(n => { if (!names.includes(n)) bad('身長の表の見出し ' + n + ' が国・地域の表にない（英語名の綴りを合わせる）'); });
  Object.entries(D.HHT_NEAR).forEach(([k, v]) => { const t = Array.isArray(v) ? v[0] : v; if (!(t in D.HHT)) bad('HHT_NEAR の ' + k + ' の参照先 ' + t + ' が HHT にない'); });
} else bad('humans-height.js の HHT・HHT_NEAR がない');
if (D.HG_AGE && D.HG) ['M', 'F'].forEach(s => { if (!D.HG[s] || D.HG[s].length !== D.HG_AGE.length) bad('HG.' + s + ' の長さが HG_AGE と違う'); });
else bad('HG_AGE・HG がない');
if (!D.HCAUSE || !Object.keys(D.HCAUSE).length) bad('humans-causes.js の HCAUSE がない');
else Object.entries(D.HCAUSE).forEach(([k, v]) => { if (!pair(v)) bad('人間の死因 ' + k + ' が日英の組でない'); });

/* achievements (game/meta-ach-*.js): ids are saved in inochikuji.meta, so each must be unique; names and conditions are [ja, en] pairs; f and p must run */
const ACH = (sandbox.window.RO_META || {}).ACH || [];
if (!ACH.length) bad('実績の表（game/meta-ach-*.js の RO_META.ACH）がない');
const sample = {
  st: { n: 5, zk: 5, zkTotal: 72, kings: 2, kingsTotal: 6, groups: 3, groupsTotal: 24, vert: true, human: false, rare: 1e-9, narrow: 0.01, causes: 4, causesTotal: 133, guards: 7, scopes: 2, age: 1e7, ev: 5, evTotal: 163, evc: { wx: 3, big: 1 } },
  life: { id: 'x', k: 'ani', g: 'fish', hum: false, cell: false, adult: true, age: 1e6, yrs: 0.03, S: 0.2, pAll: 1e-12, guards: 3, gen: 1, kids: 5, cause: 'old', scope: 'all', same: true, evn: 2 }
};
const aids = {};
ACH.forEach(a => {
  const w = '実績 ' + (a && a.id || '(id なし)');
  if (!a || typeof a.id !== 'string' || !/^[a-z][A-Za-z0-9]*$/.test(a.id)) { bad(w + '：id が文字と数字だけの記号でない'); return; }
  if (aids[a.id]) bad(w + '：id が重なっている');
  aids[a.id] = 1;
  if (!pair(a.n)) bad(w + '：n（名前）が日英の組でない');
  if (!pair(a.d)) bad(w + '：d（条件の説明）が日英の組でない');
  if (a.sec !== undefined && !pair(a.sec)) bad(w + '：sec（見出し）が日英の組でない');
  if (typeof a.f !== 'function') { bad(w + '：f（条件）が関数でない'); return; }
  try { a.f(sample); if (a.p) { const r = a.p(sample); if (!(Array.isArray(r) && r.length === 2 && r.every(Number.isFinite))) bad(w + '：p（進み具合）が [いま, 目標] の数の組でない'); } } catch (e) { bad(w + '：f か p が動かない：' + e.message); }
});

/* life events (game/events*.js): ids are saved in inochikuji.meta (shelf x.ev), so each must be unique; text is [ja, en]; fx and categories must exist;
   human events carry an age range; every stage of every creature must have at least one event it can show */
const EV = sandbox.window.RO_EV || {}, EVL = EV.list || [];
if (!EVL.length) bad('出来事の表（game/events*.js の RO_EV.list）がない');
const EVFX = Object.keys(EV.fx || {}), EVCAT = EV.cats || [], evIds = {};
const EVMAX = [34, 90];
EVL.forEach(r => {
  const w = '出来事 ' + (r && r.id || '(id なし)');
  if (!r || typeof r.id !== 'string' || !/^[a-z]+:[a-z0-9]+$/.test(r.id)) { bad(w + '：id が「すみか:名前」の形でない'); return; }
  if (evIds[r.id]) bad(w + '：id が重なっている');
  evIds[r.id] = 1;
  if (r.id.split(':')[0] !== r.env) bad(w + '：id の頭と env が違う');
  if (!pair(r.t)) bad(w + '：t（文）が日英の組でない');
  else if (r.t[0].length > EVMAX[0] || r.t[1].length > EVMAX[1]) bad(w + '：文が長い（日本語 ' + EVMAX[0] + '・英語 ' + EVMAX[1] + ' 文字まで）');
  if (!EVFX.includes(r.fx)) bad(w + '：演出 ' + r.fx + ' が events-fx.js にない');
  if (!EVCAT.includes(r.c)) bad(w + '：種類 ' + r.c + ' が違う');
  if (r.k !== undefined && !(typeof r.k === 'string' && r.k.split(' ').every(k => KINGS.includes(k)))) bad(w + '：k（なかま）が違う ' + r.k);
  if (r.e !== undefined && r.e !== 0 && r.e !== 1) bad(w + '：e は 0 か 1');
  if (r.w !== undefined && !(r.w > 0)) bad(w + '：w（重み）が正の数でない');
  if (r.env === 'human') { if (!(Array.isArray(r.ag) && r.ag.length === 2 && r.ag[0] >= 0 && r.ag[1] > r.ag[0])) bad(w + '：人間の出来事に ag（年齢の範囲）がない'); }
  else if (r.ag) bad(w + '：人間以外に ag がある');
});
Object.keys(EV.fx || {}).forEach(k => { if (typeof EV.fx[k] !== 'function') bad('演出 ' + k + ' が関数でない'); });
Object.entries(EV.warn || {}).forEach(([k, v]) => { if (!pair(v)) bad('近づくものの文 ' + k + ' が日英の組でない'); });
Object.entries(EV.hold || {}).forEach(([k, v]) => { if (!(Array.isArray(v) && v.length === 4 && v.every(x => typeof x === 'string' && x))) bad('守り方の文 ' + k + ' が [名前日, 名前英, 日本語の言い方, 英語の言い方] でない'); });
const eggish = s => ['egg', 'seed', 'spore'].includes(s.off);
LIST.forEach(e => (e.st || []).forEach((s, i) => {
  const en = s.env || e.env, egg = eggish(s);
  const n = EVL.filter(r => r.env === en && !r.ag && (!r.k || r.k.split(' ').includes(e.k)) && !(r.e === 0 && egg) && !(r.e === 1 && !egg)).length;
  if (!n) bad((e.id || '?') + ' の段階' + (i + 1) + '：すみか ' + en + ' に出せる出来事がない');
}));
const usedEnv = {};
LIST.forEach(e => (e.st || []).forEach(s => { usedEnv[s.env || e.env] = 1; }));
Object.keys(EVL.reduce((a, r) => (a[r.env] = 1, a), {})).forEach(n => { if (n !== 'human' && !usedEnv[n]) bad('出来事のすみか ' + n + ' を使う生き物がない（表だけが余っている）'); });

const ok = problems.length === 0;
console.log(JSON.stringify({ ok: ok, files: srcs.length, species: LIST.length, causes: Object.keys(CAUSE).length, countries: HC.length, achievements: ACH.length, events: EVL.length, problems: problems }, null, 1));
process.exit(ok ? 0 : 1);
