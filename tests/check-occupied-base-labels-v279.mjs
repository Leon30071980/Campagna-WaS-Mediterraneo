import assert from 'node:assert/strict';
import {showBaseLabel,baseHoverText} from '../js/common/strategic-base-label-filter-v279.js';
for(const side of ['axis','allies'])for(const owner of ['axis','allies','neutral'])for(const kind of ['port','airport'])for(const count of [0,1,null])for(const p of [false,true])for(const a of [false,true]){
 const b={owner,kind,count,name:'Base',description:'Dettagli'};
 assert.equal(showBaseLabel(b,side,p,a),(kind==='port'?p:a)||(owner===side&&count===1));
 assert.equal(baseHoverText(b,side),owner!==side||count===0?'Base':'Dettagli');
}
assert.equal(showBaseLabel({kind:'unknown',owner:'axis',count:1},'axis',true,true),false);
console.log('Occupied-base labels and hover privacy verified');
