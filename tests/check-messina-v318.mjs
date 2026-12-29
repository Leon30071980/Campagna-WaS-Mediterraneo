import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readMapRaster} from './helpers/map-raster.mjs';
import {portRoute,evaluateConvoy,convoyRouteOptions106,missionZones} from '../js/common/strategic-range-v318.js';
import {createSeaRouter,MESSINA_PASSAGE} from '../js/common/strategic-route-map-v39.js';
import {mediterraneanMask} from '../js/common/strategic-map-v234.js';
// SQL 110 inserts the Libyan Sea in 22 of the 236 directed routes from SQL 107.
const patch=JSON.parse(readFileSync(new URL('../docs/107_messina_routes.json',import.meta.url)));
const current=JSON.parse(readFileSync(new URL('../docs/110_geography_candidate.json',import.meta.url)));
const routes=new Map(current.routes.map(r=>[r.origin+'|'+r.destination,r]));
assert.equal(patch.length,236);
let viaLibico=0;
for(const r of patch){
 const ref=routes.get(r.origin+'|'+r.destination);
 const direct=portRoute(r.origin,r.destination),reverse=portRoute(r.destination,r.origin);
 assert.deepEqual(ref.old_zones,r.zones);
 assert.deepEqual(direct.zones,ref.zones);
 assert.deepEqual(direct.zones.filter(z=>z!=='libico'),r.zones);
 if(direct.zones.includes('libico'))viaLibico++;
 assert.equal(direct.nm,r.nm);assert.equal(reverse.nm,r.nm);
 assert.deepEqual(reverse.zones,[...ref.zones].reverse());
}
assert.equal(viaLibico,22);
assert.deepEqual(portRoute('napoli','taranto').zones,['tirreno','ionio']);assert.equal(portRoute('napoli','taranto').nm,775);assert.equal(portRoute('napoli','taranto',['tirreno','sicilia','ionio']).nm,900);assert.ok(convoyRouteOptions106('napoli','taranto').some(r=>r.zones.join('|')==='tirreno|sicilia|ionio'));
assert.equal(evaluateConvoy('napoli','taranto',[],{routeZones:['tirreno','sicilia','ionio']}).required,1800);
const {W,H,pix}=readMapRaster();
const rt=createSeaRouter(mediterraneanMask(pix,W,H),W,H),a=rt.snapPort([619,253],'tirreno'),b=rt.snapPort([694,266],'ionio');for(const [start,end,z] of [[a,b,['tirreno','ionio']],[b,a,['ionio','tirreno']],[a,b,['tirreno','sicilia','ionio']]]){const r=rt.orderedRoute(start,end,z);assert.equal(r.exact,true);assert.deepEqual(rt.zoneTrace(r.raw),z);if(z.length===2)assert.ok(r.raw.some(p=>p.join(',')===MESSINA_PASSAGE[2].join(',')));else assert.ok(!r.raw.some(p=>p.join(',')===MESSINA_PASSAGE[2].join(',')));}console.log('236 restored routes and actual raster crossing tests passed');
