import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf(' if(rangeModels.length){\n const clearAirRange=');
assert.ok(start>=0);
const end=html.indexOf(' const priorReturns=legacyReturns(',start);
assert.ok(end>start);
const code=html.slice(start,end);
for(const label of ['×','Azzera raggio aereo']){
 const controls=[],draft={wings:[{id:'unchanged'}]};
 let renders=0;
 const ctx={rangeModels:[{name:'Gladiator',type:'F',count:1,color:'#b52e35',radius:300}],rangeBase:{name:'Malta – Hal Far'},mapAirportRange:{baseId:'malta-hal-far',typeId:'Gladiator'},draft,parent:{},controls:{},aircraftRadius:()=>300,render:()=>renders++,add:()=>({style:{}}),button:(p,l,fn)=>{const b={l,fn,setAttribute(){}};controls.push(b);return b}};
 const snapshot=structuredClone(draft);
 vm.runInNewContext(code,ctx);
 assert.equal(controls.length,2);
 controls.find(b=>b.l===label).fn();
 assert.equal(ctx.mapAirportRange,null);
 assert.equal(renders,1);
 assert.deepEqual(ctx.draft,snapshot);
}
console.log('Both air-range dismissal controls verified');
