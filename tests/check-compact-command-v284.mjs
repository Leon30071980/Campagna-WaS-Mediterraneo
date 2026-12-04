import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
for(const s of ["v2-ship-picker v226-zone-command v284-compact-command","width:min(780px,calc(100vw - 24px))","v226-message:empty",".v226-editor>.row:empty","v284-tf-heading","add(h,'div',undefined,'row v284-tf-name')","v284-selected-details","selectedDetails.open=rosterOpen","min-height:32px;font-size:13px","await mutate('save_plan',{plan:structuredClone(draft),rev:rev()})"])assert.ok(html.includes(s),s);
console.log('Compact operational command checks passed');
