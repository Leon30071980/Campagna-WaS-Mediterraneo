import assert from 'node:assert/strict';
import {merchantUsage,logisticsPlan} from '../js/common/strategic-merchant-v312.js';
const routes=[{"origin":"napoli","destination":"tripoli","pool":"libya","limit":6},{"origin":"taranto","destination":"tobruk","pool":"libya","limit":6},{"origin":"napoli","destination":"palermo","pool":"sicily","limit":2}];
const f=(i,a='napoli',b='tripoli')=>({id:'c'+i,name:'C'+i,mission:'convoglio',portId:a,destinationId:b,shipIds:[]});const six=Array.from({length:6},(_,i)=>f(i));
assert.equal(merchantUsage(six,routes).issues.length,0);assert.equal(merchantUsage(six,routes).available.some(r=>r.pool==='libya'),false);assert.equal(merchantUsage([...six,f(7,'taranto','tobruk')],routes).issues.length,1);assert.equal(merchantUsage([f(1,'napoli','x')],routes).issues.length,1);assert.equal(logisticsPlan([f(1),f(2)],[{id:'tripoli',owner:'axis',ports:['tripoli']}],['napoli'],'axis').counts.tripoli,2);console.log('Merchant quotas passed');
