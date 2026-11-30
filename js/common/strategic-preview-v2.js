import {STRATEGIC_PORTS,hullId,logisticsFor,portCapacity} from './strategic-logistics-v2.js';
import {STRATEGIC_SEASONS,ZONES,PORTS,PORT_BY_ID,ZONE_BY_ID,accessiblePorts,defaultPortStatus,inRange} from './strategic-geography-v2.js';
import {createStrategicState,stationShip,putForce,removeForce,putWing,removeWing,setRepairs,applyBattleDamage,advanceSide,resolveMissions} from './strategic-campaign-v2.js';

const $=id=>document.getElementById(id);
const app=$('app'),top=$('top'),notice=$('status');
const h=(tag,cls='',str)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(str!==undefined)n.textContent=str;return n;};
const add=(parent,tag,cls,str)=>{const n=h(tag,cls,str);parent.append(n);return n;};
const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
const notify=(s,bad=false)=>{notice.textContent=s;notice.style.color=bad?'#ff9b8e':'#e5c688';};
function action(parent,label,fn,cls='',disabled=false){
 const b=add(parent,'button',cls,label);b.type='button';b.disabled=disabled;
 b.addEventListener('click',()=>{try{fn();}catch(e){notify(e.message,true);}});return b;
}
function selectField(parent,label,options,selected,onchange){
 const f=add(parent,'div','field');const lab=add(f,'label','',label),s=add(f,'select');
 lab.append(s);for(const [value,title] of options){const o=add(s,'option','',title);o.value=value;}
 if(options.some(([v])=>v===selected))s.value=selected;
 if(onchange)s.addEventListener('change',()=>onchange(s.value));
 return s;
}
function inputField(parent,label,type,value,min,max){
 const f=add(parent,'div','field'),lab=add(f,'label','',label),n=add(lab,'input');n.type=type;n.value=value;
 if(min!==undefined)n.min=min;if(max!==undefined)n.max=max;return n;
}
function panel(grid,title,wide=false){const p=add(grid,'section','panel'+(wide?' span2':''));add(p,'h2','',title);return p;}
function table(parent,cols,rows){
 const wrap=add(parent,'div','scroll'),t=add(wrap,'table'),head=add(t,'thead'),hr=add(head,'tr');
 for(const col of cols)add(hr,'th','',col);const b=add(t,'tbody');
 for(const row of rows){const tr=add(b,'tr');for(const cell of row){const td=add(tr,'td');if(cell instanceof Node)td.append(cell);else td.textContent=String(cell??'—');}}
 return t;
}
const sampleShip=(nome,tipo,portId,maxHull,damage=0,refitted=false)=>({nome,tipo,portId,maxHull,damage,refitted});
function newDemo(){
 return {
 axis:createStrategicState('axis',0,[
 sampleShip('Vittorio Veneto','BB','taranto',5,2),sampleShip('Giulio Cesare','BB','taranto',4,1,true),
 sampleShip('Zara','CA','taranto',3),sampleShip('Garibaldi','CL','taranto',3),
 sampleShip('Granatiere','DD','taranto',2),sampleShip('Grecale','DD','tripoli',2),
 sampleShip('Nicoloso da Recco','DD','tripoli',2),sampleShip('Alpino','DD','tripoli',2),
 sampleShip('Turbine','DD','trapani',2),sampleShip('Squalo','SUB','augusta',2)]),
 allies:createStrategicState('allies',0,[
 sampleShip('Warspite','BB','alessandria',4,1,true),sampleShip('Eagle','CV','gibilterra',3),
 sampleShip('Orion','CL','malta',3),sampleShip('Ajax','CL','malta',3),sampleShip('Jervis','DD','malta',2),
 sampleShip('Janus','DD','malta',2),sampleShip('Dainty','DD','alessandria',2),sampleShip('Defender','DD','alessandria',2),
 sampleShip('Gloucester','CL','alessandria',3),sampleShip('Upholder','SUB','malta',2)])
 };
}
let states=newDemo(),side='axis',zone='sicilia',selectedPort='taranto',result=null,nextId=1,mission='pattugliamento',finished=false;
const own=()=>states[side],turn=()=>own().turn;
const sides={axis:'Asse',allies:'Alleati',neutral:'Neutrale'};
const key=prefix=>prefix+'-'+(nextId++);
function update(next,message){states={...states,[side]:next};notify(message);render();}
function portChoices(){return accessiblePorts(side,turn()).map(p=>[p.id,p.name]);}
function portName(id){return PORT_BY_ID[id]?.name||'Non assegnata';}
function zoneName(id){return ZONE_BY_ID[id]?.name||id;}
function drawMap(parent){
 const m=svg('svg',{viewBox:'0 0 960 410',class:'map',role:'img','aria-label':'Mappa schematica interattiva del Mediterraneo'});
 parent.append(m);const pos=(lon,lat)=>[(lon+6)*22+12,(46-lat)*23+16];
 const coast=(points)=>{const n=svg('polygon',{points:points.map(p=>pos(...p).join(',')).join(' '),fill:'#64746a',stroke:'#9ba79a','stroke-width':1});m.append(n);};
 // Coste volutamente schematiche, non utilizzate per calcoli di navigazione.
 coast([[-6,46],[36,46],[36,41],[32,41],[29,40],[27,41],[25,41],[23,40],[23,38],[21,37],[20,39],[18,41],[16,44],[14,45],[12,45],[12,43],[10,44],[8,43],[6,43],[4,43],[3,42],[1,40],[-1,39],[-5,36],[-6,37]]);
 coast([[8,44],[12,44],[13,42],[15,41],[16,40],[18,40],[18,39],[16,39],[16,38],[15,38],[15,40],[13,41],[11,42]]);
 coast([[-6,35],[-2,35.6],[2,36.8],[5,36.7],[10,37],[11,35],[11,34],[13,33],[16,31.8],[20,32.2],[23,32],[26,31.5],[30,31.1],[33,31.3],[35,31],[36,31],[36,29],[-6,29]]);
 coast([[8.1,41.3],[9.4,41.3],[9.6,39],[8.3,39]]);coast([[8.6,43],[9.5,43],[9.7,41.5],[8.7,41.5]]);
 coast([[12.4,38.2],[15.4,38.2],[15.1,37.1],[13.2,37.2]]);coast([[23.4,35.6],[26.5,35.5],[26,34.9],[23.6,35.1]]);
 coast([[32.3,35.3],[34.6,35.6],[34.2,34.6],[32.6,34.7]]);
 const zseen=new Set();
 for(const z of ZONES)for(const neighbor of z.neighbors){
  const pair=[z.id,neighbor].sort().join('|');if(zseen.has(pair))continue;zseen.add(pair);
  const a=pos(z.lon,z.lat),b=pos(ZONE_BY_ID[neighbor].lon,ZONE_BY_ID[neighbor].lat);
  m.append(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#b6c8d3','stroke-opacity':0.35,'stroke-dasharray':'4 5'}));
 }
 for(const z of ZONES){
  const [x,y]=pos(z.lon,z.lat),g=svg('g',{class:'zone',role:'button',tabindex:'0','aria-label':z.name});
  g.append(svg('circle',{cx:x,cy:y,r:12,fill:zone===z.id?'#d8b776':'#284e67',stroke:'#deebf0','stroke-width':1.5}));
  const label=svg('text',{x,y:y+4,'text-anchor':'middle',fill:zone===z.id?'#172b3a':'white','font-size':9});label.textContent=String(ZONES.indexOf(z)+1);g.append(label);
  const title=svg('title');title.textContent=z.name;g.append(title);
  const choose=()=>{zone=z.id;render();};g.addEventListener('click',choose);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});m.append(g);
 }
 for(const p of PORTS){
  const [x,y]=pos(p.lon,p.lat),status=defaultPortStatus(p,turn()),c=svg('circle',{cx:x,cy:y,r:selectedPort===p.id?5.8:3.7,fill:({axis:'#f38c76',allies:'#8cbbff',neutral:'#b5b5b5'})[status.side],stroke:selectedPort===p.id?'#fff':'#111','stroke-width':selectedPort===p.id?2:1,class:'port'});
  const title=svg('title');title.textContent=p.name+' · '+sides[status.side];c.append(title);
  c.addEventListener('click',()=>{selectedPort=p.id;zone=p.zoneId;render();});m.append(c);
 }
 const legend=add(parent,'div','toolbar');
 for(const z of ZONES){action(legend,(ZONES.indexOf(z)+1)+'. '+z.name,()=>{zone=z.id;render();},zone===z.id?'active':'');}
 const info=add(parent,'p','sub');info.textContent='Zona: '+zoneName(zone)+' · '+PORTS.filter(p=>p.zoneId===zone).map(p=>p.name).join(', ');
}
function renderPorts(p){
 const z=PORTS.filter(b=>b.zoneId===zone);
 table(p,['Porto','Fazione','PCP liberi / max','PR max'],z.map(b=>{
 const st=defaultPortStatus(b,turn()),cap=portCapacity(b,st);
 const used=st.side===side?own().ships.filter(u=>u.portId===b.id&&!u.sunk).reduce((n,u)=>n+logisticsFor(u).pcp,0):null;
 const btn=h('button',b.id===selectedPort?'active':'',b.name);btn.addEventListener('click',()=>{selectedPort=b.id;render();});
 const owner=h('span',st.side,sides[st.side]);
 return [btn,owner,(used===null?'—':cap.pcp-used)+' / '+cap.pcp,cap.pr];
 }));
 const b=PORT_BY_ID[selectedPort];if(!b)return;
 const st=defaultPortStatus(b,turn()),cap=portCapacity(b,st);
 add(p,'h3','',b.name);
 add(p,'p','sub','Ancoraggio: '+st.anchorEfficiency+'% · Riparazione: '+st.repairEfficiency+'% · Grado ancoraggio '+b.anchorMax+' / riparazione '+b.repairMax+' · '+cap.pcp+' PCP e '+cap.pr+' PR');
}
function renderFleet(p,locked){
 const state=own();
 table(p,['Unità','Tipo','Base','Hull','Stato'],state.ships.map(u=>[u.nome,u.tipo,portName(u.portId),u.sunk?'0 / '+u.maxHull:(u.maxHull-u.damage)+' / '+u.maxHull,u.sunk?'Affondata':u.transferringThisTurn?'Trasferimento':u.damage?'Danneggiata':state.forces.some(f=>f.shipIds.includes(hullId(u)))?'In missione':'Operativa']));
 const line=add(p,'div','formline');
 const ships=state.ships.filter(u=>!u.sunk);
 const s=selectField(line,'Scafo',ships.map(u=>[hullId(u),u.nome]),'');
 const b=selectField(line,'Destinazione',portChoices(),selectedPort);
 action(line,'Assegna / trasferisci',()=>update(stationShip(state,s.value,b.value),'Assegnazione aggiornata.'),'primary',locked||!ships.length);
}
function renderRepairs(p,locked){
 const state=own(),ports=portChoices(),row=add(p,'div','toolbar');
 const current=ports.some(([id])=>id===selectedPort)?selectedPort:ports[0]?.[0];
 const sel=selectField(row,'Arsenale',ports,current,id=>{selectedPort=id;zone=PORT_BY_ID[id].zoneId;render();});
 if(!sel.value)return;
 const id=sel.value,b=PORT_BY_ID[id],cap=portCapacity(b,defaultPortStatus(b,turn())),old=state.repairPlans[id]||[];
 const residents=state.ships.filter(u=>u.portId===id&&!u.sunk&&u.damage>0);
 const controls=[];
 for(const u of residents){const r=logisticsFor(u),line=add(p,'div','formline');add(line,'span','',u.nome+' · '+u.damage+' Hull mancanti · '+r.pr+' PR/Hull');
 const n=selectField(line,'Hull da riparare',Array.from({length:Math.min(2,u.damage)+1},(_,i)=>[String(i),String(i)]),String(old.find(a=>a.id===hullId(u))?.hull||0));
 n.disabled=locked||r.grade>b.repairMax;controls.push([u,n,r]);}
 if(!residents.length)add(p,'p','sub','Nessuna nave danneggiata in questa base.');
 const budget=add(p,'p','kpi');const calc=()=>{budget.textContent=controls.reduce((s,[u,n,r])=>s+Number(n.value)*r.pr,0)+' / '+cap.pr+' PR';};
 for(const [,n] of controls)n.addEventListener('change',calc);calc();
 action(p,'Salva piano riparazioni',()=>update(setRepairs(state,id,controls.map(([u,n])=>({id:hullId(u),hull:Number(n.value)})).filter(a=>a.hull>0)),'Piano riparazioni salvato.'),'primary',locked);
}
function renderForces(p,locked){
 const state=own(),list=add(p,'div','list');
 for(const f of state.forces){const row=add(list,'div');add(row,'strong','',f.name+' — '+f.mission);
 add(row,'div','sub',portName(f.portId)+' → '+zoneName(f.zoneId)+' · '+f.shipIds.join(', ')+(f.destinationId?' · '+portName(f.destinationId):''));
 action(row,'Elimina',()=>update(removeForce(state,f.id),'Task force rimossa.'),'danger',locked);}
 const row=add(p,'div','formline'),name=inputField(row,'Nome task force','text','TF '+(state.forces.length+1));
 const bases=portChoices(),base=selectField(row,'Base di partenza',bases,selectedPort,id=>{selectedPort=id;zone=PORT_BY_ID[id].zoneId;render();});
 const missions=['convoglio','pattugliamento','intercettazione','scorta'];
 const m=selectField(row,'Missione',missions.map(x=>[x,x]),mission,v=>{mission=v;render();});
 const home=PORT_BY_ID[base.value];if(!home)return;
 const targets=ZONES.filter(z=>inRange(home.zoneId,z.id));
 const destOptions=bases.filter(([id])=>id!==home.id&&inRange(home.zoneId,PORT_BY_ID[id].zoneId));
 const escorts=state.forces.filter(f=>f.mission==='convoglio');
 let dest=null,escort=null,target=null;
 if(mission==='convoglio')dest=selectField(row,'Destinazione',destOptions,'');
 else if(mission==='scorta')escort=selectField(row,'Convoglio',escorts.map(f=>[f.id,f.name]),'');
 else target=selectField(row,'Zona operativa',targets.map(z=>[z.id,z.name]),zone);
 const used=new Set(state.forces.flatMap(f=>f.shipIds));
 const options=state.ships.filter(u=>!u.sunk&&!u.damage&&!u.transferringThisTurn&&!u.repairingThisTurn&&u.portId===home.id&&!used.has(hullId(u)));
 const checked=[];const box=add(p,'div','toolbar');
 for(const u of options){const l=add(box,'label','chip'),n=add(l,'input');n.type='checkbox';n.disabled=locked;l.append(document.createTextNode(' '+u.nome));checked.push([hullId(u),n]);}
 if(!options.length)add(box,'span','sub','Nessuna nave operativa libera nella base.');
 action(p,'Crea task force',()=>{
 const f={id:key('tf'),name:name.value,mission:m.value,portId:home.id,shipIds:checked.filter(([,n])=>n.checked).map(([id])=>id)};
 if(dest){f.destinationId=dest.value;f.zoneId=PORT_BY_ID[dest.value]?.zoneId;}
 else if(escort){f.escortFor=escort.value;f.zoneId=escorts.find(x=>x.id===escort.value)?.zoneId;}
 else f.zoneId=target.value;
 update(putForce(state,f),'Task force creata.');
 },'primary',locked||!options.length||mission==='convoglio'&&!destOptions.length||mission==='scorta'&&!escorts.length);
}
function renderWings(p,locked){
 const state=own(),list=add(p,'div','list');
 for(const w of state.wings){const r=add(list,'div');add(r,'span','',w.typeId+' · '+portName(w.baseId)+' → '+zoneName(w.zoneId)+' ');action(r,'Rimuovi',()=>update(removeWing(state,w.id),'Stormo rimosso.'),'danger',locked);}
 const row=add(p,'div','formline'),types=side==='axis'?['SM.79','MC.202','Ju 87']:['Swordfish','Hurricane','Blenheim'];
 const type=selectField(row,'Tipo dimostrativo',types.map(t=>[t,t]),'');
 const base=selectField(row,'Base di supporto',portChoices(),selectedPort,id=>{selectedPort=id;zone=PORT_BY_ID[id].zoneId;render();});
 const home=PORT_BY_ID[base.value];if(!home)return;
 const target=selectField(row,'Zona',ZONES.filter(z=>inRange(home.zoneId,z.id)).map(z=>[z.id,z.name]),zone);
 action(row,'Assegna stormo',()=>update(putWing(state,{id:key('wing'),typeId:type.value,baseId:base.value,zoneId:target.value}),'Stormo assegnato.'),'primary',locked);
 add(p,'small','', 'Max 4 stormi per tipo. Basi e modelli fittizi di prova; nessun gruppo imbarcato in questa anteprima.');
}
function renderResolution(p){
 if(finished){add(p,'p','','Campagna dimostrativa conclusa.');return;}
 if(!result){add(p,'p','sub','Definire le missioni di entrambe le fazioni, quindi simulare gli avvistamenti.');
 action(p,'Risolvi missioni (D6)',()=>{
 result=resolveMissions(states.axis,states.allies,()=>{const a=new Uint32Array(1);do{crypto.getRandomValues(a);}while(a[0]>=4294967292);return a[0]%6+1;});
 notify('Avvistamenti calcolati. Registrare i danni e avanzare.');render();
 },'primary');return;}
 table(p,['Zona','Intercettore','Bersaglio','D6'],result.contacts.map(c=>[zoneName(c.zoneId),sides[c.hunter.side]+' / '+c.hunter.id,sides[c.target.side]+' / '+c.target.id,c.roll]));
 if(!result.contacts.length)add(p,'p','', 'Nessun contatto.');
 for(const c of result.convoys)add(p,'p','',sides[c.side]+' · '+c.id+' · '+(c.status==='riuscito'?'Convoglio riuscito':'Battaglia da risolvere'));
 const inputs=[];
 const ids={axis:new Set(),allies:new Set()};
 for(const c of result.contacts){
  for(const item of [c.hunter,c.target,...c.escorts.map(id=>({side:c.target.side,id}))]){
   for(const id of states[item.side].forces.find(f=>f.id===item.id)?.shipIds||[])ids[item.side].add(id);
  }
 }
 for(const s of ['axis','allies']){
  const ships=states[s].ships.filter(u=>ids[s].has(hullId(u)));if(!ships.length)continue;
  add(p,'h3',s,sides[s]+' — Hull persi');
  for(const u of ships){const line=add(p,'div','formline'),n=inputField(line,u.nome,'number',0,0,u.maxHull-u.damage);inputs.push([s,hullId(u),n]);}
 }
 action(p,'Concludi e avanza turno',()=>{
 const damaged={};
 for(const s of ['axis','allies'])damaged[s]=applyBattleDamage(states[s],inputs.filter(([side])=>side===s).map(([,id,n])=>({id,hullLost:Number(n.value)})));
 if(turn()===STRATEGIC_SEASONS.length-1){states=damaged;result=null;finished=true;notify('Ultimo turno completato. Anteprima conclusa.');render();return;}
 const next={axis:advanceSide(damaged.axis),allies:advanceSide(damaged.allies)};states=next;result=null;notify('Turno avanzato. Danni e riparazioni aggiornati.');render();
 },'primary');
 action(p,'Annulla simulazione',()=>{result=null;notify('Simulazione annullata senza applicare danni.');render();});
}
function render(){
 top.replaceChildren();const t=add(top,'div','toolbar');
 add(t,'strong','',STRATEGIC_SEASONS[turn()].label);
 for(const s of ['axis','allies'])action(t,sides[s],()=>{side=s;selectedPort=accessiblePorts(s,turn())[0]?.id;zone=PORT_BY_ID[selectedPort]?.zoneId||zone;render();},s===side?'active':'');
 action(t,'Reset dimostrazione',()=>{if(confirm('Azzerare esclusivamente questa simulazione locale?')){states=newDemo();side='axis';selectedPort='taranto';zone='sicilia';result=null;finished=false;notify('Dimostrazione azzerata.');render();}},'danger');
 app.replaceChildren();const grid=add(app,'div','grid');
 drawMap(panel(grid,'Mappa strategica',true));
 renderPorts(panel(grid,'Porti della zona'));
 renderFleet(panel(grid,'Flotta · '+sides[side]),!!result||finished);
 renderForces(panel(grid,'Task force e missioni'),!!result||finished);
 renderRepairs(panel(grid,'Arsenali e riparazioni'),!!result||finished);
 renderWings(panel(grid,'Stormi aerei'),!!result||finished);
 renderResolution(panel(grid,'Risoluzione del turno'));
}
render();
