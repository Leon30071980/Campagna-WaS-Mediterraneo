import assert from 'node:assert/strict';
import {html as source,between,evaluate,el,add,button,select,find} from './helpers/command.mjs';
import {portUnitImage} from '../js/common/port-visual.js';
const script=[...source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].find(m=>m[1].includes('module'))[2].replace(/^\s*import\s+.*?;\s*$/gm,'');
new Function(script);
assert(source.includes('geography.logistics.length!==15'));
assert(source.includes('amphibious-foundation-108-v1'));
assert(source.includes('amphibious-battles-108-v1'));
assert(source.includes("searchParams.has('collaudo')"));
// Render the live deployment panels and use their real hit/loss buttons.
const bundle=[
 between('const PORT_CLASS_COLORS=','function shipType('),
 between('function mapPointsText(','const independentAirRole349='),
 between('function wingLabel(','function clearIndependentBaseWings('),
 between('function battleFleetTotals368(','function battleDamage371('),
 between('function battleOrder367(','function finalBattleLookups370('),
 between('function bundleResolution108(','function resolution(')
].join('\n');
function harness(battles,ownConvoys,selections,loseWing=false){
 const ships=[{nome:'DD1',tipo:'DD',pt:8}];
 const model={row:{side:'axis'},own:{catalog_aircraft:[{nome:'F',tipo:'F',pt:6}]}};
 let submitted,selectCount=0;
 const parent=el('div');
 const render=evaluate(bundle,{
  model,draft:{forces:[],wings:[]},ownShips:()=>ships,ship:n=>ships.find(s=>s.nome===n),
  el,add,button,zoneName:x=>x,portUnitImage,
  select:(p,label,opts,v)=>select(p,label,opts,selections[selectCount++]??v),
  confirm:()=>true,turn:()=>2,rev:()=>9,run:fn=>fn(),mutate:(name,args)=>{submitted={name,args}}
 },'bundleResolution108');
 render(parent,{resolved:false,ownConcluded:false},{battles,ownConvoys});
 if(battles.length){
  assert(find(parent,'Turno 1 · Schieramento iniziale'));
  assert(find(parent,'Turno 3 · Rinforzi e supporto'));
  assert(find(parent,'14 PT'));
  const shipActions=find(parent,'Hull persi: DD1');
  find(shipActions,'Perde 1 Hull').click();
  if(loseWing)find(find(parent,'Esito stormo: F · Stormo 1 · Indipendente · turno 3'),'Persa').click();
 }
 assert.equal(submitted,undefined);
 find(parent,'Concludi tutte le battaglie della stagione').click();
 return submitted;
}
const b1={id:'b1',zoneId:'sicilia',amphibious:true,axisForces:[{id:'A',mission:'anfibio',shipIds:['DD1'],entryTurn:1}],axisShipHull:{DD1:{maxHull:2,remainingHull:2}},axisWings:[{id:'W1',typeId:'F',entryTurn:3}],landings:[{id:'A',side:'axis',transports:2},{id:'EN',side:'allies',transports:3}]};
const b2={id:'b2',zoneId:'ionio',axisForces:[],axisShipHull:{},axisWings:[],landings:[]};
const result=harness([b1,b2],[{forceId:'C1',battleId:'b2',status:'in_attesa_battaglia'}],['3','true','0','false','true']);
assert.equal(result.name,'submit_battle');
assert.equal(result.args.turn,2);assert.equal(result.args.rev,9);
assert.deepEqual(harness([b1],[],['3','true','0','false'],true).args.result.battles.b1.airLosses,['W1']);
assert.throws(()=>harness([b1,b2,b1,b2],[],[]),/Coda battaglie/);
assert.throws(()=>harness([b1],[{battleId:'b1',forceId:'C1',status:'in_attesa_battaglia'}],[]),/esiti convoglio/);
const payload=JSON.parse(JSON.stringify(result.args.result.battles));
assert.deepEqual(payload,{b1:{hits:{DD1:1},airLosses:[],convoys:{},transports:{'A:TR-A:1':{hull:3,reached:true},'A:TR-A:2':{hull:0,reached:false}}},b2:{hits:{},airLosses:[],convoys:{C1:true},transports:{}}});
assert.equal(Object.keys(harness([],[],[]).args.result.battles).length,0);
assert.throws(()=>harness([b1],[],[]),/TR-A/);
console.log('SQL 108 frontend: sintassi, protocolli, pacchetto stagionale, privacy TR-A, convogli, esito vuoto e rifiuto dati incompleti: OK');
