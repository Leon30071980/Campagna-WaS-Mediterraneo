import assert from 'node:assert/strict';
import {html,between,evaluate,el,add,button} from './helpers/command.mjs';
const map=html.slice(html.indexOf('function mapView('),html.indexOf('function mapFleetDetails('));
for(const label of ['Comando zona','Ingrandisci zona','Mediterraneo intero'])assert.ok(!map.includes("button(controls,'"+label+"'"));
assert.ok(map.includes("addEventListener('wheel'"));
assert.ok(map.includes('openZonePopup(hit.id'));
assert.ok(html.includes('const SHOW_ZONE_DASHBOARD=false;'));
assert.ok(html.includes('mapView(m);mapPlanningNavigation(m);'));
assert.ok(html.includes('if(SHOW_ZONE_DASHBOARD)zoneDashboard(g);'));
const nav=between('function mapPlanningNavigation(','function openRangePreview(');
for(const seaplanes of [true,false]){
 const model={own:{phase:'planning'}},parent=el('section'),visits=[];
 const draw=evaluate("let portView='naviglio',editingForce='old',forceFormDefaults={};"+nav+
  "function render(){visits.push(portView)}",
  {model,friendly:()=>[{}],seaplaneActive:()=>seaplanes,button,add,visits},'mapPlanningNavigation');
 draw(parent);
 const buttons=parent.children[0].children;
 assert.deepEqual(buttons.map(b=>b.label),['Porti e naviglio',seaplanes?'Aeroporti, idroscali e stormi':'Aeroporti e stormi','Task Force','Riparazioni e cantieri']);
 for(const b of buttons)b.click();
 assert.deepEqual(visits,['naviglio','aerei','taskforce','riparazioni']);
 model.own.phase='locked';const locked=el('section');draw(locked);assert.equal(locked.children.length,0);
}
assert.ok(html.includes("if(portView==='naviglio')navalPlanning(g,local,can)"));
assert.ok(html.includes("else if(portView==='aerei'){airPlanning(g,local,can);}"));
assert.ok(html.includes("if(portView==='taskforce'&&friendly().length)"));
assert.ok(html.includes('else repairPlanning(g)'));
assert.ok(html.includes('function zoneDashboard(g)'));
console.log('Map navigation and planning entry points verified');
