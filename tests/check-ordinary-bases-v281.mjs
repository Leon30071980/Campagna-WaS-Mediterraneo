import assert from 'node:assert/strict';
import {legacyReturns,clearOrdinaryReturns,referencePort} from '../js/common/strategic-ordinary-bases-v281.js';
const p={forces:[{id:'p',mission:'pattugliamento',returnBaseId:'b',shipIds:['s']},{id:'i',mission:'intercettazione',returnBaseId:'c'},{id:'c',mission:'convoglio',portId:'a',destinationId:'b',refuelAtDestination:true},{id:'e',mission:'scorta',escortFor:'c',escortStart:0,escortEnd:1}],wings:[{id:'a',typeId:'F',baseId:'a',returnBaseId:'b',zoneId:'z'},{id:'b',carrierShip:'cv',baseId:'a'}]};
assert.equal(legacyReturns(p).length,3);assert.equal(clearOrdinaryReturns(p),3);assert.equal(legacyReturns(p).length,0);
assert.deepEqual(p.forces[0].shipIds,['s']);assert.equal(p.wings[0].baseId,'a');assert.equal(p.wings[0].zoneId,'z');assert.equal(p.forces[2].destinationId,'b');assert.equal(p.forces[2].refuelAtDestination,true);assert.equal(p.forces[3].escortEnd,1);
assert.equal(referencePort('pattugliamento','b',['a','b']),'b');assert.equal(referencePort('intercettazione','c',['a','b']),'a');assert.equal(referencePort('convoglio','c',['a','b']),'c');assert.equal(referencePort('scorta','',[]),'');
console.log('Ordinary mission base policy verified');
