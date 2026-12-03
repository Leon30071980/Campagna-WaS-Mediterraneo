// v2.24: maritime cartography with counter obstacles. No changes to strategic rules.
import {MAP_SECTORS,pointInSector} from './strategic-map-v268.js';
import {MAP_SECTORS as ORIGINAL_SECTORS} from './strategic-map-v234.js';
const STEP=4,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// v2.44 — Messina is narrower than one raster grid cell and closed in the
// source at its northern mouth. A calibrated marine passage connects the
// two navigable grid nodes without changing the displayed land or rules.
export const MESSINA_PASSAGE=Object.freeze([[650,334],[652,336],[651,339],[651,343],[650,346],[650,350]].map(Object.freeze));
const messinaPair=(a,b)=>(a==='tirreno'&&b==='ionio')||(a==='ionio'&&b==='tirreno');
const requiresMessina=seq=>seq.some((z,i)=>i>0&&messinaPair(seq[i-1],z));
const pointKey=p=>p.join(',');
const zoneIds=Object.keys(MAP_SECTORS);
export function visualZone(p){return zoneIds.find(z=>pointInSector(p,MAP_SECTORS[z]))||null}
// Liang–Barsky segment/rectangle intersection; touching a padded obstacle also counts.
export function segmentHitsBox(a,b,box,pad=0){
 const min=[box.x-pad,box.y-pad],max=[box.x+box.w+pad,box.y+box.h+pad];let lo=0,hi=1;
 for(let k=0;k<2;k++){const d=b[k]-a[k];if(Math.abs(d)<1e-9){if(a[k]<min[k]||a[k]>max[k])return false;continue}
 let l=(min[k]-a[k])/d,h=(max[k]-a[k])/d;if(l>h)[l,h]=[h,l];lo=Math.max(lo,l);hi=Math.min(hi,h);if(lo>hi)return false}
 return true;
}
export function createSeaRouter(mask,W,H){
 if(!mask||mask.length!==W*H)throw Error('Carta marina non disponibile');
 const nx=Math.ceil(W/STEP),ny=Math.ceil(H/STEP),N=nx*ny;
 const pts=Array.from({length:N},(_,i)=>[(i%nx)*STEP+2,Math.floor(i/nx)*STEP+2]);
 const wet=p=>{const x=Math.round(p[0]),y=Math.round(p[1]);return x>=0&&x<W&&y>=0&&y<H&&mask[y*W+x]===1};
 const zones=pts.map(p=>wet(p)?visualZone(p):null);
 const originalIds=Object.keys(ORIGINAL_SECTORS),originalZones=pts.map((p,i)=>zones[i]?originalIds.find(z=>pointInSector(p,ORIGINAL_SECTORS[z])):null);
 const lineWet=(a,b)=>{const n=Math.max(1,Math.ceil(dist(a,b)*2));for(let i=0;i<=n;i++)if(!wet([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]))return false;return true};
 const edges=pts.map((p,i)=>{if(!zones[i])return [];const x=i%nx,y=Math.floor(i/nx),out=[];for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||xx>=nx||yy<0||yy>=ny)continue;const j=yy*nx+xx;if(zones[j]&&!messinaPair(originalZones[i],originalZones[j])&&lineWet(p,pts[j]))out.push([j,Math.hypot(dx,dy)*STEP])}return out});
 const passages=new Map(),fixedPassagePoints=new Set();
 if(W===1305&&H===731){
 const gridId=p=>Math.floor(p[1]/STEP)*nx+Math.floor(p[0]/STEP);
 const a=gridId(MESSINA_PASSAGE[0]),b=gridId(MESSINA_PASSAGE.at(-1));
 if(zones[a]==='tirreno'&&zones[b]==='ionio'&&edges[a].length&&edges[b].length){
 const length=MESSINA_PASSAGE.slice(1).reduce((n,p,i)=>n+dist(MESSINA_PASSAGE[i],p),0);
 edges[a].push([b,length]);edges[b].push([a,length]);
 passages.set(a+':'+b,MESSINA_PASSAGE);passages.set(b+':'+a,[...MESSINA_PASSAGE].reverse());
 for(const p of MESSINA_PASSAGE)fixedPassagePoints.add(pointKey(p));
 }
 }
 const ids=zones.map((z,i)=>z&&edges[i].length?i:-1).filter(i=>i>=0);
 const nearest=(p,zone=null)=>{let best=-1,d=Infinity;for(const i of ids){if(zone&&zones[i]!==zone)continue;const q=dist(p,pts[i]);if(q<d){best=i;d=q}}if(best<0||d>42)throw Error('Nessun punto di mare vicino a '+p.join(','));return best};
 const snapPort=(p,z)=>{try{return nearest(p,z)}catch{return nearest(p)}};
 const blocked=(a,b,boxes)=>boxes.some(q=>segmentHitsBox(a,b,q,4));
 const edgeBlocked=(i,j,boxes)=>{const path=passages.get(i+':'+j)||[pts[i],pts[j]];return path.slice(1).some((p,k)=>blocked(path[k],p,boxes))};
 const expand=indices=>{if(!indices.length)return [];const out=[pts[indices[0]]];for(let k=1;k<indices.length;k++){const path=passages.get(indices[k-1]+':'+indices[k]);out.push(...(path?path.slice(1):[pts[indices[k]]]))}return out};
 function find(a,b,allowed=[],occupied=null,boxes=[]){
 if(a===b)return [a];
 const permitted=new Set(allowed),cost=new Float64Array(N).fill(Infinity),prev=new Int32Array(N).fill(-1),heap=[];
 function push(i,f){let k=heap.length;heap.push([i,f]);while(k){let j=(k-1)>>1;if(heap[j][1]<=f)break;heap[k]=heap[j];k=j;heap[k]=[i,f]}}
 function pop(){const top=heap[0],tail=heap.pop();if(heap.length){let k=0;heap[0]=tail;for(;;){let j=k*2+1;if(j>=heap.length)break;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++;if(heap[k][1]<=heap[j][1])break;[heap[k],heap[j]]=[heap[j],heap[k]];k=j}}return top}
 cost[a]=0;push(a,dist(pts[a],pts[b]));
 while(heap.length){const [i,f]=pop();if(f>cost[i]+dist(pts[i],pts[b])+1e-6)continue;if(i===b){const out=[];for(let j=b;j>=0;j=prev[j])out.push(j);return out.reverse()}
 for(const [j,l]of edges[i]){if(edgeBlocked(i,j,boxes)||passages.has(i+':'+j)&&allowed.length&&!requiresMessina(allowed))continue;const crossing=permitted.size&&!permitted.has(zones[j])?3.5:1;const crowd=occupied?Math.min(3,occupied[j]*.35):0;const n=cost[i]+l*(crossing+crowd);if(n+1e-6<cost[j]){cost[j]=n;prev[j]=i;push(j,n+dist(pts[j],pts[b]))}}
 }throw Error('Percorso marino non disponibile');
 }
 const route=(a,b,allowed=[],occupied=null,boxes=[])=>expand(find(a,b,allowed,occupied,boxes));
 // Follow the ordered strategic sectors when possible without inventing centre waypoints.
 function orderedRoute(a,b,sequence,traffic=null,boxes=[]){
 const seq=sequence.filter((z,i,v)=>!i||z!==v[i-1]);
 if(!seq.length||zones[a]!==seq[0]||zones[b]!==seq.at(-1)){
 return {raw:route(a,b,seq,traffic,boxes),exact:false};
 }
 const total=N*seq.length,cost=new Float64Array(total).fill(Infinity),prev=new Int32Array(total).fill(-1),heap=[];
 const goal=(seq.length-1)*N+b,heuristic=i=>dist(pts[i%N],pts[b]);
 function push(i,f){let k=heap.length;heap.push([i,f]);while(k){const j=(k-1)>>1;if(heap[j][1]<=f)break;heap[k]=heap[j];k=j;heap[k]=[i,f]}}
 function pop(){const top=heap[0],tail=heap.pop();if(heap.length){let k=0;heap[0]=tail;for(;;){let j=k*2+1;if(j>=heap.length)break;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++;if(heap[k][1]<=heap[j][1])break;[heap[k],heap[j]]=[heap[j],heap[k]];k=j}}return top}
 cost[a]=0;push(a,heuristic(a));
 while(heap.length){const [state,f]=pop();if(f>cost[state]+heuristic(state)+1e-6)continue;
 if(state===goal){const out=[];for(let j=goal;j>=0;j=prev[j])out.push(j%N);return {raw:expand(out.reverse()),exact:true}}
 const stage=Math.floor(state/N),i=state%N;
 for(const [j,l]of edges[i]){if(edgeBlocked(i,j,boxes))continue;let next=stage;if(zones[j]!==seq[stage]){if(stage+1>=seq.length||zones[j]!==seq[stage+1])continue;next++}
 const s=next*N+j,n=cost[state]+l*(1+(traffic?Math.min(3,traffic[j]*.35):0));if(n+1e-6<cost[s]){cost[s]=n;prev[s]=state;push(s,n+heuristic(s))}}
 }
 return {raw:route(a,b,seq,traffic,boxes),exact:false};
 }
 const simplify=(raw,boxes=[])=>{
 if(raw.length<=2)return raw.map(p=>[...p]);const out=[raw[0]];let i=0;
 function closeToLine(a,b,j,k){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;if(!l)return false;for(let n=j+1;n<k;n++){const q=raw[n],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l));if(Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy)>4.5)return false}return true}
 while(i<raw.length-1){let j=Math.min(raw.length-1,i+55);
 for(let k=i+1;k<j;k++){if(fixedPassagePoints.has(pointKey(raw[k]))){j=k;break}}
 while(j>i+1&&(!closeToLine(raw[i],raw[j],i,j)||!lineWet(raw[i],raw[j])||blocked(raw[i],raw[j],boxes)))j--;out.push(raw[j]);i=j}return out};

 const withPorts=(raw,a=null,b=null,boxes=[])=>{const out=[...(a?[a]:[]),...simplify(raw,boxes),...(b?[b]:[])].filter((p,i,arr)=>!i||dist(p,arr[i-1])>.1);if(out.slice(1).some((q,i)=>blocked(out[i],q,boxes)))throw Error('Percorso coperto da un riquadro operativo');return out};
 const zoneTrace=raw=>raw.map(visualZone).filter((z,i,a)=>z&&(i===0||z!==a[i-1]));
 const occupied=new Uint8Array(N);
 const mark=raw=>{for(const p of raw){const x=Math.floor(p[0]/STEP),y=Math.floor(p[1]/STEP);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<nx&&yy>=0&&yy<ny){let i=yy*nx+xx;occupied[i]=Math.min(12,occupied[i]+1)}}}};
 const used={};
 // Assign one distinct operational station per formation, favouring the real base, open water and separation.
 function station(zone,start,blocked=[]){
 const taken=used[zone]??(used[zone]=[]);let best=-1,score=Infinity;
 for(const i of ids){if(zones[i]!==zone)continue;const p=pts[i],d=dist(p,start);if(d<32||taken.some(q=>dist(p,q)<30)||blocked.some(q=>dist(p,q)<24))continue;
 if(![[12,0],[-12,0],[0,12],[0,-12],[8,8],[-8,-8],[8,-8],[-8,8]].every(([dx,dy])=>wet([p[0]+dx,p[1]+dy])&&visualZone([p[0]+dx,p[1]+dy])===zone))continue;
 const s=d+Math.max(0,55-d)*2;if(s<score){score=s;best=i}
 }
 if(best<0){for(const i of ids){if(zones[i]!==zone||taken.some(q=>dist(pts[i],q)<12))continue;const d=dist(pts[i],start);if(d<16)continue;if(d<score){score=d;best=i}}}
 if(best<0)throw Error('Nessun punto operativo distinto in '+zone);
 taken.push(pts[best]);return best;
 }
 const reset=()=>{occupied.fill(0);for(const k of Object.keys(used))delete used[k]};
 return {pts,zones,wet,lineWet,snapPort,nearest,route,orderedRoute,simplify,withPorts,zoneTrace,station,occupied,mark,reset};
}
// Sector occurrences are indexed: e.g. Egeo > Levante > Egeo has two distinct Egeo segments.
export function escortSection(raw,sectors,first,last){
 if(!Number.isInteger(first)||!Number.isInteger(last)||first<0||last<first||last>=sectors.length||!raw.length)throw Error('Tratto scorta non valido');
 const runs=[];for(let i=0;i<raw.length;i++){const z=visualZone(raw[i]);if(!z)continue;if(runs.at(-1)?.zone===z)runs.at(-1).end=i;else runs.push({zone:z,start:i,end:i})}
 if(runs.length===sectors.length&&runs.every((r,i)=>r.zone===sectors[i])){
  const a=first===0?0:runs[first].start,b=last===sectors.length-1?raw.length-1:runs[last].end;
  return {a,b,raw:raw.slice(a,b+1)};
 }
 if(new Set(sectors).size!==sectors.length)throw Error('Percorrenza ripetuta non rappresentabile esattamente');
 const a=first===0?0:raw.findIndex(p=>visualZone(p)===sectors[first]),b=last===sectors.length-1?raw.length-1:raw.findLastIndex(p=>visualZone(p)===sectors[last]);
 if(a<0||b<a)throw Error('Tratto scorta non rappresentabile sulla carta');
 return {a,b,raw:raw.slice(a,b+1)};
}
