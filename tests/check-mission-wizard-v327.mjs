import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const extract=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i,a);return html.slice(i,j)};
const wizard=extract("function openZonePopup(","// v2.42 — minimum number");
const selectZoneFn=extract("function selectZone(","// v2.40 — shared zone planning");
const portFns=extract("function localPorts(","function chooseBase(");
const harness=new Function('lockedFlag','airEnabled',`
const ports=[{id:'a',name:'A',owner:'axis',zoneId:'ionio'},{id:'b',name:'B',owner:'axis',zoneId:'tirreno'},{id:'c',name:'C',owner:'axis',zoneId:'egeo'}];
const friendly=()=>ports,port=id=>ports.find(p=>p.id===id);
const model={boot:{zones:[{id:'ionio'},{id:'tirreno'},{id:'egeo'}]},own:{phase:'planning'}},draft={forces:[{id:'existing',name:'Convoglio 1',mission:'convoglio',portId:'a',destinationId:'b'}]};
let zone='ionio',selectedPort='a',base='a',editingForce='old',mapFleetDetail='old',portView='naviglio',busy=false,entered=null,modal=null;
const render=()=>{},locked=()=>lockedFlag,airMissions109=()=>airEnabled,zoneName=x=>x;
const availableConvoyRoutes326=()=>[{origin:'a',destination:'b'},{origin:'b',destination:'c'}],portRoute=(a,b)=>({zones:a==='a'?['ionio','tirreno']:['tirreno','egeo'],nm:100});
const el=(tag,label='',cls='')=>({tag,label,cls,children:[],value:'',disabled:false,append(n){this.children.push(n)},replaceChildren(){this.children=[];this.value=''},setAttribute(){},addEventListener(){},showModal(){modal=this},close(){modal=null},remove(){}});
const add=(p,tag,label,cls)=>{const n=el(tag,label,cls);p.append(n);return n};
const button=(p,label,fn,cls='',disabled=false)=>{const n=add(p,'button',label,cls);n.disabled=disabled;n.click=fn;return n};
const select=(p,label,choices,value)=>{const n=add(p,'select',label);n.value=value;for(const [v,t] of choices){const o=add(n,'option',t);o.value=v}return n};
const document={querySelector:()=>null,body:{append(){}}};
const openZoneCommand=(...args)=>{entered=args};
${selectZoneFn}
${portFns}
${wizard}
function find(n,label){if(n.label===label)return n;for(const ch of n.children){const found=find(ch,label);if(found)return found}}
function click(label){const n=find(modal,label);if(!n||n.disabled)throw Error('Disabled or missing: '+label);n.click()}
function change(label,value){const n=find(modal,label);if(!n||n.disabled)throw Error('Disabled or missing: '+label);n.value=value;n.onchange?.()}
function state(){return {zone,base,selectedPort,editingForce,mapFleetDetail,portView,modal:!!modal,entered,ports:contextPorts().map(p=>p.id)}}
return {open:z=>openZonePopup(z,null,null),click,change,disabled:label=>find(modal,label)?.disabled,state,routes:convoyWizardRoutes327};
`);
let h=harness(false,false);
h.open('ionio');assert.deepEqual(h.state(),{zone:'ionio',base:'a',selectedPort:'',editingForce:'',mapFleetDetail:null,portView:'naviglio',modal:true,entered:null,ports:['a']});
h.click('Crea task force');h.click('Pattugliamento');assert.deepEqual(h.state().entered,['ionio','naval','',false,{mission:'pattugliamento'}]);
h=harness(false,false);h.open('tirreno');h.click('Crea task force');h.click('Intercettazione');assert.equal(h.state().entered[4].mission,'intercettazione');
h=harness(false,false);h.open('ionio');assert.deepEqual(h.routes('ionio').map(r=>[r.origin,r.destination,r.mission]),[['a','b','convoglio'],['b','c','convoglio'],['a','b','scorta']]);h.click('Crea task force');h.click('Scorta convoglio');assert.equal(h.disabled('Seleziona unità'),true);h.change('Porto di partenza','a');h.change('Porto di arrivo','b');assert.equal(h.disabled('Seleziona unità'),true);h.change('Tipo di scorta','1');h.click('Seleziona unità');assert.deepEqual(h.state().entered[4],{mission:'scorta',portId:'a',destinationId:'b',escortFor:'existing'});
// v3.38: a newly planned convoy need not traverse the sector originally clicked.
h=harness(false,false);h.open('ionio');h.click('Crea task force');h.click('Scorta convoglio');h.change('Porto di partenza','b');h.change('Porto di arrivo','c');assert.equal(h.disabled('Seleziona unità'),false);h.click('Seleziona unità');assert.deepEqual(h.state().entered,['egeo','naval','',false,{mission:'convoglio',portId:'b',destinationId:'c',escortFor:''}]);
h=harness(false,false);assert.deepEqual(h.routes('egeo').map(r=>[r.origin,r.destination,r.mission]),[['a','b','convoglio'],['b','c','convoglio']]);
h=harness(false,false);h.open('ionio');h.click('Crea supporto aereo');assert.equal(h.disabled('Ricognizione'),true);h.click('Supporto navale');assert.equal(h.state().entered[4].airMission,'support');
h=harness(false,true);h.open('ionio');h.click('Crea supporto aereo');assert.equal(h.disabled('Ricognizione'),false);h.click('Ricognizione');assert.equal(h.state().entered[4].airMission,'recon');
h=harness(true,false);h.open('egeo');assert.equal(h.state().modal,false);assert.equal(h.state().zone,'egeo');assert.deepEqual(h.state().ports,['c']);
assert(html.includes("if(initial&&!existing){missionField.hidden=true;"));
assert(html.includes("if(!editing&&initialForm){Object.assign(form,initialForm);"));
assert(html.includes("if(airMissions109())w.airMission=recon?'recon':'support'"));
assert(html.includes("!isRecon109(w)&&!wingInReserve(w)"));
console.log('Wizard: accesso zona, 3 missioni, rotta prima delle unità, scorta esistente, gating aereo, fase bloccata OK');
