import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const select=html.slice(html.indexOf('function selectZone('),html.indexOf('// v2.40 — shared zone planning'));
const ports=html.slice(html.indexOf('function localPorts('),html.indexOf('function chooseBase('));
const popup=html.slice(html.indexOf('function openZonePopup('),html.indexOf('// v3.27: direct, progressive mission selection'));
const names=['occidente','tirreno','ionio','adriatico','egeo','levante'];
const friendlyPorts=[{id:'a',zoneId:'ionio'},{id:'b',zoneId:'tirreno'},{id:'c',zoneId:'tirreno'},{id:'d',zoneId:'levante'}];
const marker=id=>({getAttribute:()=>id});
const map={querySelectorAll:()=>names.map(marker),querySelector:()=>({})};
const c={model:{boot:{zones:names.map(id=>({id}))},own:{phase:'planning'}},zone:'ionio',selectedPort:'a',base:'a',editingForce:'',mapFleetDetail:null,portView:'naviglio',friendly:()=>friendlyPorts,render:()=>{},busy:false,locked:()=>false,openMissionWizard327:z=>vm.runInContext('selectZone('+JSON.stringify(z)+')',c),closeZonePopup:()=>{},document:{querySelector:()=>map,querySelectorAll:()=>[]}};
vm.createContext(c);
vm.runInContext(select+ports+popup,c);
for(const id of names){
 c.selectedPort='a';c.base='a';c.editingForce='old';c.mapFleetDetail='old';
 vm.runInContext("openZonePopup("+JSON.stringify(id)+",null,null)",c);
 assert.equal(c.zone,id);assert.equal(c.selectedPort,'');assert.equal(c.editingForce,'');assert.equal(c.mapFleetDetail,null);
 assert.equal(c.base,friendlyPorts.find(p=>p.zoneId===id)?.id||'');
 assert.equal(JSON.stringify(vm.runInContext('contextPorts().map(p=>p.id)',c)),JSON.stringify(friendlyPorts.filter(p=>p.zoneId===id).map(p=>p.id)));
 assert.equal(c.portView,'naviglio');
}
c.portView='aerei';vm.runInContext("openZonePopup('tirreno',null,null)",c);assert.equal(c.portView,'aerei');
assert.ok(html.includes("if(hit.id)openZonePopup(hit.id,e,hitSurface)"));
assert.ok(html.includes("accessible(g,e=>openZonePopup(z.id,e,g))"));
assert.ok(html.includes("else if(portView==='naviglio')add(section(g,'Naviglio — '+zoneName(zone),true)"));
console.log('All six zone selections, local port filter and current tab verified');
