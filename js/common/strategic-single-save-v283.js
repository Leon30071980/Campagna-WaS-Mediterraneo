// v2.83 — avoid duplicate staging of a TF already included in the local plan.
export function sameForceForm(previous,next,oldAir,newAir){
 if(!previous||!next)return false;
 const keys=['id','name','mission','portId','zoneId','destinationId','escortFor','escortStart','escortEnd','refuelAtDestination','returnBaseId'];
 if(keys.some(k=>(previous[k]??null)!==(next[k]??null)))return false;
 const same=(a,b)=>JSON.stringify([...new Set(a||[])].sort())===JSON.stringify([...new Set(b||[])].sort());
 return same(previous.shipIds,next.shipIds)&&same(oldAir,newAir);
}
