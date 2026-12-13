// v3.21 — one seasonal submission per faction, containing separate tactical results.
export const BATTLE_BUNDLE_PROTOCOL='amphibious-battles-108-v1';
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const keys=(a,b)=>Object.keys(a).sort().join('\u0000')===b.slice().sort().join('\u0000');
export function troopTransportIds(landing){
 if(!landing||typeof landing.id!=='string'||!landing.id||!Number.isInteger(landing.transports)||landing.transports<1||landing.transports>3)throw Error('Gruppo anfibio non valido');
 return Array.from({length:landing.transports},(_,i)=>landing.id+':TR-A:'+(i+1));
}
export function ownBattleRoster(b,side,convoys=[]){
 if(!['axis','allies'].includes(side)||!b?.id)throw Error('Battaglia non valida');
 const ships=(b[side+'Forces']||[]).flatMap(f=>f.shipIds),wings=(b[side+'Wings']||[]).map(w=>w.id),cargo=convoys.filter(c=>c.side===side&&c.battleId===b.id&&c.status==='in_attesa_battaglia').map(c=>c.forceId),transports=(b.landings||[]).filter(l=>l.side===side).flatMap(troopTransportIds);
 for(const a of [ships,wings,cargo,transports])if(a.some(x=>typeof x!=='string'||!x)||new Set(a).size!==a.length)throw Error('Unità duplicata o non valida');
 return {ships,wings,cargo,transports};
}
export function validateBattleBundle(battles,side,convoys,submission){
 if(!Array.isArray(battles)||battles.length<1||battles.length>3||new Set(battles.map(b=>b.id)).size!==battles.length||!obj(submission)||!keys(submission,['battles'])||!obj(submission.battles)||!keys(submission.battles,battles.map(b=>b.id)))throw Error('Esiti battaglie incompleti o non validi');
 const hits=Object.create(null),cargo=Object.create(null),airLosses=[],transportResults=Object.create(null),seen={ships:new Set(),wings:new Set(),cargo:new Set(),transports:new Set()};
 for(const b of battles){
  const r=submission.battles[b.id],roster=ownBattleRoster(b,side,convoys);
  for(const [k,a] of Object.entries(roster))for(const id of a){if(seen[k].has(id))throw Error('Unità in più battaglie: '+id);seen[k].add(id);}
  if(!obj(r)||!keys(r,['hits','convoys','airLosses','transports'])||!obj(r.hits)||!obj(r.convoys)||!Array.isArray(r.airLosses)||!obj(r.transports)||!keys(r.convoys,roster.cargo)||!keys(r.transports,roster.transports))throw Error('Esito incompleto: '+b.id);
  for(const [n,h] of Object.entries(r.hits)){const remaining=b[side+'ShipHull']?.[n]?.remainingHull;if(!roster.ships.includes(n)||!Number.isInteger(remaining)||remaining<1||remaining>8||!Number.isInteger(h)||h<1||h>remaining)throw Error('Hull non validi: '+n);hits[n]=h;}
  if(new Set(r.airLosses).size!==r.airLosses.length||r.airLosses.some(id=>!roster.wings.includes(id)))throw Error('Stormo non valido');
  airLosses.push(...r.airLosses);
  for(const [id,v] of Object.entries(r.convoys)){if(typeof v!=='boolean')throw Error('Esito convoglio non valido');cargo[id]=v;}
  for(const [id,v] of Object.entries(r.transports)){if(!obj(v)||!keys(v,['hull','reached'])||!Number.isInteger(v.hull)||v.hull<0||v.hull>3||typeof v.reached!=='boolean')throw Error('Esito TR-A non valido');transportResults[id]={hull:v.hull,reached:v.reached};}
 }
 return {hits,convoys:cargo,airLosses:airLosses.sort(),transportResults,battles:submission.battles};
}
