// SQL 115 adds two territories without adding naval routes or ports.
export function easternFront(regions){
 if(!Array.isArray(regions)||regions.length!==17)return false;
 const entries=new Map(regions.map(r=>[r.id,r.ports]));
 return entries.size===17&&[['egypt','alessandria'],['portsaid','port-said'],['palestine','haifa']]
  .every(([region,port])=>entries.get(region)?.length===1&&entries.get(region)[0]===port);
}

export function invasionBlock(regions,id,side){
 const owner=key=>regions.find(r=>r.id===key)?.owner;
 if(id==='algeria')return 'Algeria esclusa dalle conquiste';
 if(id==='albania'&&side==='allies'&&owner('greece')==='axis')return 'Albania protetta dalla Grecia continentale dell’Asse';
 if(side==='axis'){
  if(id==='portsaid'&&owner('egypt')!=='axis')return 'Occorre controllare Alessandria';
  if(id==='palestine'&&owner('portsaid')!=='axis')return 'Occorre controllare Port Said';
  if(id==='egypt'&&regions.find(r=>r.id===id)?.ports?.includes('port-said'))return 'Attacco al settore unificato sospeso fino a SQL 115';
 }
 return '';
}
export function eligibleRegions(regions,side){
 return regions.map(r=>{
  const reason=invasionBlock(regions,r.id,side);
  return {...r,blockedReason:reason,amphibiousOpportunity:!!r.amphibiousOpportunity&&!reason&&r.owner!==side&&['axis','allies'].includes(r.owner)};
 });
}

// These regions share numeric codes with unrelated land on the source map.
// Compute display codes once, after sea and island masks have been extracted.
export function territoryDisplayCodes(source,w,h){
 if(w!==1305||h!==731||source.length!==w*h)throw Error('Dimensione del raster strategico non valida');
 const out=source.slice();
 function component(x,y,from,to){
  const first=y*w+x;
  if(out[first]!==from)throw Error('Riferimento cartografico non valido');
  const queue=[first];out[first]=to;
  for(let i=0;i<queue.length;i++){
   const k=queue[i];
   for(const n of [k-w,k+w,k-1,k+1]){
    if(out[n]!==from||Math.abs(n%w-k%w)>1)continue;
    out[n]=to;queue.push(n);
   }
  }
 }
 // Only French Morocco follows Torch. Leave the northern strip and islets neutral.
 component(125,420,6,24);
 component(755,240,2,25); // Albania, separate from mainland Italy
 component(1195,464,19,26); // Palestine, west of the Jordan
 component(1184,572,19,27); // Sinai belongs to the Port Said sector
 // Approximate Delta boundary, ending at the Gulf of Suez.
 for(let y=520;y<582;y++){
  const split=1095+Math.round(.86*(y-524));
  for(let x=split-1;x<1160;x++){
   const k=y*w+x;
   if(source[k]===12)out[k]=x<=split+1?255:27;
  }
 }
 return out;
}
