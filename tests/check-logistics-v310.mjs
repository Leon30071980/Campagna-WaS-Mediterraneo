import assert from 'node:assert/strict';
import {logisticsPlan,islandTerritoryMask,LOGISTICS_PROTOCOL} from '../js/common/strategic-logistics-v310.js';
const regions=[{id:'tripoli',owner:'axis',ports:['tripoli']},{id:'malta',owner:'allies',ports:['malta']}];
const f=(id,portId,destinationId,mission='convoglio')=>({id,portId,destinationId,mission});
const p=logisticsPlan([f('a','genova','tripoli'),f('b','genova','tripoli'),f('c','napoli','tripoli'),f('d','genova','malta'),f('e','tripoli','tripoli'),f('f','genova','tripoli','scorta')],regions,['genova','napoli'],'axis');assert.equal(p.counts.tripoli,2);assert.equal(p.items.length,5);assert.equal(p.items.filter(x=>x.credit).length,2);assert.equal(LOGISTICS_PROTOCOL,'supply-103-v1');
const w=1305,h=731,r=new Uint8Array(w*h*4);for(const [x,y] of [[610,358],[480,275]])for(let a=x-8;a<=x+8;a++)for(let b=y-8;b<=y+8;b++)r[(b*w+a)*4]=2;const mask=islandTerritoryMask(r,w,h);assert.equal(mask[358*w+610],1);assert.equal(mask[275*w+480],2);assert.equal(mask[170*w+570],0);console.log('103: client logistics tests passed');
