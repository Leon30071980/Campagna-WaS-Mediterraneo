// v2.63: map presentation only. The convoy still operates in every sector of its route.
export function convoyDisplayZone(mission,zones,fallback){
 return (mission==='convoglio'?zones.at(-1):zones[0])||fallback;
}
// Anchor at 85% of the final contiguous sea-sector leg, following the maritime
// route rather than a straight line. An earlier visit to the same zone is ignored.
export function convoyEndAnchor(raw,zoneId,zoneAt,fallback,fraction=.85){
 if(!Array.isArray(raw)||!raw.length)return fallback;
 let last=raw.length-1;
 while(last>=0&&zoneAt(raw[last])!==zoneId)last--;
 if(last<0)return fallback;
 let first=last;
 while(first>0&&zoneAt(raw[first-1])===zoneId)first--;
 const leg=raw.slice(first,last+1);
 if(leg.length===1)return leg[0];
 const lengths=leg.slice(1).map((p,i)=>Math.hypot(p[0]-leg[i][0],p[1]-leg[i][1]));
 let remaining=lengths.reduce((a,b)=>a+b,0)*Math.max(0,Math.min(1,fraction));
 for(let i=0;i<lengths.length;i++){
  const n=lengths[i];if(n>0&&remaining<=n){const a=leg[i],b=leg[i+1],t=remaining/n;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
  remaining-=n;
 }
 return leg.at(-1);
}
