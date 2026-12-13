import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const extract=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i,a);return html.slice(i,j)};
const selector=extract('function independentAirCounter331(','function mapAirSummary(');
const withdrawal=extract('function withdrawAirCounter331(','function openAirCounterDetails331(');
const reserve=extract('function reserveWing(','function reserveCanDeploy(');
const run=new Function('useReserve',`
const draft={wings:[{id:'support',typeId:'F',baseId:'a',zoneId:'ionio',airMission:'support'},{id:'recon',typeId:'F',baseId:'a',zoneId:'ionio',airMission:'recon'},{id:'TF',typeId:'F',baseId:'a',zoneId:'ionio',forceId:'TF1',airMission:'support'},{id:'CV',typeId:'F',baseId:'p',zoneId:'ionio',carrierShip:'CV1'},{id:'other',typeId:'F',baseId:'a',zoneId:'tirreno',airMission:'support'},{id:'reserve',typeId:'F',baseId:'a',zoneId:'ionio',reserve:true}]};
const model={own:{catalog_aircraft:[{nome:'F'}]}},airfield=id=>({id,zoneId:'egeo'}),airBaseEligible=()=>true;
const wingInReserve=w=>!w.carrierShip&&w.reserve===true,reserveOpsActive=()=>useReserve;
${selector}
${reserve}
${withdrawal}
const selected=independentAirCounter331('ionio').map(w=>w.id);
const n=withdrawAirCounter331('ionio');
return {selected,n,wings:draft.wings,remaining:independentAirCounter331('ionio').length};
`);
let a=run(true);assert.deepEqual(a.selected,['support','recon']);assert.equal(a.n,2);assert.equal(a.remaining,0);assert.equal(a.wings.length,6);
for(const id of ['support','recon']){const w=a.wings.find(w=>w.id===id);assert.equal(w.reserve,true);assert.equal(w.zoneId,'egeo');assert(!Object.hasOwn(w,'airMission'))}
assert.equal(a.wings.find(w=>w.id==='TF').forceId,'TF1');assert.equal(a.wings.find(w=>w.id==='CV').carrierShip,'CV1');assert.equal(a.wings.find(w=>w.id==='other').zoneId,'tirreno');assert.equal(a.wings.find(w=>w.id==='reserve').zoneId,'ionio');
a=run(false);assert.deepEqual(a.wings.map(w=>w.id),['TF','CV','other','reserve']);assert.equal(a.remaining,0);
assert(html.includes("accessible(g,()=>openAirCounterDetails331(id))"));assert(html.includes("button(foot,'Elimina'"));assert(html.includes("change(()=>withdrawAirCounter331(z))"));assert(html.includes("if(!model||locked()||busy||readOnly325)throw Error('Piano bloccato')"));
console.log('Air counter removal: scoped selection, both roles, reserve return, preservation of TF/carrier/other sectors, lock and confirmation hooks OK');
