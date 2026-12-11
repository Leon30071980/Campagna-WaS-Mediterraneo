import assert from 'node:assert/strict';
import {STRATEGIC_PORTS,logisticsFor} from '../js/common/strategic-logistics-v2.js';
import {portImportance,chooseDeploymentPort,deploymentStrength,portClassAffinity} from '../js/common/strategic-port-priority-v35.js';
const get=(id,side)=>({...STRATEGIC_PORTS.find(p=>p.id===id),owner:side});
const axis=['taranto','la-spezia','napoli','brindisi','tripoli'].map(id=>get(id,'axis'));
const allies=['alessandria','gibilterra','malta','port-said','haifa'].map(id=>get(id,'allies'));
function simulate(ports,side,turn=0){
 const loads=new Map(ports.map(p=>[p.id,0])),pcp=new Map(ports.map(p=>[p.id,0])),capital=new Map(ports.map(p=>[p.id,0]));
 for(const [type,pt,n] of [['BB',40,6],['CV',30,2],['CA',16,8],['CL',12,12],['DD',7,40],['SUB',8,20]]){
 for(let i=0;i<n;i++){const u={tipo:type,pt},r=logisticsFor(u),pool=ports.filter(p=>p.anchorMax>=r.grade&&pcp.get(p.id)+r.pcp<=p.pcp),p=chooseDeploymentPort(pool,u,{side,turn,loads,logistics:r,random:()=>.5});if(!p)continue;loads.set(p.id,loads.get(p.id)+deploymentStrength(u,r));pcp.set(p.id,pcp.get(p.id)+r.pcp);if(type==='BB'||type==='CV')capital.set(p.id,capital.get(p.id)+1)}
 }return {loads,pcp,capital};
}
for(const p of STRATEGIC_PORTS)for(const side of ['axis','allies'])assert.ok(portImportance({...p,owner:side},side,0)>0,p.id);
const a=simulate(axis,'axis'),b=simulate(allies,'allies');
assert.ok(a.loads.get('taranto')>a.loads.get('la-spezia'));
assert.ok(a.loads.get('la-spezia')>a.loads.get('napoli'));
assert.ok(b.loads.get('alessandria')>b.loads.get('gibilterra'));
assert.ok(b.capital.get('malta')<b.capital.get('alessandria'));
assert.ok(portImportance(get('algeri','allies'),'allies',8)>portImportance(get('algeri','allies'),'allies',0));
assert.ok(portImportance(get('malta','allies'),'allies',5)<portImportance(get('malta','allies'),'allies',0));
assert.equal(portImportance(get('taranto','axis'),'allies',0),0);
assert.equal(chooseDeploymentPort([], {tipo:'BB',pt:40},{side:'axis',loads:new Map(),logistics:{pcp:10}}),null);
console.log('Historical deployment priorities and faction constraints passed');
