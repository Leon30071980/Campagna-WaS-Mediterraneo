import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {freeCounterBox} from '../js/common/strategic-counter-pointer-v314.js';
import {nearestTrackPoint} from '../js/common/strategic-convoy-route-v267.js';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const card={id:'ionio',f:{id:'c1'},sector:{index:0},box:{x:100,y:100,w:80,h:60}},drop=freeCounterBox(card.box,[350,290]),pos=[drop.x+drop.w/2,drop.y+drop.h/2],track=[[140,130],[200,130]];
let saved;const commit=new Function('writeCounterPositions','readCounterPositions','itemCounterKey',html.slice(html.indexOf(' function commitCounter('),html.indexOf(' bindCounterPointer(m,{'))+'\nreturn commitCounter;')(v=>saved=v,()=>({}),()=> 'c1');assert.equal(commit({next:drop,card:{item:card}}),true);assert.deepEqual(saved.c1,pos);
const restore=new Function('freeCounterBox','nearestTrackPoint','counterTrack','readCounterPositions','itemCounterKey','MAP_W','MAP_H',html.slice(html.indexOf('function applyCounterPositions('),html.indexOf('function forceCounterPlans('))+'\nreturn applyCounterPositions;')(freeCounterBox,nearestTrackPoint,()=>track,()=>saved,()=> 'c1',1305,731);restore({cards:[card],air:[]},new Map());assert.deepEqual(card.box,drop);assert.deepEqual(card.routeLink,[200,130]);assert.deepEqual(track,[[140,130],[200,130]]);console.log('Convoy off-track drop, restore and route link verified');
