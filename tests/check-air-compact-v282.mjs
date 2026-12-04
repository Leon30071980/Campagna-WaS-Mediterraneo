import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
for(const s of ["dialog.classList.toggle('v282-air-mode',current==='air')","if(airOpsActive()&&modelWings.length)",".v226-plane-row>.v243-air-controls{grid-column:4;grid-row:1", "grid-template-columns:38px minmax(0,1fr) 132px 106px", "grid-auto-rows:max-content","grid-column:3;grid-row:1 / span 2","assignZoneWing(z,u.nome,draft.wings,()=>crypto.randomUUID())","v282-air-overview"])assert.ok(html.includes(s),s);
console.log('Air command layout and automatic assignment verified');
