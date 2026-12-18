import assert from 'node:assert/strict';
import {html,between,evaluate,el,add} from './helpers/command.mjs';
import {AIR_SECTION_COLOR} from '../js/common/strategic-map-presentation-v265.js';
import {counterKey} from '../js/common/strategic-counter-drag-v295.js';

const source=between('function summarizeWings(','function forceAirSummary(')+
 between('function mapUnitPoints(','function layoutMapCounters(')+
 between('function counterIcon358(','const visibleForces=mapPlan.forces')+
 between('function drawAirCounter(','for(const item of counterData?.air');
const wings=[
 {typeId:'F1',zoneId:'ionio',airMission:'support'},
 {typeId:'B1',zoneId:'ionio',airMission:'recon'},
 {typeId:'F1',zoneId:'ionio',forceId:'TF'},
 {typeId:'F1',zoneId:'ionio',carrierShip:'CV'},
 {typeId:'F1',zoneId:'ionio',reserve:true},
 {typeId:'F1',zoneId:'tirreno'}
];
const catalog_aircraft=[{nome:'F1',tipo:'F',pt:8},{nome:'B1',tipo:'B',pt:12}];
const opened=[],layer=el('g'),draggableCards=new Map(),airCounterBoxes=new Map();
const {mapAirSummary,mapAirCounterDimensions,drawAirCounter}=evaluate(source,{
 model:{own:{catalog_aircraft}},airMissions109:()=>true,wingInReserve:w=>w.reserve===true,
 isRecon109:w=>w.airMission==='recon',mapPlan:{wings},zoneName:z=>z,
 AIR_SECTION_COLOR,counterKey,draggableCards,airCounterBoxes,displayedAir:new Set(),tacticalCards:[],centers:[],
 svg:(tag,attrs)=>Object.assign(el(tag),{attrs}),title:(g,text)=>add(g,'title',text),
 label:(g,x,y,v)=>Object.assign(add(g,'text',v),{x,y}),accessible:(g,fn)=>{g.onclick=fn},
 openAirCounterDetails331:(...args)=>opened.push(args)
},'{mapAirSummary,mapAirCounterDimensions,drawAirCounter}');
const single=mapAirCounterDimensions(['4 F']),multi=mapAirCounterDimensions(['4 F','2 TB']);
assert.deepEqual(single,{w:128,h:56});assert.deepEqual(multi,{w:128,h:68});
for(const [role,title,pt] of [['support','SUPPORTO DA COLLEGARE',8],['recon','RICOGNIZIONE',12]]){
 const summary=mapAirSummary('ionio',wings,role);
 assert.equal(summary.count,1);assert.equal(summary.points,pt);
 const b={x:10,y:15,...single},item={role,box:b,id:'ionio'};
 for(let i=0;i<2;i++)drawAirCounter('ionio',b,summary.types,summary.count,summary.parts,layer,item);
 const card=layer.children.at(-1),rows=card.children;
 assert.equal(card.attrs['data-air-role'],role);
 assert(rows.some(r=>r.attrs?.href?.includes('menu/aerei.png')));
 assert(rows.some(r=>r.attrs?.class==='v223-tf-border'&&r.attrs.stroke===AIR_SECTION_COLOR));
 assert(rows.some(r=>r.textContent===title));assert(rows.some(r=>r.textContent===pt+' PT'));
 const label=rows.find(r=>r.textContent===summary.types[0]);assert(label.y<b.y+b.h);
 assert.equal(draggableCards.get(card).item,item);card.click();
}
assert.equal(layer.children.length,2);assert.equal(airCounterBoxes.size,2);
assert.deepEqual(opened,[['ionio','support'],['ionio','recon']]);
assert(html.includes('Math.max(0,(b?.h||0)-TACTICAL_BODY_TOP358)'));
console.log('Contatori aerei separati per ruolo, selezione, composizione, punti e azioni OK');
