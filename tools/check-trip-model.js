#!/usr/bin/env node
/* 調査の旅のモデル単体検査。ブラウザ不要。実際の表と抽選範囲を使用する。 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.resolve(__dirname, '..', name), 'utf8');
const page = read('index.html');
const world = vm.createContext({window:{}});
for (const [,f] of page.matchAll(/<script src="(game\/(?:causes[^".]*|species-[^"]+|field-trip)\.js)"><\/script>/g)) {
  vm.runInContext(read(f), world, {filename:f});
}
const scopesBlock = page.match(/var SCOPES = \[[\s\S]*?\n  \];/)[0];
const scopes = vm.runInContext(scopesBlock + '\nSCOPES;', world);
const species = world.window.RO_SP.list;
const ranges = new Map(Array.from(scopes,s=>[s.id,Array.from(species).filter(s.f)]));
const key = 'inochikuji.trip.v1', book = 'inochikuji.trip.stamps.v1';
const weight = es => es.reduce((sum,e)=>sum+e.w,0);
const calls = [];
function model(memory={}, seen={}, blocked=false) {
  const store = {
    get(k,d) { return blocked ? d : memory[k] ?? d; },
    set(k,v) {
      assert([key,book].includes(k), '書込先は調査専用キーのみ');
      calls.push(k);
      if (!blocked) memory[k]=v;
    }
  };
  const api = world.window.RO_TRIP.create({scopes,store,rec:{seen},list:id=>ranges.get(id),weight,
    T:n=>n[0],prob:p=>(100*p)+'%'});
  function play(range,id) {
    assert(api.begin(range));
    assert.equal(api.begin(range),false);
    const first = !seen[id];
    seen[id] = (seen[id] || 0) + 1;
    assert(api.finish(id,first));
    assert.equal(api.finish(id,first),false);
  }
  return {api,play};
}
// 独立計算：順序のある全ての取り方を列挙。1回目・途中・重複後・切替後を確認。
let checks = 0;
function compare(api) {
  const plan = api.plan();
  const rows = plan.round === 1 ? [] : api.report().steps;
  const picked = new Set(rows.map(r=>r.id));
  for(const opt of plan.options) {
    const group = ranges.get(opt.id), total = weight(group);
    const live = group.filter(e=>!picked.has(e.id));
    let chance = 0;
    for(const a of live) {
      if(plan.round===3) { chance += a.w/total; continue; }
      for(const b of live) if(a!==b) {
        if(plan.round===2) { chance += a.w/total * (b.w/total); continue; }
        for(const c of live) if(a!==c && b!==c) chance += a.w/total * (b.w/total) * (c.w/total);
      }
    }
    let expected;
    if (!chance) expected='0%';
    else if (plan.round===3 && live.length===group.length) expected='100%';
    else if (chance>=0.995) expected='≥99.5%';
    else if (chance<1e-6) expected='<0.0001%';
    else if (chance<0.01) expected=Number((100*chance).toPrecision(2))+'%';
    if (expected) assert.equal(opt.odds,expected,opt.id);
    else assert(Math.abs(Number.parseFloat(opt.odds)-100*chance)<1e-7,opt.id);
    checks++;
  }
}
const memory = {}, seen = {};
let {api,play}=model(memory,seen);
compare(api);
assert.equal(api.begin('bad'),false);
assert.equal(api.begin('human'),true);
assert.equal(api.finish('cod',true),false);
api.cancel();
assert.equal(api.finish('human',true),false);
assert.equal(calls.length,0);
play('human','human');
assert.equal(api.plan().options.find(o=>o.id==='human').fresh,'0%');
compare(api);
play('bird','broiler');
assert(api.plan().locked);
assert.equal(api.plan().options.length,1);
assert.equal(api.begin('fish'),false);
compare(api);
play('bird','layer');
assert.equal(api.report().score,3);
assert.equal(api.report().stars,2);
assert.deepEqual(JSON.parse(memory[book]),{human:2,bird:2});
const copy = JSON.stringify(memory);
({api,play}=model(memory,seen));
assert.equal(api.report().stars,2);
assert.equal(api.plan().round,1);
api.begin('fish');
api.cancel();
assert.equal(JSON.stringify(memory),copy);
play('human','human');
play('human','human');
assert.equal(api.plan().repeat,true);
compare(api);
play('fish','cod');
assert.equal(api.report().score,2);
assert.deepEqual(JSON.parse(memory[book]),{human:2,bird:2,fish:1});
for(const invalid of ['{','null','[]','0','{"human":7,"fake":2}','z'.repeat(2049)]) {
  const m = {[key]:JSON.stringify([{id:'human',range:'human',first:false}]),[book]:invalid};
  const before = JSON.stringify(m);
  const restored = model(m,seen).api.report();
  assert.equal(restored.visited,1);
  assert.equal(restored.stars,0);
  assert.equal(JSON.stringify(m),before);
}
for(const invalid of ['{','null','[{}]',JSON.stringify([{id:'cod',range:'human',first:true}]),
    JSON.stringify(['human','bird','human'].map(r=>({range:r,id:r==='bird'?'layer':'human',first:false})))]) {
  const restored = model({[key]:invalid,[book]:memory[book]},seen).api.report();
  assert.equal(restored.steps.length,0);
  assert.equal(restored.stars,2);
}
const volatile = model({}, {}, true);
volatile.play('human','human');
assert.equal(volatile.api.report().visited,1);
const all = model();
for(const [range,group] of ranges) {
  const id = group[0].id;
  const others = ranges.get('all').filter(e=>e.id!==id);
  all.play(range,id);
  all.play('all',others[0].id);
  all.play('all',others[1].id);
  assert.equal(all.api.report().score,3);
}
assert.equal(all.api.report().stars,ranges.size);
console.log(JSON.stringify({ok:true,species:species.length,ranges:ranges.size,
  displayedOddsChecked:checks,allRangeStars:all.api.report().stars,tripWritesChecked:calls.length}));
