// v2.81 — ordinary missions use their actual base; convoy itinerary is independent.
export function legacyReturns(plan){
 return [...(plan.forces||[]).filter(f=>['pattugliamento','intercettazione'].includes(f.mission)&&f.returnBaseId).map(f=>({kind:'naval',id:f.id,name:f.name})),...(plan.wings||[]).filter(w=>!w.carrierShip&&w.returnBaseId).map(w=>({kind:'air',id:w.id,name:w.typeId}))];
}
export function clearOrdinaryReturns(plan){
 const old=legacyReturns(plan);
 for(const item of old){const record=(item.kind==='naval'?plan.forces:plan.wings).find(r=>r.id===item.id);delete record.returnBaseId}
 return old.length;
}
export function referencePort(mission,explicit,origins){
 if(mission==='convoglio')return explicit||'';
 return origins.includes(explicit)?explicit:origins[0]||'';
}
