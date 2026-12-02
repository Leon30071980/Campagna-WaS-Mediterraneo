// v2.65 — cartographic placement only.
export const AIR_SECTION_COLOR='#203b4c';
export function seaSectorCentres(points,zones){
 const sums=new Map(),best=new Map();
 for(let i=0;i<points.length;i++){const id=zones[i];if(!id)continue;const p=points[i],s=sums.get(id)||[0,0,0];s[0]+=p[0];s[1]+=p[1];s[2]++;sums.set(id,s)}
 for(let i=0;i<points.length;i++){const id=zones[i],s=sums.get(id);if(!s)continue;const p=points[i],d=Math.hypot(p[0]-s[0]/s[2],p[1]-s[1]/s[2]);if(!best.has(id)||d<best.get(id).distance)best.set(id,{point:p,distance:d})}
 return new Map([...best].map(([id,v])=>[id,v.point]));
}
const dedup=ps=>ps.filter((p,i)=>!i||Math.hypot(p[0]-ps[i-1][0],p[1]-ps[i-1][1])>1e-6);
export function airSectionRoute(source,box,airHeight){
 if(!box||!(airHeight>0)||!(box.w>0)||!(box.h>0))return [];
 const x=box.x,y=box.y,w=box.w,h=box.h,ah=Math.min(h,airHeight),top=y+h-ah,bottom=y+h,mid=[x+w/2,top+ah/2],dx=mid[0]-source[0],dy=mid[1]-source[1];
 const candidates=[];
 function hit(t,axis){if(!Number.isFinite(t)||t<0||t>1)return;const p=[source[0]+t*dx,source[1]+t*dy];if(p[0]>=x-1e-6&&p[0]<=x+w+1e-6&&p[1]>=y-1e-6&&p[1]<=bottom+1e-6)candidates.push({t,p,axis})}
 if(dx){hit((x-source[0])/dx,'side');hit((x+w-source[0])/dx,'side')}
 if(dy){hit((y-source[1])/dy,'top');hit((bottom-source[1])/dy,'bottom')}
 candidates.sort((a,b)=>a.t-b.t);
 const first=candidates[0];
 if(source[0]>x&&source[0]<x+w&&source[1]>y&&source[1]<bottom)return dedup([source,mid]);
 if(first&&first.p[1]>=top-1e-6&&(first.axis!=='top'||ah===h))return dedup([source,first.p]);
 const gap=Math.min(8,Math.max(1,w*.08)),cy=mid[1];
 const sides=[x,x+w].map((edge,i)=>{
  const outside=edge+(i?gap:-gap),end=[edge,cy],approach=[outside,cy];
  const ps=(i?source[0]>=outside:source[0]<=outside)?[source,approach,end]:[source,[outside,source[1]],approach,end];
  const path=dedup(ps),length=path.slice(1).reduce((s,p,j)=>s+Math.hypot(p[0]-path[j][0],p[1]-path[j][1]),0);
  const cross=source[1]>y&&source[1]<bottom&&(i?source[0]<x:source[0]>x+w);
  return {path,length:cross?Infinity:length};
 });
 return sides.sort((a,b)=>a.length-b.length)[0].path;
}
