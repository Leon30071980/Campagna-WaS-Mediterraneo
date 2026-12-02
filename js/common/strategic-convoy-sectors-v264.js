// v2.64 — view-only convoy sector projections. Never creates extra forces in the plan.
export function convoyPassages(convoy,zones,forces,wings=[]){
 if(convoy?.mission!=='convoglio'||!Array.isArray(zones))return [];
 const escorts=forces.filter(f=>f.mission==='scorta'&&f.escortFor===convoy.id&&f.id!==convoy.id);
 return zones.map((zoneId,index)=>{
  const covering=escorts.filter(f=>{
   const a=f.escortStart??0,b=f.escortEnd??zones.length-1;
   return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=a&&b<zones.length&&index>=a&&index<=b;
  });
  const baseIds=[...new Set(convoy.shipIds)],baseSet=new Set(baseIds);
  const escortIds=[...new Set(covering.flatMap(f=>f.shipIds))].filter(id=>!baseSet.has(id));
  const shipIds=[...baseIds,...escortIds],shipSet=new Set(shipIds),forceSet=new Set([convoy.id,...covering.map(f=>f.id)]);
  const air=wings.filter(w=>w.carrierShip?shipSet.has(w.carrierShip):forceSet.has(w.forceId)&&w.zoneId===zoneId);
  return {key:JSON.stringify([convoy.id,index]),zoneId,index,total:zones.length,baseIds,escortIds,shipIds,escorts:covering,wings:air};
 });
}
export function passageAnchor(raw,zones,index,zoneAt,fallback,fraction=.85){
 const id=zones[index];if(!id||!Array.isArray(raw)||!raw.length)return fallback;
 const runs=[];
 for(const point of raw){
  const z=zoneAt(point);if(!z)continue;
  if(runs.at(-1)?.id===z)runs.at(-1).points.push(point);else runs.push({id:z,points:[point]});
 }
 const occurrence=zones.slice(0,index+1).filter(z=>z===id).length;
 const leg=runs.filter(r=>r.id===id)[occurrence-1]?.points;
 if(!leg?.length)return fallback;
 let left=leg.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-leg[i][0],p[1]-leg[i][1]),0)*Math.max(0,Math.min(1,fraction));
 for(let i=1;i<leg.length;i++){const a=leg[i-1],b=leg[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d>0&&left<=d)return [a[0]+(b[0]-a[0])*left/d,a[1]+(b[1]-a[1])*left/d];left-=d}
 return leg.at(-1);
}
