import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {between,evaluate,el,add} from './helpers/command.mjs';
const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=h.indexOf('function mapUnitPoints('),end=h.indexOf('function mapAirSummary(',start);
assert.ok(start>=0&&end>start);
const c=vm.createContext({});vm.runInContext(h.slice(start,end),c);
assert.equal(vm.runInContext("mapUnitPoints([{pt:12},{pt:'3.5'}])",c),15.5);
assert.equal(vm.runInContext("mapUnitPoints([])",c),0);
assert.equal(vm.runInContext("mapUnitPoints([{pt:12},undefined])",c),null);
assert.equal(vm.runInContext("mapWingPoints([{typeId:'A'},{typeId:'A'},{typeId:'B'}],[{nome:'A',pt:8},{nome:'B',pt:12}])",c),28);
assert.equal(vm.runInContext("mapWingPoints([{typeId:'unknown'}],[])",c),null);
// A convoy's total must only include the ships and wings in the displayed passage.
const defs=between('function summarizeWings(','function forceAirSummary(')+
 between('function mapForceComposition(','function layoutMapCounters(')+
 between('function drawCounterPoints(','function counterBody358(');
const ship=id=>({BB:{tipo:'BB',pt:25},DD:{tipo:'DD',pt:5}})[id];
const {mapForceCounter,drawCounterPoints}=evaluate(defs,{
 ship,shipType:u=>u?.tipo,wingForceId:w=>w.forceId,
 model:{own:{catalog_aircraft:[{nome:'A',tipo:'F',pt:8}]}},
 svg:(tag,attrs)=>Object.assign(el(tag),{attrs}),label:(g,x,y,name)=>Object.assign(add(g,'text',name),{x,y})
},'{mapForceCounter,drawCounterPoints}');
const f={id:'c',mission:'convoglio',shipIds:['BB']},wings=[{typeId:'A',forceId:'c'},{typeId:'A',forceId:'e'}];
assert.equal(mapForceCounter(f,wings).totalPoints,33);
const passage=mapForceCounter(f,wings,{shipIds:['BB','DD'],wings});
assert.deepEqual([passage.navalPoints,passage.airPoints,passage.totalPoints],[30,16,46]);
assert.equal(mapForceCounter(f,wings,{shipIds:['?'],wings}).totalPoints,null);
for(const [pt,txt] of [[46,'46 PT'],[null,'— PT'],[0,'0 PT']]){
 const g=el('g'),box={x:22,y:7,w:128,h:56};drawCounterPoints(g,box,pt);
 const [band,label]=g.children;
 assert.equal(label.textContent,txt);assert.equal(label.x,box.x+box.w/2);
 assert.equal(band.attrs.x+band.attrs.width/2,label.x);
 assert.equal(band.attrs.fill,'#e5b940');assert.equal(label.style.fill,'#302710');
 assert(label.y>band.attrs.y&&label.y<band.attrs.y+band.attrs.height);
}
assert.ok(h.includes('drawCounterPoints(g,b,totalPoints)'));
assert.ok(h.includes('drawCounterPoints(g,b,airPoints)'));
console.log('Punti navali e aerei, scorte di tratta, valori ignoti e leggibilità dei totali OK');
