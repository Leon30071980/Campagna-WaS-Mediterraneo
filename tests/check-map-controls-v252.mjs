import assert from 'node:assert/strict';
import {AIRPORT_MAP,zoomViewport,panViewport,airportPublicSummary} from '../js/common/strategic-map-controls-v252.js';
assert.equal(Object.keys(AIRPORT_MAP).length,29);
assert.deepEqual(zoomViewport([0,0,1305,731],650,365,.5),[325,182.5,652.5,365.5]);
for(const x of [0,100,650,1305])for(const y of [0,200,731])for(const f of [.1,.5,.9,1,1.1,2,10]){const v=zoomViewport([0,0,1305,731],x,y,f);assert.ok(v[0]>=0&&v[1]>=0&&v[0]+v[2]<=1305+1e-8&&v[1]+v[3]<=731+1e-8&&v[2]>=261);const p=panViewport(v,2000,-2000);assert.equal(p[0],0);assert.ok(Math.abs(p[1]+p[3]-731)<1e-8)}
for(const owner of ['axis','allies','neutral',null])assert.equal(airportPublicSummary({id:'a',owner,slots:4},'axis',[{baseId:'a'},{baseId:'a',carrierShip:'cv'}]).used,owner==='axis'?1:null);
console.log('v2.52: viewport, 29 airports, privacy tests passed');
