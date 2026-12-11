export const LOGISTICS_PROTOCOL='supply-103-v1';
export function logisticsPlan(forces,regions,hubs,side){
 const byPort=new Map(regions.flatMap(r=>(r.ports||[]).map(p=>[p,r]))),sources=new Set(hubs),seen=new Set(),counts={},items=[];
 for(const f of forces.filter(f=>f.mission==='convoglio').sort((a,b)=>String(a.id).localeCompare(String(b.id)))){
  const dest=byPort.get(f.destinationId),origin=byPort.get(f.portId),key=f.portId+'|'+dest?.id;
  let reason='',credit=0;
  if(!dest||dest.owner!==side)reason='Destinazione non logistica o non amica';
  else if(!sources.has(f.portId))reason='Partenza non abilitata ai rifornimenti';
  else if(origin?.id===dest.id)reason='Trasporto interno allo stesso territorio';
  else if(seen.has(key))reason='Consegna già prevista dalla stessa origine';
  else{seen.add(key);counts[dest.id]=(counts[dest.id]||0)+1;credit=1;reason='1 PRF se almeno un convoglio della rotta arriva';}
  items.push({id:f.id,name:f.name,origin:f.portId,destination:f.destinationId,region:dest?.id,credit,reason});
 }
 return {counts,items};
}
export function islandTerritoryMask(rgba,w,h){
 if(rgba.length!==w*h*4||w!==1305||h!==731)throw Error('Dimensione maschera isole non valida');
 const out=new Uint8Array(w*h),queue=new Int32Array(w*h);
 for(const [code,x,y,minX,maxX,minY,maxY] of [[1,610,358,550,660,325,402],[2,480,275,445,522,225,320]]){
  const seed=y*w+x;if(rgba[seed*4]!==2)throw Error('Seme cartografico isola non valido');
  let head=0,tail=0;out[seed]=code;queue[tail++]=seed;
  while(head<tail){const k=queue[head++],px=k%w,py=Math.floor(k/w);
   for(const [nx,ny] of [[px-1,py],[px+1,py],[px,py-1],[px,py+1]]){
    if(nx<minX||nx>maxX||ny<minY||ny>maxY)continue;const n=ny*w+nx;if(!out[n]&&rgba[n*4]===2){out[n]=code;queue[tail++]=n;}
   }
  }
  if(tail<100||tail>8000)throw Error('Superficie cartografica isola inattesa');
 }
 return out;
}
