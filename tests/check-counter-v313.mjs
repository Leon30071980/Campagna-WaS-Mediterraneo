import assert from 'node:assert/strict';
import {bindCounterPointer} from '../js/common/strategic-counter-pointer-v314.js';
import {readFileSync} from 'node:fs';
import {readableCounterScale,shortCounterMission,canDropCounter} from '../js/common/strategic-counter-v313.js';
assert.equal(readableCounterScale([0,0,1305,731],.5),1.8);assert.equal(shortCounterMission('intercettazione'),'INTERCETTA');assert.equal(shortCounterMission('convoglio'),'CONVOGLIO');
const b={x:0,y:0,w:60,h:40},o=[{...b}];assert.equal(canDropCounter(b,{...b,x:20},o,1),true);assert.equal(canDropCounter({...b,x:80},{...b,x:20},o,1),false);
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes('bindCounterPointer(m,{'));
const listeners=new Map(),events=[];
const host={
 addEventListener:(key,handler)=>listeners.set(key,handler),
 removeEventListener:(key,handler)=>{if(listeners.get(key)===handler)listeners.delete(key)}
};
const emit=(name,x=10,id=1)=>listeners.get(name)?.({clientX:x,clientY:20,button:0,pointerId:id,stopPropagation(){},preventDefault(){}});
const detach=bindCounterPointer(host,{
 pick:()=>({}),press:()=>{},start:()=>events.push('start'),move:()=>{},
 end:(d,e,completed)=>events.push(completed?'drop':'cancel')
},host);
emit('pointerdown');emit('pointermove',12);emit('pointerup',12);
emit('pointerdown');emit('pointermove',30,2);emit('pointerup',20);
emit('pointerdown');emit('pointermove',17);emit('pointercancel',17);
assert.deepEqual(events,['cancel','start','drop','start','cancel']);
assert.deepEqual([...listeners.keys()],['pointerdown']);detach();assert.equal(listeners.size,0);
console.log('Counter scale, click threshold, different pointers, drag, cancellation and cleanup verified');
