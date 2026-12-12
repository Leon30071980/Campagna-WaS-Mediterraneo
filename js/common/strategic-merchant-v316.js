export const MERCHANT_PROTOCOL='source-105-v1';
export function merchantUsage(forces,routes){
 const byRoute=new Map(routes.map(r=>[JSON.stringify([r.origin,r.destination]),r])),pools=new Map(),issues=[];
 for(const r of routes){if(!pools.has(r.pool))pools.set(r.pool,{id:r.pool,limit:r.limit,used:0});else if(pools.get(r.pool).limit!==r.limit)throw Error('Disponibilità mercantili incoerenti');}
 for(const f of forces.filter(f=>f.mission==='convoglio')){
  const r=byRoute.get(JSON.stringify([f.portId,f.destinationId]));if(!r){issues.push(f.name+': scegliere un porto sorgente e una destinazione logistica amica');continue;}
  const p=pools.get(r.pool);p.used++;if(p.used>p.limit)issues.push('Disponibilità convogli superata: '+r.pool+' ('+p.used+'/'+p.limit+')');
 }
 return {pools:[...pools.values()],issues,available:routes.filter(r=>pools.get(r.pool).used<r.limit)};
}
export function logisticsPlan(forces,regions,hubs,side){
 const byPort=new Map(regions.flatMap(r=>(r.ports||[]).map(p=>[p,r]))),sources=new Set(hubs),counts={},items=[];
 for(const f of forces.filter(f=>f.mission==='convoglio')){
  const dest=byPort.get(f.destinationId),origin=byPort.get(f.portId);let reason='',credit=0;
  if(!dest||dest.owner!==side)reason='Destinazione non logistica o non amica';
  else if(!sources.has(f.portId))reason='Partenza non abilitata ai rifornimenti';
  else if(origin?.id===dest.id)reason='Trasporto interno allo stesso territorio';
  else{counts[dest.id]=(counts[dest.id]||0)+1;credit=1;reason='1 PRF se il convoglio arriva';}
  items.push({id:f.id,name:f.name,origin:f.portId,destination:f.destinationId,region:dest?.id,credit,reason});
 }
 return {counts,items};
}

export function convoyStatusLabel(status){return ({fallito_interdizione:'Fallito — interdizione secondaria',riuscito_non_ingaggiato:'Riuscito — fuori dalla battaglia principale',riuscito_non_avvistato:'Riuscito — non avvistato',in_attesa_battaglia:'In attesa della battaglia',riuscito_battaglia:'Riuscito — battaglia',fallito_battaglia:'Fallito — battaglia'})[status]||String(status||'').replaceAll('_',' ');}
