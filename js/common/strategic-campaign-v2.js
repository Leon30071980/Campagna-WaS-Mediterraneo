// Mare Nostrum v2.0 — pure strategic engine. No network or persistence.
// Server must validate both players' plans independently and resolve atomically.
import {hullId,logisticsFor,validateDeployment,planRepairs,validateStorms,MISSION_TYPES} from './strategic-logistics-v2.js';
import {PORTS,PORT_BY_ID,ZONE_BY_ID,STRATEGIC_SEASONS,defaultPortStatus,inRange,canTransfer} from './strategic-geography-v2.js';
export const DETECTION_THRESHOLD=4; // provisional D6 threshold, configurable after playtesting
const allowedSide=s=>s==='axis'||s==='allies';
const check=(condition,message)=>{if(!condition)throw Error(message);};
const finiteInt=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const empty=()=>({version:2,ports:{},forces:[],wings:[],repairPlans:{},ships:[]});
export function createStrategicState(side,turn,ships=[]){
 check(allowedSide(side)&&STRATEGIC_SEASONS[turn],'Fazione o turno non valido');
 const s={...empty(),side,turn,ships:ships.map(u=>({...u,portId:u.portId??null,damage:u.damage??0,sunk:u.sunk===true}))};
 validateState(s);return s;
}
function getPort(state,id){
 const p=PORT_BY_ID[id];check(p,'Porto sconosciuto: '+id);
 const historical=defaultPortStatus(p,state.turn);
 const status={...historical,...(state.ports[id]||{}),side:historical.side};
 check(status.side===state.side,'Porto non controllato: '+p.name);
 return {p,status};
}
function shipMap(state){
 const seen=new Map();
 for(const u of state.ships){
   const id=hullId(u);check(!seen.has(id),'Scafo duplicato: '+id);
   logisticsFor(u);
   check(finiteInt(u.damage,0,100),'Danno Hull non valido: '+id);
   if(u.maxHull!==undefined){check(finiteInt(u.maxHull,1,100),'Hull massimo non valido');check(u.damage<u.maxHull||u.sunk===true,'Nave a zero Hull non registrata come affondata');}
   seen.set(id,u);
 }
 return seen;
}
function shipReady(u){
 return !!u&&!u.sunk&&!u.repairingThisTurn&&!u.transferringThisTurn&&u.damage===0;
}
function activeRepairIds(state){
 return new Set(Object.values(state.repairPlans).flat().map(x=>x.id));
}
export function validateState(state){
 check(state?.version===2&&allowedSide(state.side)&&STRATEGIC_SEASONS[state.turn],'Stato strategico non valido');
 check(Array.isArray(state.ships)&&Array.isArray(state.forces)&&Array.isArray(state.wings)&&state.ports&&state.repairPlans,'Struttura stato non valida');
 const ships=shipMap(state),residents=new Map();
 for(const u of ships.values()){
  if(u.sunk){check(!u.portId,'Nave affondata ancora nel porto');continue;}
  if(!u.portId)continue;
  getPort(state,u.portId);
  if(!residents.has(u.portId))residents.set(u.portId,[]);
  residents.get(u.portId).push(u);
 }
 for(const [id,units] of residents){const {p,status}=getPort(state,id);validateDeployment(p,units,state.side,status);}
 const repairIds=new Set();
 for(const [id,plan] of Object.entries(state.repairPlans)){
  const {p,status}=getPort(state,id);
  check(Array.isArray(plan),'Piano riparazioni non valido');
  planRepairs(p,residents.get(id)||[],plan,state.side,status);
  for(const a of plan){check(!repairIds.has(a.id),'Riparazione duplicata');repairIds.add(a.id);}
 }
 const usedShips=new Set(),forceIds=new Set(),forceNames=new Set();
 for(const f of state.forces){
  check(typeof f.id==='string'&&f.id&&!forceIds.has(f.id),'ID task force duplicato o assente');forceIds.add(f.id);
  check(typeof f.name==='string'&&f.name.trim()&&!forceNames.has(f.name.trim().toLowerCase()),'Nome task force duplicato o assente');forceNames.add(f.name.trim().toLowerCase());
  check(MISSION_TYPES.includes(f.mission),'Missione non valida');
  const {p}=getPort(state,f.portId);
  check(inRange(p.zoneId,f.zoneId),'Zona fuori raggio: '+f.name);
  check(Array.isArray(f.shipIds)&&f.shipIds.length>0,'Task force senza unità');
  for(const id of f.shipIds){
   const u=ships.get(id);
   check(shipReady(u)&&u.portId===f.portId&&!repairIds.has(id),'Nave indisponibile o in altro porto: '+id);
   check(!usedShips.has(id),'Nave in più task force: '+id);usedShips.add(id);
  }
  if(f.mission==='convoglio'){
    const dest=getPort(state,f.destinationId).p;
    check(dest.id!==p.id&&dest.zoneId===f.zoneId,'Destinazione convoglio non valida');
  }else if(f.mission==='scorta'){
    check(typeof f.escortFor==='string'&&f.escortFor!==f.id,'Scorta senza convoglio');
  }
 }
 for(const f of state.forces.filter(x=>x.mission==='scorta')){
  const convoy=state.forces.find(x=>x.id===f.escortFor&&x.mission==='convoglio');
  check(convoy&&convoy.zoneId===f.zoneId,'Convoglio da scortare non presente nella zona');
 }
 validateStorms(state.wings);
 const wingIds=new Set();
 for(const w of state.wings){
  check(typeof w.id==='string'&&w.id&&!wingIds.has(w.id),'ID stormo duplicato o assente');wingIds.add(w.id);
  check(w.baseId&&ZONE_BY_ID[w.zoneId],'Stormo senza base o zona');
  // In questa iterazione le basi terrestri sono rappresentate da porti di supporto.
  const {p}=getPort(state,w.baseId);check(inRange(p.zoneId,w.zoneId),'Stormo fuori raggio');
  check(!w.carrierOnly,'Stormo esclusivamente imbarcato richiede portaerei: non ancora integrato');
 }
 return state;
}
function change(state,fn){const draft=structuredClone(state);fn(draft);return validateState(draft);}
export function stationShip(state,id,portId){
 return change(state,d=>{
  const u=d.ships.find(x=>hullId(x)===id);check(u&&!u.sunk,'Nave indisponibile');
  check(!d.forces.some(f=>f.shipIds.includes(id))&&!activeRepairIds(d).has(id),'Rimuovere prima missione o riparazione');
  const to=getPort(d,portId).p;
  if(u.portId&&u.portId!==portId){check(canTransfer(PORT_BY_ID[u.portId],to),'Trasferimento fuori raggio');u.transferringThisTurn=true;}
  u.portId=portId;
 });
}
export function putForce(state,force){
 return change(state,d=>{d.forces=d.forces.filter(f=>f.id!==force.id);d.forces.push(structuredClone(force));});
}
export function removeForce(state,id){
 return change(state,d=>{d.forces=d.forces.filter(f=>f.id!==id&&f.escortFor!==id);});
}
export function putWing(state,wing){
 return change(state,d=>{d.wings=d.wings.filter(w=>w.id!==wing.id);d.wings.push(structuredClone(wing));});
}
export function removeWing(state,id){return change(state,d=>{d.wings=d.wings.filter(w=>w.id!==id);});}
export function setRepairs(state,portId,allocations){
 return change(state,d=>{d.repairPlans[portId]=structuredClone(allocations);});
}
export function applyBattleDamage(state,events){
 return change(state,d=>{
  const map=shipMap(d),seen=new Set();
  for(const e of events){
   const u=map.get(e.id);
   check(u&&!u.sunk&&!seen.has(e.id),'Esito nave non valido o duplicato');seen.add(e.id);
   check(d.forces.some(f=>f.shipIds.includes(e.id)),'Nave non impegnata in missione');
   check(finiteInt(e.hullLost,0,100)&&finiteInt(u.maxHull,1,100),'Hull di catalogo mancante o danno non valido');
   u.damage+=e.hullLost;check(u.damage<=u.maxHull,'Danno superiore allo Hull massimo');
   if(u.damage===u.maxHull){u.sunk=true;u.portId=null;}
  }
  // Nessuna formazione del turno concluso sopravvive automaticamente.
  d.forces=[];
 });
}
export function advanceSide(state){
 validateState(state);
 check(state.turn<STRATEGIC_SEASONS.length-1,'Campagna conclusa');
 const draft=structuredClone(state);
 for(const [id,alloc] of Object.entries(draft.repairPlans)){
  const {p,status}=getPort(draft,id);
  const residents=draft.ships.filter(u=>u.portId===id&&!u.sunk);
  const result=planRepairs(p,residents,alloc,draft.side,status);
  const byId=new Map(result.units.map(u=>[hullId(u),u]));
  draft.ships=draft.ships.map(u=>byId.get(hullId(u))||u);
 }
 // Il controllo storico viene aggiornato: la base caduta non può conservare
 // navi attive. Evacuazione e possibili perdite richiedono decisione esplicita.
 const nextTurn=draft.turn+1;
 const displaced=draft.ships.filter(u=>u.portId&&!u.sunk&&defaultPortStatus(PORT_BY_ID[u.portId],nextTurn).side!==draft.side);
 check(!displaced.length,'Evacuare o risolvere la perdita dei porti prima del turno: '+displaced.map(hullId).join(', '));
 draft.turn=nextTurn;draft.forces=[];draft.wings=[];draft.repairPlans={};draft.ports={};
 draft.ships=draft.ships.map(u=>({...u,repairingThisTurn:false,transferringThisTurn:false}));
 return validateState(draft);
}
// Questo resolver deve essere eseguito esclusivamente dall'autorità server in
// produzione. Non pubblica la composizione delle forze non avvistate.
export function resolveMissions(axis,allies,roll){
 validateState(axis);validateState(allies);
 check(axis.side==='axis'&&allies.side==='allies'&&axis.turn===allies.turn,'Turni o fazioni incoerenti');
 check(typeof roll==='function','Fonte D6 obbligatoria');
 const result={turn:axis.turn,contacts:[],convoys:[]},contacted=new Set(),engaged=new Set();
 const sides=[axis,allies];
 for(const own of sides){
  const enemy=sides.find(s=>s!==own);
  for(const target of enemy.forces.filter(f=>f.mission!=='scorta')){
   const hunters=own.forces.filter(f=>['intercettazione','pattugliamento'].includes(f.mission)&&f.zoneId===target.zoneId);
   if(!hunters.length)continue;
   const key=enemy.side+':'+target.id;if(engaged.has(key))continue;
   for(const h of hunters){
    const hunterKey=own.side+':'+h.id;if(engaged.has(hunterKey))continue;
    const d=roll();check(finiteInt(d,1,6),'Risultato D6 non valido');
    if(d>=DETECTION_THRESHOLD){
      contacted.add(key);engaged.add(key);engaged.add(hunterKey);
      for(const escort of enemy.forces.filter(f=>f.escortFor===target.id))engaged.add(enemy.side+':'+escort.id);
      // Se entrambe sono pattuglie, deduplica il contatto reciproco.
      const reverse=result.contacts.find(c=>c.hunter.side===enemy.side&&c.hunter.id===target.id&&c.target.side===own.side&&c.target.id===h.id);
      if(!reverse)result.contacts.push({zoneId:h.zoneId,hunter:{side:own.side,id:h.id},target:{side:enemy.side,id:target.id},roll:d,escorts:enemy.forces.filter(f=>f.escortFor===target.id).map(f=>f.id)});
      break;
    }
   }
  }
 }
 for(const own of sides)for(const f of own.forces.filter(x=>x.mission==='convoglio')){
  result.convoys.push({side:own.side,id:f.id,status:contacted.has(own.side+':'+f.id)?'battaglia':'riuscito'});
 }
 return result;
}
