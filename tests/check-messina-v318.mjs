import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inflateSync} from 'node:zlib';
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
const png=readFileSync(new URL('../assets/common/maps/mediterranean-regions-v2.png',import.meta.url)),W=png.readUInt32BE(16),H=png.readUInt32BE(20),chunks=[];assert.equal(png[24],8);assert.equal(png[25],0);for(let i=8;i<png.length;){const n=png.readUInt32BE(i);if(png.toString('ascii',i+4,i+8)==='IDAT')chunks.push(png.subarray(i+8,i+8+n));i+=12+n;}const data=inflateSync(Buffer.concat(chunks)),pix=new Uint8Array(W*H);function paeth(a,b,c){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;}for(let y=0;y<H;y++){const f=data[y*(W+1)];for(let x=0;x<W;x++){const i=y*W+x,a=x?pix[i-1]:0,b=y?pix[i-W]:0,c=x&&y?pix[i-W-1]:0;pix[i]=(data[y*(W+1)+x+1]+(f===0?0:f===1?a:f===2?b:f===3?(a+b)>>1:paeth(a,b,c)))&255;}}
const rt=createSeaRouter(mediterraneanMask(pix,W,H),W,H),a=rt.snapPort([619,253],'tirreno'),b=rt.snapPort([694,266],'ionio');for(const [start,end,z] of [[a,b,['tirreno','ionio']],[b,a,['ionio','tirreno']],[a,b,['tirreno','sicilia','ionio']]]){const r=rt.orderedRoute(start,end,z);assert.equal(r.exact,true);assert.deepEqual(rt.zoneTrace(r.raw),z);if(z.length===2)assert.ok(r.raw.some(p=>p.join(',')===MESSINA_PASSAGE[2].join(',')));else assert.ok(!r.raw.some(p=>p.join(',')===MESSINA_PASSAGE[2].join(',')));}console.log('236 restored routes and actual raster crossing tests passed');
