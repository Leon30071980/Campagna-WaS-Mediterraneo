import assert from 'node:assert/strict';
import {portAccess} from '../js/common/strategic-port-access-v273.js';
for(const side of ['axis','allies'])for(const owner of ['axis','allies','neutral'])for(const busy of [false,true])for(const locked of [false,true]){const a=portAccess({owner},side,{busy,locked});assert.equal(a.own,owner===side);assert.equal(a.canManage,owner===side&&!busy&&!locked)}
assert.deepEqual(portAccess(null,'axis'),{own:false,canManage:false});
console.log('Port access checks passed');
