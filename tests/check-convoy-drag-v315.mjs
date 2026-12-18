import assert from 'node:assert/strict';
import {between,evaluate} from './helpers/command.mjs';
import {freeCounterBox} from '../js/common/strategic-counter-pointer-v314.js';
import {nearestTrackPoint} from '../js/common/strategic-convoy-route-v267.js';
import {counterKey} from '../js/common/strategic-counter-drag-v295.js';

const card={id:'ionio',f:{id:'c1',mission:'convoglio'},sector:{index:0},box:{x:100,y:100,w:80,h:60}};
const drop=freeCounterBox(card.box,[350,290]),track=[[140,130],[200,130]];
const key=counterKey('ionio','c1',0);
const helpers=between('function itemCounterKey(','function counterSeaZone(')+
 between('function operationalCounter359(','function dragPartition359(');
let saved={other:[11,25]};
const commit=evaluate(helpers+between('async function commitCounter(','bindCounterPointer(m,{'),{
 counterKey,writeCounterPositions:v=>{saved=v},readCounterPositions:()=>saved,
 dropZone359:()=> 'tirreno'
},'commitCounter');
assert.equal(await commit({next:null,card:{item:card}},{}),false);
assert.equal(await commit({next:drop,card:{item:card}},{}),true);
assert.deepEqual(saved,{other:[11,25],[key]:[350,290]});
assert.equal(card.id,'ionio');assert.equal(card.sector.index,0);

const restore=evaluate(helpers+between('function applyCounterPositions(','function escortRendezvous333('),{
 freeCounterBox,nearestTrackPoint,counterTrack:()=>track,readCounterPositions:()=>saved,counterKey,MAP_W:1305,MAP_H:731
},'applyCounterPositions');
restore({cards:[card],air:[]},new Map());
assert.deepEqual(card.box,drop);
assert.deepEqual(card.routeLink,[200,130]);
assert.deepEqual(track,[[140,130],[200,130]]);
console.log('Posizione indipendente del convoglio, ripristino e aggancio alla tratta OK');
