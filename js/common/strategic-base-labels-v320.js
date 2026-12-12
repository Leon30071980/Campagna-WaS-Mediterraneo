// v2.72 — screen-space base markers with multiline compact ship composition. Geometry in CSS pixels, independent of map zoom.
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const overlap=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
const offsets=[[1,0],[-1,0],[0,-1],[0,1],[1,-1],[1,1],[-1,-1],[-1,1]];
export function layoutBaseMarkers(items,obstacles,width,height){
 if(!(width>=20&&height>=20))return [];
 const occupied=obstacles.filter(b=>b.x+b.w>0&&b.y+b.h>0&&b.x<width&&b.y<height),out=[];
 const order=items.filter(p=>p.x>=0&&p.x<=width&&p.y>=0&&p.y<=height).sort((a,b)=>(b.priority||0)-(a.priority||0)||a.id.localeCompare(b.id));
 const radius=p=>p.pinRadius||8;
 const boxAt=(x,y,p)=>{const r=radius(p)+1;return {x:x-r,y:y-r,w:2*r,h:2*r}};
 const cost=b=>occupied.reduce((n,o)=>n+overlap(b,o),0);
 // Reserve the original locations of all other bases so nearby labels/pins cannot obscure them.
 for(const p of order){
  let best=null,score=Infinity;
  for(const d of [0,18,28,40,56,74])for(const [dx,dy] of d?offsets:[[0,0]]){
   const r=radius(p)+2,x=clamp(p.x+dx*d,r,width-r),y=clamp(p.y+dy*d,r,height-r),box=boxAt(x,y,p);
   const otherPins=order.reduce((n,q)=>q.id===p.id?n:n+overlap(box,boxAt(q.x,q.y,q)),0);
   const v=cost(box)*10000+otherPins*4+Math.hypot(x-p.x,y-p.y);
   if(v<score){best={x,y,box};score=v;}
  }
  occupied.push(best.box);out.push({...p,pinX:best.x,pinY:best.y,pinBox:best.box,labelBox:null});
 }
 // Labels are optional in crowded regions; every base always retains its clickable pin.
 for(const p of out){
  if(!p.showLabel)continue;
  const w=Math.min(width-8,Math.max(34,p.labelWidth)),h=p.subtitle?32+11*Math.max(0,(p.subtitleLines?.length||1)-1):19;
  if(w>width-8||h>height-8)continue;
  let best=null,score=Infinity;
  for(const d of [12,22,34,48,66,85])for(const [dx,dy] of offsets){
   const x=p.pinX+(dx===0?-w/2:dx>0?d:-d-w),y=p.pinY+(dy===0?-h/2:dy>0?d:-d-h);
   if(x<4||y<4||x+w>width-4||y+h>height-4)continue;
   const box={x,y,w,h};if(cost(box)>0)continue;
   const v=Math.hypot(x+w/2-p.pinX,y+h/2-p.pinY)+(dx===0?2:0);
   if(v<score){best=box;score=v}
  }
  if(best){p.labelBox=best;occupied.push(best)}
 }
 return out;
}
export function toBaseScreen(p,viewport,scale){return {...p,x:(p.x-viewport[0])*scale,y:(p.y-viewport[1])*scale}}
export function toBaseScreenBox(b,viewport,scale){return {...toBaseScreen(b,viewport,scale),w:b.w*scale,h:b.h*scale}}
