import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ZONES,PORTS,AIRFIELDS} from '../js/common/strategic-geography-v234.js';
import {SEAPLANE_FIELDS} from '../js/common/strategic-seaplane-v39.js';
import {MAP_SECTORS,MAP_CENTERS,pointInSector} from '../js/common/strategic-map-v234.js';
import {portRoute,missionZones,ZONE_EDGES,distanceToZone,configureNavalRouteProtocol,configureMessinaRoutes} from '../js/common/strategic-range-v318.js';
const d=JSON.parse(readFileSync(new URL('../docs/110_geography_candidate.json',import.meta.url),'utf8'));
configureNavalRouteProtocol('naval-routes-102b-v1');configureMessinaRoutes('messina-v1');
assert.equal(ZONES.length,9);assert.equal(PORTS.length,41);assert.equal(AIRFIELDS.length+SEAPLANE_FIELDS.length,50);
for(const z of d.zones)assert.deepEqual([...ZONES.find(x=>x.id===z.id).neighbors].sort(),[...z.neighbors].sort());
for(const p of d.ports)assert.equal(PORTS.find(x=>x.id===p.id).zoneId,p.zone_id);
for(const f of d.airfields)assert.equal([...AIRFIELDS,...SEAPLANE_FIELDS].find(x=>x.id===f.id).zoneId,f.zone_id);
assert.equal(d.routes.length,1640);assert.equal(d.portDistances.length,369);assert.equal(d.airDistances.length,450);assert.equal(d.edges.length,26);
for(const q of d.routes){const v=portRoute(q.origin,q.destination);assert.equal(v.nm,q.nm);assert.deepEqual(v.zones,q.zones);assert.equal(v.zones[0],PORTS.find(x=>x.id===q.origin).zoneId);assert.equal(v.zones.at(-1),PORTS.find(x=>x.id===q.destination).zoneId);for(let i=1;i<v.zones.length;i++)assert(ZONE_EDGES.some(e=>e[0]===v.zones[i-1]&&e[1]===v.zones[i]||e[1]===v.zones[i-1]&&e[0]===v.zones[i]));}
for(const q of d.portDistances)assert.equal(distanceToZone(q.port_id,q.zone_id),q.nm);
for(const [id,p] of Object.entries(MAP_CENTERS))assert(pointInSector(p,MAP_SECTORS[id]));
let gaps=0,overlaps=0;for(let y=.5;y<731;y+=3)for(let x=.5;x<1305;x+=3){const n=Object.values(MAP_SECTORS).filter(poly=>pointInSector([x,y],poly)).length;if(!n)gaps++;if(n>1)overlaps++}
assert.equal(gaps,0);assert.equal(overlaps,0);
const f={id:'c',mission:'convoglio',portId:'genova',destinationId:'bengasi'},e={mission:'scorta',escortFor:'c',escortStart:2,escortEnd:2};
assert.deepEqual(portRoute('genova','bengasi').zones,['tirreno','ionio','libico']);
assert.deepEqual(portRoute('alessandria','malta').zones,['levante','libico','sicilia']);
assert.deepEqual(portRoute('tripoli','bengasi').zones,['sicilia','libico']);
assert.deepEqual(missionZones(e,[f,e]),['libico']);
assert.deepEqual(missionZones({mission:'pattugliamento',zoneId:'libico'},[]),['libico']);
assert(!ZONE_EDGES.some(e=>e.includes('ionio')&&e.includes('levante')));
console.log('SQL 110 candidate: 9 zones, 41 ports, 50 bases, 1640 routes, 369 naval distances, polygon sampling, escort Libico OK');
