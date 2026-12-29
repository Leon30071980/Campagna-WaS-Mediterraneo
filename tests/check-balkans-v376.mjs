import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {balkans1940} from '../js/common/balkans.js';
const w=1305,n=w*731,sea=new Uint8Array(n),data=new Uint8Array(n*4);
sea[250*w+840]=1;
const patch=balkans1940(data,sea);
assert(!patch.has(250*w+840));
const at=(x,y)=>patch.get(y*w+x);
assert.equal(at(780,192),16);
assert.equal(at(805,222),16);
assert.equal(at(810,238),16);
assert.equal(at(810,240),255);
assert.equal(at(810,242),13);
assert.equal(at(889,232),13);
assert.equal(at(761,230),2);
const html=readFileSync('index.html','utf8');
const owners=Function('return '+html.match(/function territoryOwners[^]*?\n}/)[0])();
for(const t of [0,1,2,3]){
 const o=owners(t,[]);
 assert.equal(o[16],t<2?'neutral':'axis');
 assert.equal(o[22],t<2?'neutral':'axis');
 assert.equal(o[13],['neutral','allies','axis','axis'][t]);
 assert.equal(o[14],o[13]);
}
assert.equal(owners(2,[{id:'suda',owner:'allies'}])[14],'allies');
