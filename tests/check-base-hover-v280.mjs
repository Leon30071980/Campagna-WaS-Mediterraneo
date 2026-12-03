import assert from 'node:assert/strict';
import {basePopupLines,basePopupBox} from '../js/common/strategic-base-hover-v280.js';
const p={name:'Taranto',owner:'axis',count:0,subtitle:'0 navi'};
assert.deepEqual(basePopupLines(p,'axis'),['Taranto']);
assert.deepEqual(basePopupLines({...p,count:7,subtitleLines:['2 BB - 1 CL','4 DD']},'axis'),['Taranto','2 BB - 1 CL','4 DD']);
assert.deepEqual(basePopupLines({...p,count:7,subtitle:'private'},'allies'),['Taranto']);
assert.deepEqual(basePopupLines({...p,count:null,owner:'neutral'},'axis'),['Taranto']);
assert.deepEqual(basePopupLines(null,'axis'),[]);
for(const x of [0,50,299])for(const y of [0,50,199]){
 const b=basePopupBox(x,y,300,200,125,32);
 assert.ok(b.x>=4&&b.y>=4&&b.x+b.w<=296&&b.y+b.h<=196);
}
assert.equal(basePopupBox(2,2,100,10,50,19),null);
console.log('Styled base hover checks passed');
