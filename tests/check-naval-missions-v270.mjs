import assert from 'node:assert/strict';
import {NAVAL_MISSIONS,CONVOY_ROLES,missionCategory,missionLabel,missionRole} from '../js/common/strategic-missions-v270.js';
assert.equal(NAVAL_MISSIONS.length,3);assert.equal(CONVOY_ROLES.length,2);
for(const [role,category,label] of [['pattugliamento','pattugliamento','Pattugliamento'],['intercettazione','intercettazione','Intercettazione'],['convoglio','scorta-convoglio','Scorta Convoglio'],['scorta','scorta-convoglio','Scorta Convoglio']]){assert.equal(missionCategory(role),category);assert.equal(missionLabel(role),label);assert.equal(missionRole(category,role),role)}
assert.equal(missionRole('scorta-convoglio'),'convoglio');assert.equal(missionRole('intercettazione','scorta'),'intercettazione');assert.throws(()=>missionRole('unknown'));assert.throws(()=>missionRole('scorta-convoglio','unknown'));
console.log('Naval mission categories verified');
