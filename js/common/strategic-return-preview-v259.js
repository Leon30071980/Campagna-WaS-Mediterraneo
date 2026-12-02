// v2.59 — read-only preview; never changes the saved plan.
export function assessReturn(outbound,inbound,budget){
 const valid=[outbound,inbound,budget].every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0);
 if(!valid)return {required:null,remaining:null,reachable:false};
 const required=outbound+inbound;
 return {required,remaining:budget-required,reachable:required<=budget};
}
export function returnZones(zones,groups,distance,budget,arrival=''){
 return zones.filter(z=>groups.length>0&&groups.every(g=>assessReturn(distance(g.origin,z),distance(arrival||g.origin,z),budget(g)).reachable));
}
