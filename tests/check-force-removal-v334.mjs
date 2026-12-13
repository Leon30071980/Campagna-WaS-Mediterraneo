import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function forceRemoval334('),end=html.indexOf('\n}',html.indexOf('function confirmForceRemoval334('))+2;
assert(start>=0&&end>start);
const reserveStart=html.indexOf('function reserveWing('),reserveEnd=html.indexOf('function reserveCanDeploy(',reserveStart);
const harness=new Function('id','approve','blocked',`
const draft={forces:[{id:'C',name:'Convoglio',mission:'convoglio',shipIds:['BB']},{id:'E1',mission:'scorta',escortFor:'C',shipIds:['CV']},{id:'E2',mission:'scorta',escortFor:'C',shipIds:['DD']},{id:'U',mission:'pattugliamento',shipIds:['CL']},{id:'C2',mission:'convoglio',shipIds:[]},{id:'E3',mission:'scorta',escortFor:'C2',shipIds:['CA']}],stations:[{ship:'BB',portId:'genova'},{ship:'CV',portId:'napoli'},{ship:'DD',portId:'bengasi'}],wings:[{id:'W1',typeId:'F',baseId:'a',zoneId:'ionio',forceId:'C',airMission:'support'},{id:'W2',typeId:'F',baseId:'a',zoneId:'ionio',forceId:'E2',airMission:'support'},{id:'W3',typeId:'F',baseId:'napoli',zoneId:'ionio',carrierShip:'CV'},{id:'W4',typeId:'F',baseId:'a',zoneId:'ionio',forceId:'U'},{id:'W5',typeId:'F',baseId:'a',zoneId:'ionio',airMission:'recon'},{id:'W6',typeId:'F',baseId:'a',zoneId:'ionio',reserve:true},{id:'W7',typeId:'F',baseId:'a',zoneId:'ionio',forceId:'E3'}]};
const model={own:{catalog_aircraft:[{nome:'F'}]}},airfield=id=>({id,zoneId:'tirreno'}),airBaseEligible=()=>true,reserveOpsActive=()=>true;
let editingForce='E1',mapRangeForce='E2',mapFleetDetail='C',mapPlansCache={},mapCardCache={},busy=false,readOnly325=false,confirmCount=0,changeCount=0;
const locked=()=>blocked,confirm=()=>{confirmCount++;return approve},notify=()=>{},change=fn=>{changeCount++;fn()};
${html.slice(reserveStart,reserveEnd)}
${html.slice(start,end)}
const before=JSON.stringify(draft);let error=null;
try{confirmForceRemoval334(id)}catch(e){error=e.message}
return {draft,before,confirmCount,changeCount,error,editingForce,mapRangeForce,mapFleetDetail,mapPlansCache,mapCardCache};
`);
let a=harness('C',true,false);
assert.deepEqual(a.draft.forces.map(f=>f.id),['U','C2','E3']);assert.equal(a.changeCount,1);assert.equal(a.confirmCount,1);
assert.deepEqual(a.draft.stations,JSON.parse(a.before).stations);
assert(!a.draft.wings.some(w=>w.id==='W3'));
for(const id of ['W1','W2']){const w=a.draft.wings.find(w=>w.id===id);assert.equal(w.reserve,true);assert.equal(w.zoneId,'tirreno');assert(!Object.hasOwn(w,'forceId'));assert(!Object.hasOwn(w,'airMission'))}
for(const id of ['W4','W5','W6','W7'])assert.deepEqual(a.draft.wings.find(w=>w.id===id),JSON.parse(a.before).wings.find(w=>w.id===id));
assert.equal(a.editingForce,'');assert.equal(a.mapRangeForce,'');assert.equal(a.mapFleetDetail,null);
a=harness('E1',true,false);assert.deepEqual(a.draft.forces.map(f=>f.id),['C','E2','U','C2','E3']);assert(!a.draft.wings.some(w=>w.id==='W3'));
a=harness('C',false,false);assert.equal(JSON.stringify(a.draft),a.before);assert.equal(a.changeCount,0);
a=harness('C',true,true);assert.equal(JSON.stringify(a.draft),a.before);assert.equal(a.confirmCount,0);assert.equal(a.error,'Piano bloccato');
assert(!html.includes("throw Error('Rimuovere prima la scorta del convoglio')"));
assert(html.includes("button(r,'Annulla',()=>confirmForceRemoval334(f.id)"));
assert(html.includes("button(r,'Elimina',()=>confirmForceRemoval334(t.id)"));
console.log('Cascade delete: convoy, linked escorts, associated aircraft, preservation of other missions and stations, cancellation and lock OK');
