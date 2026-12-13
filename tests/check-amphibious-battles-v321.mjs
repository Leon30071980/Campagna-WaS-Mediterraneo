import assert from 'node:assert/strict';
import {validateBattleBundle} from '../js/common/strategic-amphibious-battles-v321.js';
function check(x,m){assert.ok(x,m)}
function run(){const battles=[{id:'battle-sicilia',zoneId:'sicilia',axisForces:[{shipIds:['ZARA']}],axisWings:[{id:'a1'}],axisShipHull:{ZARA:{remainingHull:4}},landings:[{id:'op1',side:'axis',transports:2}]},{id:'battle-ionio',zoneId:'ionio',axisForces:[{shipIds:['GRANATIERE']}],axisWings:[{id:'a2'}],axisShipHull:{GRANATIERE:{remainingHull:2}},landings:[]},{id:'battle-egeo',zoneId:'egeo',axisForces:[],axisWings:[],landings:[{id:'op2',side:'allies',transports:1}]}],convoys=[{side:'axis',forceId:'cv1',battleId:'battle-ionio',status:'in_attesa_battaglia'}];
const empty=()=>({hits:{},convoys:{},airLosses:[],transports:{}}),submission={battles:{'battle-sicilia':{...empty(),hits:{ZARA:2},airLosses:['a1'],transports:{'op1:TR-A:1':{hull:2,reached:true},'op1:TR-A:2':{hull:0,reached:false}}},'battle-ionio':{...empty(),hits:{GRANATIERE:1},convoys:{cv1:false}},'battle-egeo':empty()}};
const result=validateBattleBundle(battles,'axis',convoys,submission);check(result.hits.ZARA===2&&result.hits.GRANATIERE===1&&result.airLosses[0]==='a1'&&result.convoys.cv1===false&&result.transportResults['op1:TR-A:1'].reached,'aggregate');
let rejected=0;function reject(f){let ok=false;try{f()}catch{ok=true}check(ok,'expected rejection');rejected++;}
const edit=(id,change)=>({battles:{...submission.battles,[id]:{...submission.battles[id],...change}}});
reject(()=>validateBattleBundle(battles,'axis',convoys,{battles:{'battle-sicilia':submission.battles['battle-sicilia']}}));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-ionio',{hits:{ZARA:1}})));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-sicilia',{hits:{ZARA:5}})));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-ionio',{airLosses:['a1']})));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-ionio',{convoys:{}})));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-sicilia',{transports:{'op1:TR-A:1':{hull:3,reached:true}}})));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-egeo',{transports:{'op2:TR-A:1':{hull:0,reached:false}}})));
reject(()=>validateBattleBundle(battles,'axis',convoys,edit('battle-sicilia',{transports:{'op1:TR-A:1':{hull:4,reached:true},'op1:TR-A:2':{hull:0,reached:false}}})));
reject(()=>validateBattleBundle([battles[0],{...battles[1],axisForces:[{shipIds:['ZARA']}]},battles[2]],'axis',convoys,submission));
return rejected;}
console.log('Bundle aggregate and '+run()+' rejected invalid cases passed');
