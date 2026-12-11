// v3.5 — historical deployment priorities, gameplay weights (not archival fleet strengths).
// All 41 ports have separate operational importance for each faction.
const AXIS=Object.freeze({
 taranto:12,'la-spezia':9,napoli:5.5,genova:3,'la-maddalena':3.5,trieste:2,pola:2.4,messina:4.5,augusta:4.5,cagliari:3.3,palermo:3.6,brindisi:2.5,venezia:1.6,navarino:1.4,pireo:2.4,suda:1.6,lero:1.8,tripoli:1.5,tobruk:.9,trapani:1.8,valona:.9,bengasi:.9,rodi:1.2,durazzo:.5,alessandria:4,gibilterra:3,malta:3.5,orano:2.3,algeri:2.5,'port-said':1.4,haifa:1.2,beirut:1,bona:1.1,bougie:.8,famagosta:.6,limassol:.6,'mersa-matruh':.4,tolone:3.3,biserta:3.6,marsiglia:2,tunisi:1.9
});
const ALLIES=Object.freeze({
 alessandria:12,gibilterra:8,malta:5.5,'port-said':2.8,haifa:1.7,beirut:1.2,limassol:.7,famagosta:.7,'mersa-matruh':.45,algeri:7.5,orano:4.5,bona:2.5,bougie:1.4,biserta:4.5,tunisi:2.5,tripoli:1.7,bengasi:1.1,tobruk:1,pireo:2,suda:2,navarino:1,lero:1,rodi:1,taranto:4,'la-spezia':4,napoli:4,genova:2,'la-maddalena':2,trieste:1.5,pola:1.5,messina:2.7,augusta:4,palermo:3.2,cagliari:2.4,brindisi:2,venezia:1.4,trapani:1.5,valona:.8,durazzo:.5,tolone:3.5,marsiglia:2.5
});
export function portImportance(p,side,turn=0){
 const w=(side==='axis'?AXIS:side==='allies'?ALLIES:{})[p?.id]??0;
 if(p?.owner!==side||!w||!(Number(p.pcp)>0))return 0;
 let factor=1;
 // Shift operational centre west as new Allied bases become available; ownership is server-authoritative.
 if(side==='allies'&&turn>=7){
  if(p.id==='alessandria')factor=.72;
  if(p.id==='algeri')factor=1.45;
  if(p.id==='orano')factor=1.18;
  if(p.id==='malta')factor=turn>=8?1.25:1.1;
  if(p.id==='biserta'&&turn>=8)factor=1.35;
 }
 if(side==='allies'&&p.id==='malta'&&turn===5)factor=.55;
 // In 1943 the main Italian battle fleet was concentrated increasingly in the north.
 if(side==='axis'&&turn>=8){
  if(p.id==='la-spezia')factor=1.3;
  if(p.id==='taranto')factor=.9;
 }
 return w*factor;
}
export function deploymentStrength(unit,logistics){
 const pt=Number(unit?.pt);return Number.isFinite(pt)&&pt>0?pt:Math.max(1,Number(logistics?.pcp)||1)*4;
}
export function portClassAffinity(p,unit,side,turn=0){
 const t=String(unit?.tipo||'').trim().toUpperCase();
 const capital=['BB','BB2','BC','CV','CVL'].includes(t),sub=['SUB','SS'].includes(t),heavy=capital||t==='CA';
 if(side==='allies'&&p.id==='malta')return capital?.16:t==='CA'?.55:sub?1.5:turn>=8?1.15:1;
 if(side==='axis'&&capital&&['taranto','la-spezia'].includes(p.id))return 1.65;
 if(side==='allies'&&capital&&['alessandria','gibilterra','algeri'].includes(p.id))return 1.5;
 if(heavy&&['port-said','la-maddalena','trieste','genova'].includes(p.id))return .55;
 if(sub&&['lero','cagliari','pola','brindisi','augusta','malta','gibilterra'].includes(p.id))return 1.3;
 return 1;
}
// Choose the lowest weighted projected strength. Existing units count in the load.
// Randomness is a small tie-breaker, not a uniform draw across ports.
export function chooseDeploymentPort(ports,unit,{side,turn=0,loads,logistics,random=Math.random}){
 const value=deploymentStrength(unit,logistics);let best=null,score=Infinity;
 for(const p of ports){
  const weight=portImportance(p,side,turn)*portClassAffinity(p,unit,side,turn);
  if(!(weight>0))continue;
  const load=Math.max(0,Number(loads.get(p.id))||0);
  const jitter=1+(Math.max(0,Math.min(1,Number(random())||0))-.5)*.12;
  const s=(load+value*.65)/weight*jitter;
  if(s<score){score=s;best=p}
 }
 return best;
}
