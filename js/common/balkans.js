// Strategic boundaries on the 1305 x 731 reference map. Only the display copy
// changes. The source raster already depicts the partition of spring 1941.
import {pointInSector} from './strategic-map-v234.js?v=3.37';
export function balkans1940(rgba,sea){
 const w=1305,patch=new Map();
 // White pixels also encode old political boundaries. Fill only inland seams.
 function area(code,poly,inland=false){
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),right=Math.max(...xs),bottom=Math.max(...ys);
  for(let y=Math.min(...ys);y<=bottom;y++)for(let x=Math.min(...xs);x<=right;x++){
   const k=y*w+x;
   if(!sea[k]&&(inland||rgba[4*k]!==255)&&pointInSector([x+.5,y+.5],poly))patch.set(k,code);
  }
 }
 function border(points){
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[u,v]=points[i],n=Math.max(Math.abs(u-x),Math.abs(v-y));
   for(let j=0;j<=n;j++){
    const k=Math.round(y+(v-y)*j/n)*w+Math.round(x+(u-x)*j/n);
    if(!sea[k])patch.set(k,255);
   }
  }
 }
 const albania=[[740,207],[745,198],[749,195],[749,188],[755,186],[764,197],[766,206],[771,211],[770,222],[776,231],[780,240],[787,245]];
 const macedonia=[[787,245],[795,244],[801,240],[811,240],[819,235],[828,235],[835,231]];
 const bulgaria=[[816,154],[822,166],[815,173],[821,181],[830,187],[826,194],[829,204],[826,212],[835,223],[835,231]];
 const thrace=[[835,231],[843,233],[850,229],[859,229],[870,224],[881,228],[889,228],[898,224],[899,218],[908,217],[914,213]];
 // Reunite Serbia, Montenegro, Kosovo and the Vardar region.
 area(16,[[684,110],[735,98],[766,101],[796,109],[798,127],[814,139],...bulgaria,...macedonia.slice().reverse(),...albania.slice().reverse().slice(1,-1),[740,192],[724,183],[706,166]],true);
 area(16,[[733,190],[754,178],[779,207],[787,245],...albania.slice().reverse()],false);
 // Restore the northern frontier with Hungary and Romania.
 const north=[[718,88],[728,83],[734,86],[750,76],[758,75],[769,78],[782,78],[789,83],[796,96],[793,101],[800,106],[791,114],[803,122],[810,120],[817,126]];
 area(16,[...north,[807,135],[780,128],[729,115]],true);
 area(2,[...albania,[781,256],[764,249],[754,218],[750,212]],true);
 area(2,[[740,207],[745,198],[749,195],[755,202],[754,218],[740,210]]);
 // Northern Greece, including the Chalkidiki peninsulas and Western Thrace.
 area(13,[...macedonia,...thrace.slice(1),[909,230],[913,237],[884,279],[833,279],[800,252]]);
 area(13,[...macedonia,...thrace.slice(1),[908,225],[899,234],[869,235],[854,240],[834,246],[819,245],[809,247],[797,253],[787,256]],true);
 area(13,[[831,240],[850,241],[860,256],[845,269],[831,255]],true);
 area(13,[[797,251],[811,257],[824,268],[837,265],[834,276],[812,284],[793,264]],true);
 area(13,[[797,251],[801,260],[793,268],[784,282],[777,276],[769,274],[755,292],[770,310],[800,294],[815,265]]);
 area(13,[[780,276],[789,265],[798,255],[804,263],[784,286]],true);
 area(13,[[764,290],[777,282],[790,275],[782,292],[765,302]]);
 area(13,[[777,282],[784,277],[792,276],[781,290]],true);
 area(2,[[778,236],[787,245],[798,256],[791,264],[779,256]],true);
 area(13,[[772,275],[782,275],[781,289],[774,297],[768,297],[769,289]],true);
 area(2,[[786,245],[797,256],[791,260],[783,252]],true);
 border([[787,245],[788,252],[797,256],[793,264],[784,277],[776,274],[765,284],[759,285]]);
 border(north);border(albania);border(macedonia);border(bulgaria);border(thrace);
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
  for(const [x,y] of [[675,160],[722,184],[725,189],[727,190]]){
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
  for(const [left,right,top,bottom] of [[671,679,158,161],[675,679,162,165],[723,731,191,198]]){
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const k=y*w+x;
    if(!sea[k]&&rgba[k*4]===255)patch.set(k,2);
   }
  }
  for(const path of [[[672,156],[677,159],[680,163],[683,164],[686,168]],[[720,190],[724,188],[730,190],[734,194],[733,200],[731,202]]]){
   for(let j=1;j<path.length;j++){
    const [x,y]=path[j-1],[u,v]=path[j],n=Math.max(Math.abs(u-x),Math.abs(v-y));
    for(let i=0;i<=n;i++){
     const k=Math.round(y+(v-y)*i/n)*w+Math.round(x+(u-x)*i/n);
     if(!sea[k])patch.set(k,255);
    }
   }
  }
 }
 enclave(628,105,3); // Fiume
 // Pelagosa is smaller than the raster resolution. Symbol only, no sea-mask change.
 for(const x of [661,662,663])patch.set(198*w+x,2);
 return patch;
}
