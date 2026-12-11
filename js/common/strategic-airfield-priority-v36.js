// v3.6 — historical role-inspired gameplay coefficients, not OOB counts.
// [Axis, Allies]. Ownership, activation, capacity and range remain authoritative constraints.
export const AIRFIELD_PRIORITIES=Object.freeze({
 'gibraltar-north-front':[4,8],'oran-la-senia':[3,6.5],'algiers-maison-blanche':[4,9],'bone-les-salines':[2.5,6],
 grosseto:[4,3],'naples-capodichino':[5,5],'cagliari-elmas':[7,5],'palermo-boccadifalco':[6,6],
 'catania-gerbini':[12,9],comiso:[9,8],castelvetrano:[8,7],
 'malta-luqa':[6,12],'malta-hal-far':[5,10],'malta-ta-qali':[5,9],
 'tunis-el-aouina':[5,7],'bizerte-sidi-ahmed':[4,5],
 'tripoli-castel-benito':[7,4],'benghazi-benina':[7,4.5],'tobruk-el-adem':[4,4],
 'taranto-grottaglie':[6,4],'brindisi-campo-casale':[4.5,4],tirana:[2,2],
 'athens-eleusis':[5,4],'crete-maleme':[4,4],'rhodes-maritsa':[3.5,2.5],
 'alexandria-aboukir':[5,11],'mersa-matruh-airfield':[4,7],nicosia:[3,4],lydda:[3,5],
 'idro-cadimare':[5,3],'idro-orbetello':[4,3],'idro-nisida':[4,4],'idro-elmas':[8,5],
 'idro-olbia':[3.5,3],'idro-marsala':[8,5],'idro-augusta':[10,6],'idro-siracusa':[5,4],
 'idro-taranto':[7,4],'idro-brindisi':[6,4],'idro-lero':[6,3],'idro-bengasi':[3.5,3],
 'idro-menelao':[3,3],'idro-gibilterra':[4,9],'idro-kalafrana':[4,8],'idro-aboukir':[5,10],
 'idro-suda':[4,4],'idro-berre':[3,4],'idro-saint-mandrier':[3,4],'idro-arzew':[4,6],'idro-karouba':[5,7]
});
const SICILY=new Set(['catania-gerbini','comiso','castelvetrano','palermo-boccadifalco','idro-marsala','idro-augusta','idro-siracusa']);
const TUNISIA=new Set(['tunis-el-aouina','bizerte-sidi-ahmed','idro-karouba']);
const WEST_ALLIED=new Set(['algiers-maison-blanche','oran-la-senia','bone-les-salines','idro-arzew']);
const DESERT=new Set(['tripoli-castel-benito','benghazi-benina','tobruk-el-adem','mersa-matruh-airfield','idro-bengasi','idro-menelao']);
export function airfieldImportance(f,side,turn=0){
 if(!f||f.owner!==side||!['axis','allies'].includes(side)||!(Number(f.slots)>0))return 0;
 const w=AIRFIELD_PRIORITIES[f.id]?.[side==='axis'?0:1]??2;
 let factor=1;
 if(side==='axis'){
  if(SICILY.has(f.id)&&turn>=1&&turn<=8)factor=1.18;
  if(DESERT.has(f.id)&&turn>=2&&turn<=6)factor=1.15;
  if(TUNISIA.has(f.id)&&turn>=7)factor=1.45;
 }else{
  if(f.id.startsWith('malta-')||f.id==='idro-kalafrana')factor=turn>=5?1.2:1;
  if(WEST_ALLIED.has(f.id)&&turn>=7)factor=1.4;
  if(TUNISIA.has(f.id)&&turn>=8)factor=1.4;
  if(SICILY.has(f.id)&&turn>=9)factor=1.35;
  if(f.id==='alexandria-aboukir'||f.id==='idro-aboukir')factor=turn>=7?.8:1;
  if(f.id==='mersa-matruh-airfield'&&turn>=7)factor=.8;
 }
 return w*factor;
}
export function airDeploymentStrength(u){
 const pt=Number(u?.pt);return Number.isFinite(pt)&&pt>0?pt:8;
}
export function airfieldRoleAffinity(f,u,side,turn=0){
 const t=String(u?.tipo||'').trim().toUpperCase(),fighter=['F','FB'].includes(t),bomber=['B','DB','HB','TB'].includes(t),heavy=['B','HB'].includes(t),patrol=['PB','R'].includes(t);
 if(f.id.startsWith('idro-'))return 1;
 if(side==='allies'){
  if(f.id==='malta-ta-qali')return fighter?2.3:heavy?.22:.65;
  if(f.id==='malta-hal-far')return fighter||t==='TB'||t==='DB'?1.65:heavy?.35:1;
  if(f.id==='malta-luqa')return bomber?1.65:patrol?1.35:1;
  if(f.id==='gibraltar-north-front'||f.id==='alexandria-aboukir')return patrol||t==='TB'?1.45:1;
  if(f.id==='mersa-matruh-airfield')return fighter||t==='DB'?1.45:1;
 }
 if(side==='axis'){
  if(['comiso','castelvetrano'].includes(f.id))return bomber?1.45:1;
  if(f.id==='catania-gerbini')return fighter||bomber?1.2:1;
  if(['cagliari-elmas','taranto-grottaglie'].includes(f.id))return t==='TB'||patrol?1.55:1;
 }
 return 1;
}
// Evaluate eligible base/model pairs only. Existing strength and repeat occupancy reduce score.
// Randomness retains variation; no change to eligibility or existing assignments.
export function chooseAirDeployment(fields,models,{side,turn=0,loads,counts,free,remaining,reachable,random=Math.random}){
 let best=null,high=-Infinity;
 for(const f of fields){
  const importance=airfieldImportance(f,side,turn);
  if(!importance||free(f)<=0)continue;
  const load=Math.max(0,Number(loads.get(f.id))||0);
  for(const u of models){
   if(remaining(u)<=0||!reachable(u,f))continue;
   const strength=airDeploymentStrength(u),repeat=counts.get(f.id)?.get(u.nome)||0;
   const jitter=1+(Math.max(0,Math.min(1,Number(random())||0))-.5)*.12;
   const score=importance*airfieldRoleAffinity(f,u,side,turn)*strength/(12+load)/(1+repeat*.18)*jitter;
   if(score>high){high=score;best={field:f,unit:u}}
  }
 }
 return best;
}
