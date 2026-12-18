import assert from 'node:assert/strict';
import {html,between as extract,evaluate,el,add,button,find} from './helpers/command.mjs';
const selector=extract('const independentAirRole349=','function mapAirSummary(');
const withdrawal=extract('function withdrawAirCounter331(','function openAirCounterDetails331(');
const reserve=extract('function reserveWing(','function reserveCanDeploy(');
const run=new Function('useReserve','role',`
const draft={wings:[{id:'support',typeId:'F',baseId:'a',zoneId:'ionio',airMission:'support'},{id:'recon',typeId:'F',baseId:'a',zoneId:'ionio',airMission:'recon'},{id:'TF',typeId:'F',baseId:'a',zoneId:'ionio',forceId:'TF1',airMission:'support'},{id:'CV',typeId:'F',baseId:'p',zoneId:'ionio',carrierShip:'CV1'},{id:'other',typeId:'F',baseId:'a',zoneId:'tirreno',airMission:'support'},{id:'reserve',typeId:'F',baseId:'a',zoneId:'ionio',reserve:true}]};
const model={own:{catalog_aircraft:[{nome:'F'}]}},airfield=id=>({id,zoneId:'egeo'}),airBaseEligible=()=>true;
const wingInReserve=w=>!w.carrierShip&&w.reserve===true,reserveOpsActive=()=>useReserve;
${selector}
${reserve}
${withdrawal}
const isRecon109=w=>w.airMission==='recon';
const selected=independentAirCounter331('ionio',draft.wings,role).map(w=>w.id);
const n=withdrawAirCounter331('ionio',role);
return {selected,n,wings:draft.wings,remaining:independentAirCounter331('ionio').length};
`);
let a=run(true);assert.deepEqual(a.selected,['support','recon']);assert.equal(a.n,2);assert.equal(a.remaining,0);assert.equal(a.wings.length,6);
for(const id of ['support','recon']){const w=a.wings.find(w=>w.id===id);assert.equal(w.reserve,true);assert.equal(w.zoneId,'egeo');assert(!Object.hasOwn(w,'airMission'))}
assert.equal(a.wings.find(w=>w.id==='TF').forceId,'TF1');assert.equal(a.wings.find(w=>w.id==='CV').carrierShip,'CV1');assert.equal(a.wings.find(w=>w.id==='other').zoneId,'tirreno');assert.equal(a.wings.find(w=>w.id==='reserve').zoneId,'ionio');
a=run(false);assert.deepEqual(a.wings.map(w=>w.id),['TF','CV','other','reserve']);assert.equal(a.remaining,0);
for(const useReserve of [true,false])for(const role of ['support','recon']){
 const out=run(useReserve,role);
 assert.deepEqual(out.selected,[role]);assert.equal(out.n,1);assert.equal(out.remaining,1);
 const other=out.wings.find(w=>w.id===(role==='support'?'recon':'support'));
 assert.equal(other.zoneId,'ionio');assert(!other.reserve);
 assert.equal(out.wings.find(w=>w.id===role)?.reserve,useReserve?true:undefined);
}
// Validate the real dialog as well as the data helper. The prompt must identify the selected role.
const dialogCode=selector+reserve+extract('function withdrawAirCounter331(','function portTaskForceSelection(');
for(const role of ['support','recon']){
 let locked=false,confirmText='',accept=false,dialog;
 const draft={wings:['recon','support'].map(airMission=>({id:airMission,typeId:'F',baseId:'a',zoneId:'ionio',airMission}))};
 const model={boot:{zones:[{id:'ionio'}]},own:{catalog_aircraft:[{nome:'F'}]}};
 const open=evaluate(dialogCode,{
  draft,model,el,add,button,table:()=>{},notify:()=>{},closeZonePopup:()=>{},
  document:{querySelector:()=>null,body:{append(d){dialog=d}}},locked:()=>locked,busy:false,readOnly325:false,
  reserveOpsActive:()=>true,wingInReserve:w=>w.reserve===true,airMissions109:()=>true,isRecon109:w=>w.airMission==='recon',
  airfield:()=>({zoneId:'egeo'}),airBaseEligible:()=>true,zoneName:z=>z,airMissionLabel109:w=>w.airMission,
  mapPointsText:String,mapWingPoints:()=>5,airReconPoints:()=>1,
  confirm:msg=>{confirmText=msg;return accept},change:fn=>fn()
 },'openAirCounterDetails331');
 open('ionio',role);
 const remove=find(dialog,'Elimina');
 remove.click();assert(dialog.open);assert(!draft.wings.some(w=>w.reserve));
 assert.match(confirmText,role==='recon'?/la ricognizione in ionio/:/il supporto aereo in ionio/);
 assert.match(confirmText,/1 stormo indipendente/);
 locked=true;accept=true;remove.click();assert(!draft.wings.some(w=>w.reserve));
 locked=false;remove.click();assert(!dialog.open);
 assert.deepEqual(draft.wings.filter(w=>w.reserve).map(w=>w.id),[role]);
}
assert(html.includes("accessible(g,()=>openAirCounterDetails331(id,role))"));
console.log('Ritiro aereo per ruolo, riserva, protezione TF e imbarcati, conferma e blocco OK');
