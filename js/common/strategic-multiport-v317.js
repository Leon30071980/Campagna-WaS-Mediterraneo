// v2.13 — multiport missions using the six-zone Nhost reference.
import {evaluateConvoy,evaluateEscort,evaluateRendezvous,portRoute,zoneReach,forceBudget,distanceToZone} from './strategic-range-v317.js';
export function groupForceMembers(ids,stations,lookup){
 const groups=new Map(),seen=new Set();for(const id of ids){if(seen.has(id))throw Error('Nave ripetuta: '+id);seen.add(id);const st=stations.find(s=>s.ship===id),u=lookup(id);if(!st||!u)throw Error('Nave senza base o catalogo: '+id);if(!groups.has(st.portId))groups.set(st.portId,{portId:st.portId,units:[]});groups.get(st.portId).units.push(u)}return [...groups.values()];
}
export function assessMultiportMission(f,groups,forces=[]){
 if(!groups.length)throw Error('Selezionare almeno una nave');
 if(f.refuelAtDestination&&groups.some(g=>g.portId!==f.portId))throw Error('Rifornimento non previsto nelle formazioni interporto');
 const result=groups.map(g=>{const {portId,units}=g;let r;
 if(f.mission==='convoglio'){if(!f.destinationId)throw Error('Selezionare destinazione');r=portId===f.portId?evaluateConvoy(portId,f.destinationId,units,{refuelAtDestination:f.refuelAtDestination===true,routeZones:f.routeZones}):evaluateRendezvous(portId,f.portId,f.destinationId,units,f.routeZones);}
 else if(f.mission==='scorta'){const c=forces.find(t=>t.id===f.escortFor&&t.mission==='convoglio');if(!c)throw Error('Selezionare convoglio');const route=portRoute(c.portId,c.destinationId,c.routeZones);r=evaluateEscort(portId,route,units,f.escortStart??0,f.escortEnd??route.zones.length-1,{refuelAtDestination:f.refuelAtDestination===true});}
 else if(['pattugliamento','intercettazione'].includes(f.mission)){const q=zoneReach(portId,units).find(z=>z.zoneId===f.zoneId);if(!q)throw Error('Selezionare zona');const budget=forceBudget(units),back=f.returnBaseId?distanceToZone(f.returnBaseId,f.zoneId):q.nm,required=q.nm===null||back===null?Infinity:q.nm+back;r={...budget,required,reachable:units.length>0&&Number.isFinite(required)&&required<=budget.budget,zones:[q.zoneId]};}
 else throw Error('Missione non valida');
 return {...r,portId};});return {reachable:result.every(r=>r.reachable),groups:result};
}
