import assert from 'node:assert/strict';
import {showBaseLabel} from '../js/common/strategic-base-label-filter-v269.js';
for(const side of ['axis','allies'])for(const owner of ['axis','allies','neutral'])for(const kind of ['port','airport'])for(const p of [false,true])for(const a of [false,true])assert.equal(showBaseLabel({kind,owner},side,p,a),side===owner||(kind==='port'?p:a));
console.log('48 base label combinations verified');
