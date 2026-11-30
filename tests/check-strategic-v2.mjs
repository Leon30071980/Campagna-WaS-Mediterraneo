import assert from 'node:assert/strict';
import {STRATEGIC_PORTS,logisticsFor,portCapacity,planRepairs} from '../js/common/strategic-logistics-v2.js';
import {ZONES,PORTS,PORT_BY_ID,portSide,inRange,defaultPortStatus} from '../js/common/strategic-geography-v2.js';
import {createStrategicState,stationShip,putForce,putWing,setRepairs,applyBattleDamage,advanceSide,resolveMissions,validateState} from '../js/common/strategic-campaign-v2.js';
let count=0;
function test(name,fn){fn();count++;console.log('OK '+name);}
const ship=(nome,tipo,portId,damage=0,maxHull=4)=>({nome,tipo,portId,damage,maxHull});
const force=(id,portId,zoneId,shipIds,mission='pattugliamento',extra={})=>({id,name:id,portId,zoneId,shipIds,mission,...extra});
test('41 porti univoci e 12 zone con adiacenze reciproche',()=>{
 assert.equal(STRATEGIC_PORTS.length,41);assert.equal(new Set(PORTS.map(p=>p.id)).size,41);assert.equal(ZONES.length,12);
 for(const z of ZONES)for(const n of z.neighbors)assert.equal(inRange(n,z.id),true);
});
test('cronologia Tobruk e Tunisia',()=>{
 assert.equal(portSide(PORT_BY_ID.tobruk,0),'axis');assert.equal(portSide(PORT_BY_ID.tobruk,2),'allies');assert.equal(portSide(PORT_BY_ID.tobruk,6),'axis');assert.equal(portSide(PORT_BY_ID.tobruk,7),'allies');assert.equal(portSide(PORT_BY_ID.biserta,7),'axis');assert.equal(portSide(PORT_BY_ID.biserta,8),'allies');
});
test('catalogo SUB e classe tipo',()=>{assert.equal(logisticsFor({cls:'sottomarino',tipo:'SUB'}).pcp,1);assert.equal(logisticsFor({cls:'nave',tipo:'BB',refitted:true}).pr,4);});
test('Malta: PCP e PR indipendenti',()=>assert.deepEqual(portCapacity(PORT_BY_ID.malta,defaultPortStatus(PORT_BY_ID.malta,5)),{pcp:60,pr:4}));
test('riparazione Taranto: 20 PR e nessuna mutazione',()=>{
 const u=[ship('Vittorio Veneto','BB','taranto',2,5),{...ship('Giulio Cesare','BB','taranto',1),refitted:true},ship('Zara','CA','taranto',1),ship('Garibaldi','CL','taranto',1),ship('Granatiere','DD','taranto',1,2)];
 const r=planRepairs(PORT_BY_ID.taranto,u,u.map(x=>({id:x.nome,hull:x.damage})),'axis');assert.equal(r.used,20);assert.equal(u[0].damage,2);assert.ok(r.units.every(x=>x.damage===0));
});
test('rifiuta scafo duplicato e assegnazione avversaria',()=>{
 assert.throws(()=>createStrategicState('axis',0,[ship('A','DD','taranto'),ship('A (II)','DD','taranto')]));
 assert.throws(()=>createStrategicState('axis',0,[ship('A','DD','malta')]));
});
test('non consente override proprietario',()=>{
 const s=createStrategicState('axis',0,[ship('A','DD',null)]);s.ports.malta={side:'axis'};
 assert.throws(()=>stationShip(s,'A','malta'));
});
test('raggio, classe e capienza',()=>{
 const s=createStrategicState('axis',0,[ship('A','BB','taranto')]);
 assert.throws(()=>stationShip(s,'A','genova'));assert.throws(()=>stationShip(s,'A','navarino'));
 assert.throws(()=>putForce(s,force('F','taranto','levante',['A'])));
 assert.throws(()=>createStrategicState('axis',0,Array.from({length:13},(_,i)=>ship('A'+i,'BB','taranto'))));
});
test('flotta manuale senza scafi ripetuti',()=>{
 const s=createStrategicState('axis',0,[ship('A','DD','taranto')]);const a=putForce(s,force('F','taranto','ionio',['A']));
 assert.throws(()=>putForce(a,force('G','taranto','ionio',['A'])));assert.equal(s.forces.length,0);
});
test('riparazioni bloccano sortite, max 2 Hull, recupero a nuovo turno',()=>{
 const s=createStrategicState('axis',0,[ship('A','CA','taranto',3,4)]);
 assert.throws(()=>putForce(s,force('F','taranto','ionio',['A'])));
 assert.throws(()=>setRepairs(s,'taranto',[{id:'A',hull:3}]));
 const a=setRepairs(s,'taranto',[{id:'A',hull:2}]);const b=advanceSide(a);assert.equal(b.ships[0].damage,1);assert.equal(b.turn,1);assert.equal(a.ships[0].damage,3);
});
test('trasferimento occupa il turno',()=>{
 const s=createStrategicState('axis',0,[ship('A','DD','taranto')]);
 const a=stationShip(s,'A','brindisi');assert.equal(a.ships[0].transferringThisTurn,true);
 assert.throws(()=>putForce(a,force('F','brindisi','adriatico',['A'])));
 assert.equal(advanceSide(a).ships[0].transferringThisTurn,false);
});
test('4 stormi dello stesso tipo, non 5',()=>{
 let s=createStrategicState('axis',0);for(let i=0;i<4;i++)s=putWing(s,{id:'w'+i,typeId:'SM79',baseId:'taranto',zoneId:'ionio'});
 assert.throws(()=>putWing(s,{id:'w4',typeId:'SM79',baseId:'taranto',zoneId:'ionio'}));
 assert.throws(()=>putWing(s,{id:'w9',typeId:'X',baseId:'taranto',zoneId:'levante'}));
});
test('convoglio non avvistato riuscito, avvistato battaglia',()=>{
 let a=createStrategicState('axis',0,[ship('A','DD','tripoli')]);
 a=putForce(a,force('C','tripoli','sicilia',['A'],'convoglio',{destinationId:'trapani'}));
 let b=createStrategicState('allies',0,[ship('B','DD','malta')]);b=putForce(b,force('I','malta','sicilia',['B'],'intercettazione'));
 assert.equal(resolveMissions(a,b,()=>3).convoys[0].status,'riuscito');
 const r=resolveMissions(a,b,()=>4);assert.equal(r.convoys[0].status,'battaglia');assert.equal(r.contacts.length,1);
});
test('scorta associata e nessun doppio impiego intercettore',()=>{
 let a=createStrategicState('axis',0,[ship('A','DD','tripoli'),ship('AA','DD','tripoli'),ship('AB','DD','tripoli')]);
 a=putForce(a,force('C','tripoli','sicilia',['A'],'convoglio',{destinationId:'trapani'}));
 a=putForce(a,force('E','tripoli','sicilia',['AA'],'scorta',{escortFor:'C'}));
 a=putForce(a,force('C2','tripoli','sicilia',['AB'],'convoglio',{destinationId:'trapani'}));
 let b=createStrategicState('allies',0,[ship('B','DD','malta')]);b=putForce(b,force('I','malta','sicilia',['B'],'intercettazione'));
 const r=resolveMissions(a,b,()=>6);assert.equal(r.contacts.length,1);assert.deepEqual(r.contacts[0].escorts,['E']);assert.equal(r.convoys.filter(x=>x.status==='battaglia').length,1);
});
test('Hull persistente e affondamento definitivo',()=>{
 const s=putForce(createStrategicState('axis',0,[ship('A','DD','taranto',0,2)]),force('F','taranto','ionio',['A']));
 const a=applyBattleDamage(s,[{id:'A',hullLost:2}]);assert.equal(a.ships[0].sunk,true);assert.equal(a.ships[0].portId,null);
 assert.throws(()=>stationShip(a,'A','taranto'));assert.equal(advanceSide(a).ships[0].sunk,true);
});
console.log(count+' test strategici superati');
