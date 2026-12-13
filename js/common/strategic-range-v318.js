// v3.17 — manual convoy routing. The standard matrix and configuration remain authoritative.
export * from './strategic-range-base-v318.js';
import {portRoute as standardRoute,ZONE_EDGES,forceBudget} from './strategic-range-base-v318.js';
export const ROUTE_PLAN_PROTOCOL='convoy-routes-107-v1';
export function edgeWeight(zones,edges=ZONE_EDGES){
 let nm=0;for(let i=1;i<zones.length;i++){const a=zones[i-1],b=zones[i],e=edges.find(([x,y])=>x===a&&y===b||x===b&&y===a);if(!e)throw Error('Settori non adiacenti: '+a+' → '+b);nm+=e[2];}return nm;
}
export function customRoute(base,zones,edges=ZONE_EDGES){
 if(zones===undefined)return {...base,zones:[...base.zones]};
 if(!Array.isArray(zones)||zones.length<1||zones.length>9||zones.some(z=>typeof z!=='string'))throw Error('Sequenza rotta non valida');
 if(zones[0]!==base.zones[0]||zones.at(-1)!==base.zones.at(-1))throw Error('La rotta deve collegare i settori dei due porti');
 if(JSON.stringify(zones)===JSON.stringify(base.zones))return {...base,zones:[...zones]};
 if(new Set(zones).size!==zones.length)throw Error('Non ripetere i settori nella rotta manuale');
 const nm=base.nm+Math.max(0,edgeWeight(zones,edges)-edgeWeight(base.zones,edges));
 return {...base,nm,zones:[...zones],quality:'strategic-route-106'};
}
export function portRoute(a,b,zones){return customRoute(standardRoute(a,b),zones);}
export function convoyRouteOptions106(a,b){
 const base=standardRoute(a,b),from=base.zones[0],to=base.zones.at(-1),paths=[];
 function visit(path){const last=path.at(-1);if(last===to){paths.push(customRoute(base,path));return;}if(path.length>=9)return;
 for(const [x,y] of ZONE_EDGES){const next=x===last?y:y===last?x:null;if(next&&!path.includes(next))visit([...path,next]);}}
 visit([from]);return paths.filter(r=>JSON.stringify(r.zones)!==JSON.stringify(base.zones)).sort((a,b)=>a.nm-b.nm||a.zones.length-b.zones.length||a.zones.join('|').localeCompare(b.zones.join('|')));
}
export function evaluateConvoy(a,b,units,{refuelAtDestination=false,routeZones}={}){
 const route=portRoute(a,b,routeZones),f=forceBudget(units),required=route.nm*(refuelAtDestination?1:2);
 return {...route,...f,required,refuelAtDestination,reachable:units.length>0&&required<=f.budget};
}
export function evaluateRendezvous(origin,assembly,destination,units,routeZones){
 const approach=origin===assembly?0:standardRoute(origin,assembly).nm,convoy=portRoute(assembly,destination,routeZones),f=forceBudget(units),required=2*(approach+convoy.nm);
 return {...f,approach,along:convoy.nm,required,zones:convoy.zones,reachable:units.length>0&&required<=f.budget};
}
export function missionZones(force,forces){
 if(force.mission==='convoglio')return portRoute(force.portId,force.destinationId,force.routeZones).zones;
 if(force.mission==='scorta'){const c=forces.find(f=>f.id===force.escortFor&&f.mission==='convoglio');if(!c)throw Error('Convoglio assente');const z=portRoute(c.portId,c.destinationId,c.routeZones).zones,i=force.escortStart??0,j=force.escortEnd??z.length-1;if(!Number.isInteger(i)||!Number.isInteger(j)||i<0||j<i||j>=z.length)throw Error('Tratto scorta non valido');return z.slice(i,j+1);}
 if(force.routeZones!==undefined)throw Error('Rotta personalizzata riservata ai convogli');if(!['occidente','sardegna','tirreno','sicilia','ionio','adriatico','egeo','levante','libico'].includes(force.zoneId))throw Error('Zona sconosciuta');return [force.zoneId];
}
export function presentInZone(force,forces,z){return missionZones(force,forces).includes(z);}
