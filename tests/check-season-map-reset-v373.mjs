import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const src=html.slice(html.indexOf('// v3.73 — projected operational map'),html.indexOf('function mapView(parent)'));
const {seasonOperationsClosed373,seasonMapPlan373}=new Function(src+';return {seasonOperationsClosed373,seasonMapPlan373}')();
const plan={"stations":[{"ship":"CV","portId":"p"}],"forces":[{"id":"A","zoneId":"x"},{"id":"B","zoneId":"y","mission":"convoglio"}],"wings":[{"id":"R","reserve":true},{"id":"S","zoneId":"x"},{"id":"T","forceId":"A"},{"id":"C","carrierShip":"CV"}],"amphibious":{"id":"O"}};
for(const [phase,resolved,closed]of [['planning',false,false],['locked',false,false],['locked',true,true],['results',true,true],['finished',true,true],['planning',true,false]]){const p=seasonMapPlan373(plan,phase,resolved);assert.equal(seasonOperationsClosed373(phase,resolved),closed);if(closed){assert.equal(p.forces.length,0);assert.deepEqual(p.wings,[plan.wings[0]]);assert.equal(p.amphibious,null);assert.equal(p.stations,plan.stations)}else assert.equal(p,plan)}
assert.equal(plan.forces.length,2);assert.equal(plan.wings.length,4);assert.ok(plan.amphibious);assert.ok(html.includes('if(!closed373)counterData=forceCounterPlans'));
console.log('v3.73: season map projection fixtures OK');
