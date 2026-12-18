import assert from 'node:assert/strict';
import {ZONES,PORTS,AIRFIELDS} from '../js/common/strategic-geography-v268.js';
import {MAP_SECTORS,pointInSector} from '../js/common/strategic-map-v268.js';
import {readFileSync} from 'node:fs';
// Compare the historical merger with its original eight polygons, before the Libyan Sea.
const ref=JSON.parse(readFileSync(new URL('../geografia-091-bozza.json',import.meta.url)));
const OLD=Object.fromEntries(ref.zones.map(z=>[z.id,z.polygon]));
assert.equal(Object.keys(OLD).length,8);
import {ZONE_IDS,ZONE_EDGES,PORT_ZONE_NM,portRoute} from '../js/common/strategic-range-v268.js';
import {visualZone} from '../js/common/strategic-route-map-v268.js';
const map=z=>z==='sardegna'?'occidente':z==='sicilia'?'ionio':z;
assert.equal(ZONES.length,6);assert.equal(PORTS.length,41);assert.equal(AIRFIELDS.length,29);
assert.equal(AIRFIELDS.reduce((n,a)=>n+a.slots,0),110);
assert.equal(ZONES.find(z=>z.id==='ionio').name,'Mediterraneo Centrale');
assert.equal(PORTS.find(p=>p.id==='cagliari').zoneId,'occidente');
assert.equal(PORTS.find(p=>p.id==='malta').zoneId,'ionio');
assert.equal(ZONE_EDGES.length,7);
for(const z of ZONES)for(const n of z.neighbors)assert.ok(ZONES.find(x=>x.id===n).neighbors.includes(z.id));
const fnv=x=>{let h=2166136261;for(const c of JSON.stringify(x))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(16).padStart(8,'0')};
const sort=x=>Object.entries(x).sort(([a],[b])=>a<b?-1:a>b?1:0);
const routes={};for(const a of PORTS)for(const b of PORTS)if(a.id!==b.id){const r=portRoute(a.id,b.id);assert.equal(r.zones[0],a.zoneId);assert.equal(r.zones.at(-1),b.zoneId);assert.ok(r.zones.every((z,i)=>!i||ZONES.find(x=>x.id===z).neighbors.includes(r.zones[i-1])));routes[a.id+'|'+b.id]=[r.nm,r.zones]}
assert.equal(Object.keys(routes).length,1640);assert.equal(fnv(sort(routes)),'f7326fb3');assert.equal(fnv(sort(PORT_ZONE_NM)),'a8b26fbe');
assert.deepEqual(Object.keys(MAP_SECTORS),ZONE_IDS);
for(let y=.5;y<731;y+=3)for(let x=.5;x<1305;x+=3){const p=[x,y],z=Object.keys(OLD).find(k=>pointInSector(p,OLD[k]));assert.equal(visualZone(p),map(z)??null);}
console.log('Nhost 097 geography, routes, distances and polygon coverage verified');
