import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readableCounterScale,shortCounterMission,canDropCounter} from '../js/common/strategic-counter-v313.js';
assert.equal(readableCounterScale([0,0,1305,731],.5),1.8);assert.equal(shortCounterMission('intercettazione'),'INTERCETTA');assert.equal(shortCounterMission('convoglio'),'CONVOGLIO');
const b={x:0,y:0,w:60,h:40},o=[{...b}];assert.equal(canDropCounter(b,{...b,x:20},o,1),true);assert.equal(canDropCounter({...b,x:80},{...b,x:20},o,1),false);
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.ok(html.includes('bindCounterPointer(m,{'));assert.ok(html.includes('completed&&commitCounter(d)'));console.log('Counter scale and drag regression checks passed');
