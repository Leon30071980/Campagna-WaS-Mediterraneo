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

import {html,between,evaluate} from './helpers/command.mjs';
assert.ok(html.includes('freeCounterBox(b,p,MAP_W,MAP_H)'));
assert.ok(html.includes('router.orderedRoute(start,target,seq,null,boxes)'));
// The asynchronous drop must wait for confirmation, ignore cancelled drags and reset the pending state.
const bind=between('bindCounterPointer(m,{','const dragThreshold=');
for(const [completed,accepted] of [[false,false],[true,false],[true,true]]){
 let end,release,commits=0,reverted=0,renders=0;
 const m={isConnected:true,classList:{remove(){}}},event={altKey:false};
 const d={active:true,card:{box:b}},hoverStatus={};
 const isPending=evaluate('let counterDrag,suppressDragClick,pendingCounter363=false;'+bind,{
  m,hoverStatus,model:{},bindCounterPointer:(node,h)=>{end=h.end},
  commitCounter:(data,e)=>{assert.equal(data,d);assert.equal(e,event);commits++;return new Promise(resolve=>{release=resolve})},
  previewCounter:(data,box)=>{assert.equal(box,b);reverted++},setTimeout:f=>f(),render:()=>renders++
 },'()=>pendingCounter363');
 const done=end(d,event,completed);
 if(completed){assert(isPending());assert.equal(renders,0);release(accepted)}
 await done;
 assert(!isPending());assert.equal(commits,Number(completed));
 assert.equal(reverted,Number(!accepted));assert.equal(renders,Number(accepted));
}
assert.ok(html.includes('.v28-routes *'));

// At 2x zoom the same nominal boxes overlap, but the drawn boxes do not.
const tf={x:100,y:100,w:80,h:60},air={x:150,y:110,w:80,h:40};
assert.equal(counterVisibleOverlap(tf,air,1),true);
assert.equal(counterVisibleOverlap(tf,air,.5),false);
assert.equal(counterVisibleOverlap(tf,{x:140,y:110,w:80,h:40},.5),false);
assert.equal(counterVisibleOverlap(tf,{x:139,y:110,w:80,h:40},.5),true);
assert.ok(html.includes('bindCounterPointer(m,{'));
assert.ok(html.includes('freeCounterBox(item.box,p,MAP_W,MAP_H)'));
