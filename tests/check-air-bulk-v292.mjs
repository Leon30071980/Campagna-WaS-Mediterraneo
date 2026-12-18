import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {between,evaluate,el,add,button} from './helpers/command.mjs';
const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=h.indexOf('function clearIndependentBaseWings('),end=h.indexOf('function airBulkControls(',start);
assert.ok(start>=0&&end>start);
const c={model:{row:{side:'axis'}},fields:[{id:'a',owner:'axis'},{id:'b',owner:'allies'},{id:'c',owner:'axis'}],wings:[{id:'free',baseId:'a'},{id:'tf',baseId:'a',forceId:'TF'},{id:'carrier',baseId:'a',carrierShip:'CV'},{id:'other',baseId:'b'},{id:'outside',baseId:'d'}]};
vm.createContext(c);vm.runInContext(h.slice(start,end),c);
assert.equal(vm.runInContext("clearIndependentBaseWings(fields,wings).map(w=>w.id).join(',')",c),'tf,carrier,other,outside');
const panel=h.slice(h.indexOf('function airPlanning('),h.indexOf('// UI esiti:',h.indexOf('function airPlanning(')));
assert.ok(panel.includes('for(const f of localFields)'));
assert.ok(panel.indexOf('airBulkControls(p,friendlyAirfields()')<panel.indexOf('const stock='));
assert.ok(panel.includes("airBulkControls(p,localFields,can,' — questa zona')"));
assert.ok(panel.includes('airBulkControls(body,[f],can)'));
assert.ok(panel.indexOf('const stock=')>panel.indexOf("const c=section(g,'Portaerei"));
assert.ok(panel.includes("const stock=add(g,'details')"));
// Global allocation fills carrier hangars first. Zone and base actions must leave them alone.
for(const global of [true,false]){
 const suffix=global?' — tutte le basi':' — questa zona',actions=[],parent=el('section');
 const fields=[{id:'a',owner:'axis'}],draft={wings:[{id:'old',baseId:'a',forceId:'TF'}]};
 const model={row:{side:'axis'},own:{carrierProtocol:'carrier-v1',catalog_aircraft:[]}};
 const draw=evaluate(between('function airBulkControls(','const AIR_STOCK_ORDER='),{
  add,button,model,draft,locked:()=>false,busy:false,change:fn=>fn(),notify:()=>{},
  airfieldFree:()=>1,activeAir:()=>[{}],airRemaining:()=>1,airBaseEligible:()=>true,
  wingInReserve:w=>w.reserve===true,reserveOpsActive:()=>true,
  carrierOptions:()=>[],friendly:()=>[],allPlanForces108:()=>[],
  carrierFillLive372(){
   actions.push('hangar');const added=[{id:'cv',carrierShip:'CV1'}];
   return {wings:[...draft.wings,...added],added};
  },
  fillLandWings(input,wings){
   actions.push('terra');assert.equal(input,fields);
   const added=[{id:'base',baseId:'a',reserve:true}];return {wings:[...wings,...added],added};
  }
 },'airBulkControls');
 draw(parent,fields,true,suffix);
 const fill=parent.children[0].children[0];assert(!fill.disabled);fill.click();
 assert.deepEqual(actions,global?['hangar','terra']:['terra']);
 assert.deepEqual(draft.wings.map(w=>w.id),global?['old','cv','base']:['old','base']);
}
console.log('Basi proprie, priorità hangar e tutela di TF, imbarcati e altri settori OK');
