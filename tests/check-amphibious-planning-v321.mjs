import assert from 'node:assert/strict';
import {amphibiousDraftCheck,amphibiousSourcePools} from '../js/common/strategic-amphibious-planning-v321.js';
function check(v,m){assert.ok(v,m)}
const ports=[{id:'napoli',owner:'axis'},{id:'taranto',owner:'axis'},{id:'malta',owner:'allies'},{id:'tripoli',owner:'axis'}],regions=[{id:'malta',ports:['malta'],owner:'allies',amphibiousOpportunity:true}],forces=[{mission:'convoglio',portId:'napoli'}],routes=[{origin:'napoli',destination:'tripoli',limit:4},{origin:'taranto',destination:'tripoli',limit:2},{origin:'malta',destination:'tripoli',limit:10}];
 const pools=amphibiousSourcePools(routes,forces,ports,'axis');check(pools.length===2&&pools[0].remaining===3,'quota privacy');
 const ships=['a','b','c'].map((id,i)=>({id,portId:i===2?'taranto':'napoli',available:true,type:'DD',budget:2000})),route=(a,b,z)=>({nm:a==='taranto'&&b==='napoli'?100:700,zones:z||['tirreno','sicilia']}),ctx={side:'axis',ports,regions,pools,ships,route,budget:s=>s.budget},op={id:'a1',name:'TF Malta',mission:'anfibio',portId:'napoli',destinationId:'malta',shipIds:['a','b','c'],transports:2,afterCapture:'return'};
 const r=amphibiousDraftCheck(op,ctx);check(!r.errors.length&&r.details[2].required===1600,'valid rendezvous');
 for(const patch of [{transports:1},{transports:4},{shipIds:['a','a','c']},{shipIds:['a','b']},{destinationId:'tripoli'},{afterCapture:'x'},{portId:'malta'},{extra:true}])check(amphibiousDraftCheck({...op,...patch},ctx).errors.length>0,'invalid operation');
 check(amphibiousDraftCheck(op,{...ctx,ships:ships.map(s=>s.id==='c'?{...s,budget:1500}:s)}).errors.length>0,'range');
 check(amphibiousDraftCheck(op,{...ctx,ships:ships.map(s=>s.id==='a'?{...s,available:false}:s)}).errors.length>0,'duplicate assignment');
 check(amphibiousDraftCheck(op,{...ctx,pools:[{id:'napoli',remaining:1}]}).errors.length>0,'shared convoy quota');
 check(amphibiousDraftCheck(op,{...ctx,regions:[{...regions[0],amphibiousOpportunity:false}]}).errors.length>0,'not vulnerable');

console.log('Amphibious draft: shared quotas, privacy, rendezvous, autonomy and invalid plans passed');
