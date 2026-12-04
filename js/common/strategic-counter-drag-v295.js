// v2.95: presentation-only counter positions (map coordinates).
export const counterKey=(id,forceId='',passage=null)=>JSON.stringify([id,forceId,passage]);
export function manualCounterBox(box,point,zone,zoneAt,others=[],track=null,width=1305,height=731){
 if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite))return null;
 const candidates=track===null?[point]:[...track].sort((a,b)=>Math.hypot(a[0]-point[0],a[1]-point[1])-Math.hypot(b[0]-point[0],b[1]-point[1]));
 for(const p of candidates){
  const b={x:p[0]-box.w/2,y:p[1]-box.h/2,w:box.w,h:box.h};
  if(b.x<3||b.y<3||b.x+b.w>width-3||b.y+b.h>height-3||zoneAt(p)!==zone)continue;
  if(others.some(o=>b.x<o.x+o.w&&b.x+b.w>o.x&&b.y<o.y+o.h&&b.y+b.h>o.y))continue;
  return b;
 }
 return null;
}
export function retargetCounterPath(path,box,reverse=false){
 if(!path?.length)return [];
 const end=[box.x+box.w/2,box.y+box.h/2];
 return reverse?[end,...path.slice(1)]:[...path.slice(0,-1),end];
}

// v3.1: tactical boxes retain screen size during zoom. Use the same centre/scale as SVG.
export function counterVisibleOverlap(a,b,k=1){
 if(!Number.isFinite(k)||k<=0)k=1;
 return Math.abs(a.x+a.w/2-b.x-b.w/2)<(a.w+b.w)*k/2-1e-6&&Math.abs(a.y+a.h/2-b.y-b.h/2)<(a.h+b.h)*k/2-1e-6;
}
