// v2.67 — use the existing port-to-port maritime route as the sole convoy track.
// Sample the visible polyline, preserving the occurrence of each sector.
export function passageRoutePoints(path,zones,index,zoneAt,step=5){
 if(!path?.length||!zones[index])return [];
 const runs=[];
 function add(p){const id=zoneAt(p);if(!id)return;const last=runs.at(-1);if(last?.id===id)last.points.push(p);else runs.push({id,points:[p]})}
 add(path[0]);
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));
  for(let j=1;j<=n;j++){const t=j/n;add([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
 }
 const id=zones[index],occurrence=zones.slice(0,index+1).filter(z=>z===id).length;
 return runs.filter(r=>r.id===id)[occurrence-1]?.points||[];
}
export function nearestTrackPoint(points,target){
 let best=null,distance=Infinity;
 for(const p of points){const d=Math.hypot(p[0]-target[0],p[1]-target[1]);if(d<distance){best=p;distance=d}}
 return {point:best,distance};
}
export function convoyTrackPlacement(dimensions,track,anchor,cost){
 let best=null,score=Infinity;
 for(const p of track){const b={x:p[0]-dimensions.w/2,y:p[1]-dimensions.h/2,w:dimensions.w,h:dimensions.h};const v=cost(b)+Math.hypot(p[0]-anchor[0],p[1]-anchor[1]);if(v<score){score=v;best={box:b,point:p,score}}}
 return best;
}
