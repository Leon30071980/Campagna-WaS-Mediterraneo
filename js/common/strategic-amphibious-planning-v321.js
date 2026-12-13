// v3.21 candidate. Draft only until authenticated server resolution is integrated.
import {AMPHIBIOUS_TERRITORIES,AMPHIBIOUS_RULES,amphibiousOpportunity} from './strategic-amphibious-v321.js';
export const AMPHIBIOUS_PLAN_FIELDS=Object.freeze(['id','name','mission','portId','destinationId','shipIds','transports','routeZones','afterCapture']);
const TYPES=new Set(['BB','BB2','BC','CV','CVL','CA','CL','DD','DE','TB']);
export function amphibiousSourcePools(routes,forces,ports,side,authoritative=[]){
 const own=new Set(ports.filter(p=>p.owner===side).map(p=>p.id)),pools=new Map();
 for(const s of authoritative){if(own.has(s.id)&&Number.isInteger(s.limit)&&s.limit>=0)pools.set(s.id,{id:s.id,limit:s.limit,used:0});}
 for(const r of routes){if(!own.has(r.origin)||!own.has(r.destination)||!Number.isInteger(r.limit)||r.limit<0)continue;const prev=pools.get(r.origin);if(prev&&prev.limit!==r.limit)throw Error('Disponibilità sorgente incoerente');pools.set(r.origin,{id:r.origin,limit:r.limit,used:0});}
 for(const f of forces){if(f.mission==='convoglio'&&pools.has(f.portId))pools.get(f.portId).used++;}
 return [...pools.values()].map(p=>({...p,remaining:Math.max(0,p.limit-p.used)}));
}
export function amphibiousDraftCheck(operation,context){
 const {side,ports,regions,pools,ships,route,budget}=context,errors=[],details=[];
 const result={errors,details,route:null,territory:null};
 if(!operation||typeof operation!=='object'||Array.isArray(operation)||Object.keys(operation).some(k=>!AMPHIBIOUS_PLAN_FIELDS.includes(k))||operation.mission!=='anfibio'||typeof operation.id!=='string'||!operation.id.trim()||operation.id.length>100||typeof operation.name!=='string'||!operation.name.trim()||operation.name.length>100){errors.push('Formato operazione anfibia non valido');return result;}
 const origin=ports.find(p=>p.id===operation.portId),target=ports.find(p=>p.id===operation.destinationId),region=regions.find(r=>(r.ports||[]).includes(operation.destinationId)),rule=AMPHIBIOUS_TERRITORIES[region?.id],pool=pools.find(p=>p.id===operation.portId);
 result.territory=rule||null;
 if(!origin||origin.owner!==side||!pool)errors.push('Porto sorgente non abilitato');
 if(!target||target.owner===side||target.owner==='neutral'||!rule||!amphibiousOpportunity(region,side)||target.owner!==region.owner)errors.push('Territorio nemico non vulnerabile');
 if(!rule||!Number.isInteger(operation.transports)||operation.transports<rule.minTransports||operation.transports>AMPHIBIOUS_RULES.maxTransports)errors.push('Numero trasporti non conforme al territorio');
 if(!pool||operation.transports>pool.remaining)errors.push('Trasporti residui insufficienti');
 if(!['return','stay'].includes(operation.afterCapture))errors.push('Destinazione post-conquista non valida');
 if(!Array.isArray(operation.shipIds)||operation.shipIds.length<AMPHIBIOUS_RULES.minWarships||operation.shipIds.length>100||new Set(operation.shipIds).size!==operation.shipIds.length)errors.push('Selezionare almeno tre navi da guerra distinte');
 try{if(origin&&target)result.route=route(origin.id,target.id,operation.routeZones);}catch(e){errors.push('Rotta: '+e.message);}
 for(const id of Array.isArray(operation.shipIds)?operation.shipIds:[]){const s=ships.find(v=>v.id===id);if(!s||!s.available||!TYPES.has(s.type)){errors.push(id+': nave indisponibile o non ammessa');continue;}
 try{if(!result.route)continue;const approach=s.portId===origin.id?0:route(s.portId,origin.id).nm,required=2*(approach+result.route.nm),available=budget(s);
 if(!Number.isFinite(available)||required>available)errors.push(id+': autonomia A/R insufficiente');
 details.push({id,portId:s.portId,required,available});}catch(e){errors.push(id+': '+e.message);}}
 return result;
}
