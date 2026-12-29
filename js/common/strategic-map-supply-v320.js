// v3.20 — private map logistics overlay, read-only.
export const SUPPLY_STATES=Object.freeze([{name:'Rifornito',color:'#2cc45e'},{name:'In difficoltà',color:'#f5c542'},{name:'Critico',color:'#ed4b4b'}]);
export function mapSupplyData(ports,regions,routes,forces,side,plan){
 const own=new Set(ports.filter(p=>p.owner===side).map(p=>p.id)),byPort=new Map(),routeKeys=new Set(),sources=new Map(),pools=new Map();
 for(const r of routes||[]){if(!own.has(r.origin)||!own.has(r.destination)||!Number.isFinite(Number(r.limit)))continue;routeKeys.add(JSON.stringify([r.origin,r.destination]));if(!pools.has(r.pool))pools.set(r.pool,{limit:Number(r.limit),used:0});sources.set(r.origin,r.pool);}
 for(const f of forces||[]){if(f.mission!=='convoglio'||!routeKeys.has(JSON.stringify([f.portId,f.destinationId])))continue;const p=pools.get(sources.get(f.portId));if(p)p.used++;}
 const portIncoming=new Map(),regionIncoming=new Map();
 for(const r of plan?.items||[]){if(r.credit!==1||!own.has(r.destination)||!routeKeys.has(JSON.stringify([r.origin,r.destination])))continue;portIncoming.set(r.destination,(portIncoming.get(r.destination)||0)+1);regionIncoming.set(r.region,(regionIncoming.get(r.region)||0)+1);}
 for(const p of ports){if(!own.has(p.id))continue;const r=(regions||[]).find(r=>r.owner===side&&(r.ports||[]).includes(p.id));const pool=pools.get(sources.get(p.id));
 const source=pool?{limit:pool.limit,used:pool.used,left:Math.max(0,pool.limit-pool.used)}:null;
 let territory=null;if(r&&[r.stock,r.max,r.need,r.shortages,r.capacity].every(v=>v!==null&&v!==undefined&&Number.isFinite(Number(v)))){const shortages=Math.max(0,Number(r.shortages)),level=Math.min(2,Math.floor(shortages));territory={redSea:!!r.redSea,territoryName:r.name,stock:Number(r.stock),max:Number(r.max),need:Number(r.need),shortages,capacity:Number(r.capacity),level,...SUPPLY_STATES[level],incoming:regionIncoming.get(r.id)||0,portIncoming:portIncoming.get(p.id)||0};}
 if(territory||source)byPort.set(p.id,{territory,source});}
 return byPort;
}
export function supplyLines(data){if(!data)return [];const t=data.territory,s=data.source,lines=[];
 if(t?.redSea)lines.push(t.territoryName+' · Rifornimento dal Mar Rosso','Nessun convoglio richiesto · capacità 100%');
 else if(t)lines.push(t.territoryName+' · '+t.name,'Scorte: '+t.stock+' / '+t.max+' PRF · fabbisogno '+t.need,'Arrivi previsti: '+t.portIncoming+' PRF al porto · '+t.incoming+' al territorio','Carenze consecutive: '+t.shortages+' · capacità '+t.capacity+'%');
 if(s)lines.push('Porto sorgente · '+s.left+' / '+s.limit+' trasporti residui');return lines;
}
