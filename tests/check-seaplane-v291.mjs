import assert from 'node:assert/strict';
import {SEAPLANE_FIELDS,SEAPLANE_MAP,compatibleAirfield,expectedAirfields} from '../js/common/strategic-seaplane-v291.js';
import {AIRFIELDS} from '../js/common/strategic-geography-v268.js';
assert.equal(SEAPLANE_FIELDS.length,21);
assert.equal(SEAPLANE_FIELDS.reduce((n,f)=>n+f.slots,0),62);
assert.equal(new Set(SEAPLANE_FIELDS.map(f=>f.id)).size,21);
assert.equal(Object.keys(SEAPLANE_MAP).length,21);
assert.equal(expectedAirfields(AIRFIELDS,false).length,29);
assert.equal(expectedAirfields(AIRFIELDS,true).length,50);
assert.equal(expectedAirfields(AIRFIELDS,true).reduce((n,f)=>n+f.slots,0),172);
for(const field of SEAPLANE_FIELDS){assert.ok(compatibleAirfield({base:'IDRO'},field));assert.ok(!compatibleAirfield({base:'LAND BASED'},field));assert.ok(!compatibleAirfield({base:'IMBARCABILE'},field));}
assert.ok(!compatibleAirfield({base:'IDRO'},AIRFIELDS[0]));
assert.ok(compatibleAirfield({base:'IDRO'},AIRFIELDS[0],false));
assert.ok(compatibleAirfield({base:'LAND BASED'},AIRFIELDS[0]));
console.log('Seaplane inventory and backward compatibility verified');
