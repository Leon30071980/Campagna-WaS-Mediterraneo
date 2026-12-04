import assert from 'node:assert/strict';
import {counterKey,manualCounterBox,retargetCounterPath,counterVisibleOverlap} from '../js/common/strategic-counter-drag-v295.js';
const b={x:100,y:100,w:80,h:40},zoneAt=p=>p[0]<300?'a':'b';
assert.deepEqual(manualCounterBox(b,[180,160],'a',zoneAt),{x:140,y:140,w:80,h:40});
assert.equal(manualCounterBox(b,[320,160],'a',zoneAt),null);
assert.equal(manualCounterBox(b,[180,160],'a',zoneAt,[{x:150,y:150,w:20,h:20}]),null);
assert.deepEqual(manualCounterBox(b,[210,160],'a',zoneAt,[],[[190,170],[250,180]]),{x:150,y:150,w:80,h:40});
assert.equal(manualCounterBox(b,[210,160],'a',zoneAt,[],[]),null);
assert.notEqual(counterKey('a','tf',0),counterKey('a','tf',1));
assert.deepEqual(retargetCounterPath([[0,0],[90,90],[140,120]],{x:140,y:140,w:80,h:40}),[[0,0],[90,90],[180,160]]);
console.log('Counter movement constraints and preview endpoints verified');

import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes('manualCounterBox(b,p,d.card.item.id,counterSeaZone,[],track)'));
assert.ok(html.includes('router.orderedRoute(start,target,seq,null,boxes)'));
assert.ok(html.includes('if(e.type===\'pointerup\'&&d.next)'));
assert.ok(html.includes('.v28-routes *'));

// At 2x zoom the same nominal boxes overlap, but the drawn boxes do not.
const tf={x:100,y:100,w:80,h:60},air={x:150,y:110,w:80,h:40};
assert.equal(counterVisibleOverlap(tf,air,1),true);
assert.equal(counterVisibleOverlap(tf,air,.5),false);
assert.equal(counterVisibleOverlap(tf,{x:140,y:110,w:80,h:40},.5),false);
assert.equal(counterVisibleOverlap(tf,{x:139,y:110,w:80,h:40},.5),true);
assert.ok(html.includes('counterVisibleOverlap(next,o,k)'));
assert.ok(html.includes('manualCounterBox(item.box,p,item.id,counterSeaZone,[],track)'));
