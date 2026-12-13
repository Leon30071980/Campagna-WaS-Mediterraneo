import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const merchantSource=readFileSync(new URL('../js/common/strategic-merchant-v316.js',import.meta.url),'utf8');
const pick=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
const helper=pick('function availableConvoyRoutes326(', '\n// v2.40');
const shared=pick('function merchantUsage108(', '\nfunction amphibiousRemaining108(');
const merchant=merchantSource.slice(merchantSource.indexOf('export function merchantUsage('),merchantSource.indexOf('export function logisticsPlan(')).replace('export ','');
const run=new Function('forces','amphibious','editingId','side',`
const ports=[{id:'napoli',owner:'axis'},{id:'taranto',owner:'axis'},{id:'palermo',owner:'axis'},{id:'tripoli',owner:'axis'},{id:'bengasi',owner:'axis'},{id:'malta',owner:'allies'},{id:'gibilterra',owner:'allies'},{id:'alessandria',owner:'allies'}];
const port=id=>ports.find(p=>p.id===id);
const model={row:{side},boot:{merchantRoutes:[{origin:'napoli',destination:'tripoli',pool:'napoli',limit:2},{origin:'napoli',destination:'bengasi',pool:'napoli',limit:2},{origin:'taranto',destination:'tripoli',pool:'taranto',limit:1},{origin:'napoli',destination:'malta',pool:'napoli',limit:2},{origin:'gibilterra',destination:'malta',pool:'gibilterra',limit:2},{origin:'gibilterra',destination:'alessandria',pool:'gibilterra',limit:2}]}};
const draft={forces,amphibious};
${merchant}
${shared}
${helper}
return availableConvoyRoutes326(editingId).map(r=>r.origin+'>'+r.destination);
`);
const c=(id,portId,destinationId)=>({id,name:id,mission:'convoglio',portId,destinationId,shipIds:[]});
const all=['napoli>tripoli','napoli>bengasi','taranto>tripoli'];
assert.deepEqual(run([],null,'','axis'),all);
assert.deepEqual(run([c('c1','napoli','tripoli'),c('c2','napoli','bengasi')],null,'','axis'),['taranto>tripoli']);
assert.deepEqual(run([c('c1','napoli','tripoli'),c('c2','napoli','bengasi')],null,'c1','axis'),all);
assert.deepEqual(run([c('c1','napoli','tripoli')],{portId:'napoli',transports:1},'','axis'),['taranto>tripoli']);
assert.deepEqual(run([c('c1','napoli','tripoli')],{portId:'napoli',transports:1},'c1','axis'),all);
assert.deepEqual(run([c('c1','napoli','tripoli'),c('c2','taranto','tripoli')],{portId:'napoli',transports:1},'','axis'),[]);
assert.deepEqual(run([],null,'','allies'),['gibilterra>malta','gibilterra>alessandria']);
assert.match(source,/nav#tabs\{[^}]*flex-flow:row nowrap[^}]*overflow-x:auto/);
assert.match(source,/friendlyPorts\.filter\(p=>allowedOrigins\.has\(p\.id\)\)/);
assert.match(source,/friendlyPorts\.filter\(p=>allowedDestinations\.has\(p\.id\)\)/);
console.log('v3.26: 7 fixture di rotte e quote, entrambe le fazioni, menu a riga unica e selettori OK');
