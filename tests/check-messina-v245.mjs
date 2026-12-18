import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
// v2.45 applied to geography 091. Its live JS module now describes nine sectors.
const {ports:PORTS,zones:ZONES}=JSON.parse(readFileSync(new URL('../geografia-091-bozza.json',import.meta.url)));
assert.equal(PORTS.length,41);assert.equal(ZONES.length,8);
import {portRoute,configureMessinaRoutes} from '../js/common/strategic-range-v245.js';
import {MESSINA_ROUTES} from '../js/common/strategic-messina-v245.js';
assert.deepEqual(portRoute('napoli','taranto').zones,['tirreno','sicilia','ionio']);
assert.equal(configureMessinaRoutes('messina-v1'),true);
assert.equal(Object.keys(MESSINA_ROUTES).length,470);
assert.deepEqual(portRoute('napoli','taranto').zones,['tirreno','ionio']);
assert.deepEqual(portRoute('taranto','napoli').zones,['ionio','tirreno']);
for(const a of PORTS)for(const b of PORTS){if(a.id===b.id)continue;const r=portRoute(a.id,b.id),s=portRoute(b.id,a.id);assert.equal(r.nm,s.nm);assert.deepEqual(r.zones,[...s.zones].reverse());assert.equal(r.zones[0],a.zoneId);assert.equal(r.zones.at(-1),b.zoneId);for(let i=1;i<r.zones.length;i++)assert(ZONES.find(z=>z.id===r.zones[i-1]).neighbors.includes(r.zones[i]));}
assert.equal(configureMessinaRoutes(undefined),true);
assert.deepEqual(portRoute('napoli','taranto').zones,['tirreno','sicilia','ionio']);
console.log('OK: 1640 rotte, 470 aggiornamenti Messina, attivazione sincronizzata');
