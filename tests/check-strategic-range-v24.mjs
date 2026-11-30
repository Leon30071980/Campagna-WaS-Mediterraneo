import assert from 'node:assert/strict';
import {PORTS,ZONES} from '../js/common/strategic-geography-v2.js';
import {endurance,forceBudget,zoneReach,portRoute,evaluateConvoy,evaluateEscort,evaluateTransfer,missionZones,PORT_ZONE_NM,ZONE_EDGES} from '../js/common/strategic-range-v24.js';
assert.equal(Object.keys(PORT_ZONE_NM).length,PORTS.length);
for(const p of PORTS){assert.equal(PORT_ZONE_NM[p.id].length,ZONES.length);assert(PORT_ZONE_NM[p.id].every(n=>Number.isFinite(n)&&n>0));}
const ship=(nome,tipo)=>({nome,tipo});
const soldati=ship('Granatiere','DD'),nav=ship('Vivaldi','DD'),bb=ship('Littorio','BB'),rn=ship('Jervis','DD');
assert.equal(endurance(soldati).nm,2200);assert.equal(forceBudget([bb,nav,soldati]).radius,660);assert.equal(forceBudget([bb,nav]).radius,1140);
assert.equal(endurance(ship('Inventata','DD')).quality,'type-estimate');
assert.equal(forceBudget([ship('Inventata','UNKNOWN')]).budget,0);
assert(!zoneReach('taranto',[]).some(z=>z.reachable));
assert(zoneReach('taranto',[soldati]).find(z=>z.zoneId==='ionio').reachable);
assert(!zoneReach('taranto',[soldati]).find(z=>z.zoneId==='levante').reachable);
for(const a of PORTS)for(const b of PORTS){if(a.id===b.id)continue;const r=portRoute(a.id,b.id),s=portRoute(b.id,a.id);assert.equal(r.nm,s.nm);assert.deepEqual(r.zones,[...s.zones].reverse());assert.equal(r.zones[0],a.zoneId);assert.equal(r.zones.at(-1),b.zoneId);for(let i=1;i<r.zones.length;i++)assert(ZONE_EDGES.some(e=>e[0]===r.zones[i-1]&&e[1]===r.zones[i]||e[1]===r.zones[i-1]&&e[0]===r.zones[i]));}
assert.equal(portRoute('gibilterra','malta').nm,1025);
assert(!evaluateConvoy('gibilterra','malta',[soldati]).reachable);
assert(evaluateConvoy('gibilterra','malta',[soldati],{refuelAtDestination:true}).reachable);
assert(evaluateConvoy('gibilterra','malta',[rn]).reachable);
const c=evaluateConvoy('gibilterra','malta',[rn]);
assert(evaluateEscort('gibilterra',c,[rn]).reachable);
assert(!evaluateEscort('gibilterra',c,[soldati]).reachable);
assert(evaluateEscort('malta',c,[soldati],1,2).zones.includes('sicilia'));
assert(evaluateTransfer('gibilterra','malta',[soldati]).reachable);
const f={id:'a',mission:'convoglio',portId:'gibilterra',destinationId:'malta'};
assert.deepEqual(missionZones({mission:'scorta',escortFor:'a',escortStart:1,escortEnd:2},[f]),['africa-ovest','sicilia']);
assert.throws(()=>missionZones({mission:'scorta',escortFor:'a',escortStart:2,escortEnd:0},[f]));
console.log('OK: matrice 41×12, budget, 1640 rotte, scorte e missioni');
// v2.7 — percorsi visivi e anteprima rinforzi, senza mutare il protocollo.
import {seaZoneRoute,evaluateRendezvous,portRoute as route27,forceBudget as budget27} from '../js/common/strategic-range-v24.js';
import assert27 from 'node:assert/strict';
assert27.deepEqual(seaZoneRoute('sicilia','sicilia'),['sicilia']);
const visual27=seaZoneRoute('ligure','ionio');assert27.equal(visual27[0],'ligure');assert27.equal(visual27.at(-1),'ionio');
const unit27={nome:'TEST DD',tipo:'DD'};const r27=evaluateRendezvous('taranto','napoli','tripoli',[unit27]);assert27.equal(r27.required,2*(route27('taranto','napoli').nm+route27('napoli','tripoli').nm));assert27.equal(r27.reachable,r27.required<=budget27([unit27]).budget);

// v2.8 — una scorta verso Tripoli non scompare selezionando il suo convoglio.
import {visibleForceRoutes,routeOffsetPoints} from '../js/common/strategic-range-v24.js';
const convoy28={id:'c',mission:'convoglio',portId:'napoli',destinationId:'tripoli'},escort28={id:'s',mission:'scorta',escortFor:'c',portId:'taranto'},other28={id:'p',mission:'pattugliamento'};
assert.deepEqual(visibleForceRoutes([escort28,other28,convoy28],'s').map(f=>f.id),['c','s']);assert.deepEqual(visibleForceRoutes([escort28,other28,convoy28],'c').map(f=>f.id),['c','s']);assert.equal(visibleForceRoutes([escort28,other28,convoy28],'').length,3);assert.deepEqual(routeOffsetPoints([[0,0],[100,0]],11),[[0,0],[50,11],[100,0]]);

// v2.9 — poligoni disgiunti e centri cartografici validi.
import {MAP_SECTORS,sectorPolygon,pointInSector} from '../js/common/strategic-map-v29.js';
assert.equal(Object.keys(MAP_SECTORS).length,12);
const centers29=JSON.parse('{"occidente":[185,319],"baleari":[379,284],"ligure":[463,191],"tirreno":[561,263],"africa-ovest":[352,339],"sicilia":[581,427],"ionio":[742,372],"adriatico":[681,186],"libia":[746,485],"egeo":[900,320],"creta":[908,456],"levante":[1080,473]}');
for(const [id,xy]of Object.entries(centers29))assert(pointInSector(xy,sectorPolygon(id)),id);
for(let y=1;y<731;y+=5)for(let x=1;x<1305;x+=5)assert(Object.values(MAP_SECTORS).filter(poly=>pointInSector([x,y],poly)).length<=1,'Overlap '+x+','+y);

// v2.10: grouping preserves home ports and verifies each group separately.
import {groupForceMembers,assessMultiportMission} from '../js/common/strategic-multiport-v210.js';
const stations210=[{ship:'A',portId:'messina'},{ship:'B',portId:'augusta'}],units210=Object.fromEntries(['A','B'].map(nome=>[nome,{nome,tipo:'DD'}]));
const groups210=groupForceMembers(['A','B'],stations210,id=>units210[id]);assert.equal(groups210.length,2);assert.equal(groups210[1].portId,'augusta');assert(assessMultiportMission({portId:'messina',mission:'pattugliamento',zoneId:'ionio'},groups210).reachable);assert.throws(()=>groupForceMembers(['A','A'],stations210,id=>units210[id]));assert.throws(()=>assessMultiportMission({portId:'messina',mission:'convoglio',destinationId:'tripoli',refuelAtDestination:true},groups210));
