// Strategic boundaries on the 1305 x 731 reference map. Only the display copy
// changes. The source raster already depicts the partition of spring 1941.
import {pointInSector} from './strategic-map-v234.js?v=3.37';
// Match the atlas's 2–3 px white boundaries, also on diagonal segments.
// Distance to the closest point gives round joins without stacking strokes.
function border(patch,sea,points){
 const radius=1.25;
 for(let i=1;i<points.length;i++){
  const [ax,ay]=points[i-1],[bx,by]=points[i],dx=bx-ax,dy=by-ay;
  const length2=dx*dx+dy*dy;
  if(!length2)continue;
  for(let y=Math.min(ay,by)-1;y<=Math.max(ay,by)+1;y++){
   for(let x=Math.min(ax,bx)-1;x<=Math.max(ax,bx)+1;x++){
    const k=y*1305+x;
    if(sea[k])continue;
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/length2));
    if((x-ax-t*dx)**2+(y-ay-t*dy)**2<=radius**2)patch.set(k,255);
   }
  }
 }
}

export function balkans1940(rgba,sea){
 const w=1305,patch=new Map();
 // White pixels also encode old political boundaries. On the Greek coast
 // only recolour existing land, excluding Turkey (region 1) and the sea.
 function area(code,poly,inland=true){
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),right=Math.max(...xs),bottom=Math.max(...ys);
  for(let y=Math.min(...ys);y<=bottom;y++)for(let x=Math.min(...xs);x<=right;x++){
   const k=y*w+x;
   if(!sea[k]&&(inland||[2,13,22].includes(rgba[4*k]))&&pointInSector([x+.5,y+.5],poly))patch.set(k,code);
  }
 }
 const albania=[[738,207],[745,198],[749,195],[749,188],[755,186],[764,197],[766,206],[771,211],[770,222],[776,231],[780,240],[787,245]];
 const macedonia=[[787,245],[795,244],[801,240],[811,240],[819,235],[828,235],[835,231]];
 const bulgaria=[[818,133],[814,138],[816,154],[822,166],[815,173],[821,181],[830,187],[826,194],[829,204],[826,212],[835,223],[835,231]];
 const thrace=[[835,231],[843,233],[850,229],[859,229],[870,224],[881,228],[889,228],[898,224],[899,218],[908,217],[918,213]];
 const north=[[718,88],[728,83],[734,86],[750,76],[758,75],[769,78],[782,78],[789,83],[796,96],[793,101],[800,106],[791,114],[803,122],[810,120],[817,126],[818,133]];
 const epirus=[[787,245],[788,252],[797,256],[793,264],[784,277],[776,274],[765,284],[759,285]];
 // A shared edge defines both adjacent fills and their white border. Restore
 // land across internal occupation lines without filling the open sea.
 const reverse=path=>path.slice().reverse();
 area(16,[...north,...bulgaria.slice(1),...reverse(macedonia).slice(1),
  ...reverse(albania).slice(1),[730,203],[718,192],[717,177],[684,110]]);
 area(17,[[751,72],[768,72],[794,73],[817,111],[817,118],...reverse(north).slice(2,12)],true);
 area(22,[...bulgaria.slice(1),[848,201],[828,160]]);
 area(2,[...albania,...epirus.slice(1),[755,264],[755,222],[750,211]]);
 // Keep the Aegean coastline and the existing boundary with Turkey.
 area(13,[...macedonia,...thrace.slice(1),[921,241],
  [869,280],[816,288],[772,300],[755,300],...reverse(epirus)],false);
 area(13,[...macedonia,...thrace.slice(1),[903,227],[901,232],[870,234],
  [852,240],[838,245],[833,256],[842,266],[824,284],[793,290],
  [779,299],[768,298],[764,286],...reverse(epirus).slice(1)],true);
 // Meet the existing Hungary–Romania line at the northern junction.
 const junction=[[770,71],[767,74],[764,77]];
 for(const path of [north,junction,albania,epirus,macedonia,bulgaria,thrace])border(patch,sea,path);
 return patch;
}

// Display-only cartography. Code 2 uses the same land colour as all Axis territory.
export function dalmatia(rgba,sea,partition){
 const w=1305,patch=new Map();
 function enclave(cx,cy,r){
  for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){
   const k=y*w+x;
   if(!sea[k]&&rgba[k*4]===16&&(x-cx)**2+(y-cy)**2<=r*r)patch.set(k,2);
  }
 }
 if(!partition){
  // Remove the 1941 inland divisions on the Zara–Spalato strip and at Cattaro.
  for(const [left,right,top,bottom] of [[640,680,132,165],[718,732,188,203]]){
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const k=y*w+x;
    if(sea[k]||rgba[k*4]!==255)continue;
    for(const d of [1,w,w+1,w-1]){
     const land=j=>rgba[j*4]===16;
     if((land(k-d)||land(k-2*d))&&(land(k+d)||land(k+2*d))){
      patch.set(k,16);break;
     }
    }
   }
  }
  for(const [x,y] of [[675,160],[725,189],[727,190]]){
   for(let j=y-1;j<=y+1;j++)for(let i=x-1;i<=x+1;i++){
    const k=j*w+i;
    if(!sea[k]&&rgba[k*4]===255)patch.set(k,16);
   }
  }
  enclave(645,144,5); // Zara
  enclave(683,187,2); // Lagosta
 }else{
  // Preserve the original white province outlines and close the inland edge
  // near Spalato and the Bocche di Cattaro. Ragusa remains outside.
  // Merge the old edge into the enlarged district before tracing its boundary.
  for(const [left,right,top,bottom] of [[671,679,158,161],[675,679,162,165],[722,731,190,198]]){
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const k=y*w+x;
    if(!sea[k]&&rgba[k*4]===255)patch.set(k,16);
   }
  }
  for(const path of [[[672,156],[677,159],[680,163],[683,164],[686,168]],[[720,190],[724,188],[730,190],[734,194],[733,200],[731,202]]]){
   border(patch,sea,path);
  }
 }
 enclave(628,105,3); // Fiume
 // Pelagosa is smaller than the raster resolution. Symbol only, no sea-mask change.
 for(const x of [661,662,663])patch.set(198*w+x,2);
 return patch;
}
