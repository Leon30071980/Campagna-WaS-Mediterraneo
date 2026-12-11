import assert from 'node:assert/strict';
import {AIRFIELDS} from '../js/common/strategic-geography-v268.js';
import {SEAPLANE_FIELDS,compatibleAirfield} from '../js/common/strategic-seaplane-v291.js';
import {AIRFIELD_PRIORITIES,airfieldImportance,airDeploymentStrength,airfieldRoleAffinity,chooseAirDeployment} from '../js/common/strategic-airfield-priority-v36.js';
const all=[...AIRFIELDS,...SEAPLANE_FIELDS],f=(id,owner)=>({...all.find(x=>x.id===id),owner});
assert.equal(all.length,50);assert.equal(Object.keys(AIRFIELD_PRIORITIES).length,50);
for(const base of all){assert.ok(Object.hasOwn(AIRFIELD_PRIORITIES,base.id),base.id);for(const side of ['axis','allies'])assert.ok(airfieldImportance({...base,owner:side},side,0)>0,base.id)}
assert.equal(airfieldImportance(f('catania-gerbini','axis'),'allies',0),0);
assert.ok(airfieldImportance(f('catania-gerbini','axis'),'axis',1)>airfieldImportance(f('tirana','axis'),'axis',1));
assert.ok(airfieldImportance(f('algiers-maison-blanche','allies'),'allies',7)>airfieldImportance(f('algiers-maison-blanche','allies'),'allies',0));
assert.ok(airfieldRoleAffinity(f('malta-ta-qali','allies'),{tipo:'F'},'allies')>airfieldRoleAffinity(f('malta-ta-qali','allies'),{tipo:'HB'},'allies'));
function simulate(fields,models,side,turn,limit){
 const loads=new Map(),counts=new Map(),used=new Map(),stock=new Map(models.map(u=>[u.nome,4])),out=[];
 const opts={side,turn,loads,counts,free:f=>f.slots-(used.get(f.id)||0),remaining:u=>stock.get(u.nome),reachable:(u,f)=>compatibleAirfield(u,f,true),random:()=>.5};
 while(out.length<limit){const q=chooseAirDeployment(fields,models,opts);if(!q)break;const {field:f,unit:u}=q;out.push([f.id,u.nome]);used.set(f.id,(used.get(f.id)||0)+1);stock.set(u.nome,stock.get(u.nome)-1);loads.set(f.id,(loads.get(f.id)||0)+airDeploymentStrength(u));if(!counts.has(f.id))counts.set(f.id,new Map());const c=counts.get(f.id);c.set(u.nome,(c.get(u.nome)||0)+1)}
 return {out,loads,used,stock};
}
const models=[{nome:'F1',tipo:'F',base:'LAND BASED',pt:14},{nome:'B1',tipo:'B',base:'LAND BASED',pt:12},{nome:'P1',tipo:'PB',base:'IDRO',pt:8}];
const axis=['catania-gerbini','comiso','tirana','idro-augusta','idro-olbia'].map(id=>f(id,'axis'));
const x=simulate(axis,models,'axis',1,6);
assert.ok((x.loads.get('catania-gerbini')||0)>(x.loads.get('tirana')||0));
const y=simulate(axis,models,'axis',1,99);
assert.equal(y.out.length,12);
for(const [id,n] of y.used)assert.ok(n<=axis.find(f=>f.id===id).slots);
assert.ok(y.out.every(([id,name])=>compatibleAirfield(models.find(u=>u.nome===name),axis.find(f=>f.id===id),true)));
const allies=['malta-luqa','malta-ta-qali','alexandria-aboukir','nicosia','idro-aboukir'].map(id=>f(id,'allies'));
const q=simulate(allies,models,'allies',2,5);
assert.ok((q.loads.get('malta-luqa')||0)+(q.loads.get('malta-ta-qali')||0)>(q.loads.get('nicosia')||0));
const empty=chooseAirDeployment(axis,models,{side:'axis',loads:new Map(),counts:new Map(),free:()=>0,remaining:()=>4,reachable:()=>true});
assert.equal(empty,null);
console.log('Airfield importance, seasonal shifts, roles, compatibility and stock checks passed');
