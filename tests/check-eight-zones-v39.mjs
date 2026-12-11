import assert from 'node:assert/strict';
import {ZONES,PORTS,AIRFIELDS} from '../js/common/strategic-geography-v234.js';
import {SEAPLANE_FIELDS} from '../js/common/strategic-seaplane-v39.js';
import {portRoute,ZONE_EDGES,ZONE_IDS,PORT_ZONE_NM,configureNavalRouteProtocol,NAVAL_ROUTE_PROTOCOL_099} from '../js/common/strategic-range-v39.js';
import {MAP_SECTORS,MAP_CENTERS} from '../js/common/strategic-map-v234.js';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/102B_install_data.json',import.meta.url)));configureNavalRouteProtocol(NAVAL_ROUTE_PROTOCOL_099);
assert.equal(ZONES.length,8);assert.equal(PORTS.length,41);assert.equal(AIRFIELDS.length+SEAPLANE_FIELDS.length,50);assert.equal(d.routes.length,1640);assert.equal(d.airDistances.length,400);assert.equal(d.portDistances.length,328);assert.equal(new Set(d.airDistances.map(x=>x.base_id+'|'+x.zone_id)).size,400);
const map=new Map(d.routes.map(r=>[r.origin+'|'+r.destination,r]));for(const r of d.routes){const a=portRoute(r.origin,r.destination);assert.equal(a.nm,r.nm);assert.deepEqual(a.zones,r.zones);assert.deepEqual(map.get(r.destination+'|'+r.origin).zones,[...r.zones].reverse());assert.equal(r.zones[0],PORTS.find(p=>p.id===r.origin).zoneId);assert.equal(r.zones.at(-1),PORTS.find(p=>p.id===r.destination).zoneId);for(let i=1;i<r.zones.length;i++)assert(ZONES.find(z=>z.id===r.zones[i-1]).neighbors.includes(r.zones[i]));}for(const z of ZONES){assert(MAP_SECTORS[z.id]);assert(MAP_CENTERS[z.id]);}console.log('102B: eight-zone reference verified');
