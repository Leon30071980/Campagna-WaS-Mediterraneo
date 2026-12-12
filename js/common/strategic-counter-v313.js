export function readableCounterScale(viewport,screenScale,mapWidth=1305){
 if(!(screenScale>0)||!(viewport?.[2]>0))return 1;
 return Math.max(Math.min(1,viewport[2]*screenScale/mapWidth),.9)/screenScale;
}
export function shortCounterMission(mission){
 return ({pattugliamento:'PATTUGLIA',intercettazione:'INTERCETTA',convoglio:'CONVOGLIO',scorta:'SCORTA'})[mission]||String(mission||'TF').toUpperCase();
}
export function overlapArea(a,b,k=1){
 const dx=(a.w+b.w)*k/2-Math.abs(a.x+a.w/2-b.x-b.w/2),dy=(a.h+b.h)*k/2-Math.abs(a.y+a.h/2-b.y-b.h/2);
 return Math.max(0,dx)*Math.max(0,dy);
}
export function canDropCounter(original,next,others,k){
 const score=b=>others.reduce((sum,o)=>sum+overlapArea(b,o,k),0);
 const start=score(original),end=score(next);
 return end<1e-6||end<start-1e-6;
}
