import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {portRoute,missionZones,configureNavalRouteProtocol,NAVAL_ROUTE_PROTOCOL_099} from '../js/common/strategic-range-v33.js';
import {assessMultiportMission} from '../js/common/strategic-multiport-v33.js';
import {NAVAL_ROUTE_PATCH_099} from '../js/common/strategic-route-patch-v33.js';
import {PORTS,ZONE_BY_ID} from '../js/common/strategic-geography-v268.js';
const p=JSON.parse(readFileSync(new URL('../docs/099_route_patch.json',import.meta.url),'utf8'));
assert.equal(p.length,412);assert.equal(Object.keys(NAVAL_ROUTE_PATCH_099).length,412);
assert.deepEqual(portRoute('alessandria','malta').zones,['levante','egeo','ionio']);
assert.equal(configureNavalRouteProtocol(NAVAL_ROUTE_PROTOCOL_099),true);
assert.equal(configureNavalRouteProtocol(NAVAL_ROUTE_PROTOCOL_099),false);
for(const a of PORTS)for(const b of PORTS){if(a.id===b.id)continue;const r=portRoute(a.id,b.id),reverse=portRoute(b.id,a.id);assert.equal(r.nm,reverse.nm);assert.deepEqual(r.zones,[...reverse.zones].reverse());assert.equal(r.zones[0],a.zoneId);assert.equal(r.zones.at(-1),b.zoneId);for(let i=1;i<r.zones.length;i++)assert.ok(ZONE_BY_ID[r.zones[i-1]].neighbors.includes(r.zones[i]));}
for(const r of p){const v=portRoute(r.origin,r.destination);assert.equal(v.nm,r.nm);assert.deepEqual(v.zones,r.zones);}
for(const a of ['alessandria','port-said','haifa','beirut','limassol','famagosta','mersa-matruh'])assert.deepEqual(portRoute(a,'malta').zones,['levante','ionio']);
const convoy={id:'c',mission:'convoglio',portId:'alessandria',destinationId:'malta'};
assert.deepEqual(missionZones(convoy,[convoy]),['levante','ionio']);
assert.deepEqual(missionZones({mission:'scorta',escortFor:'c',escortStart:0,escortEnd:1},[convoy]),['levante','ionio']);
assert.deepEqual(portRoute('alessandria','pireo').zones,['levante','egeo']);
assert.equal(configureNavalRouteProtocol(undefined),true);
assert.deepEqual(portRoute('alessandria','malta').zones,['levante','egeo','ionio']);
console.log('099 route matrix and convoy protocol tests passed');
