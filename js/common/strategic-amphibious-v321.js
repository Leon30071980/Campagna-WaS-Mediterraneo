// v3.21 candidate — pure rules, no campaign mutations.
export const AMPHIBIOUS_FOUNDATION_PROTOCOL='amphibious-foundation-108-v1';
export const LOGISTICS_TERRITORY_COUNT=15;
export function amphibiousOpportunity(region,side){
 return !!region&&['axis','allies'].includes(side)&&['axis','allies'].includes(region.owner)&&region.owner!==side&&region.amphibiousOpportunity===true;
}
export function forceSuperiority(own,enemy){
 if(![own,enemy].every(x=>Number.isFinite(x)&&x>=0))throw Error('Forza non valida');
 if(own===enemy)return 0;
 if(own>=enemy*1.5)return 1;
 if(enemy>=own*1.5)return -1;
 return 0;
}
export function landingStrength(units,kind){
 if(!['naval','air'].includes(kind))throw Error('Tipo forza non valido');
 const excluded=kind==='naval'?new Set(['SUB','SS','AUX','TR']):new Set(['R']);
 return units.reduce((sum,u)=>{
  if(u.sunk||u.destroyed||u.reserve||excluded.has(String(u.type||'').toUpperCase()))return sum;
  const pt=Number(u.pt);if(!Number.isFinite(pt)||pt<0)throw Error('PT non validi');
  const ratio=kind==='naval'&&u.maxHull!=null?Number(u.remainingHull)/Number(u.maxHull):1;
  if(!Number.isFinite(ratio)||ratio<0||ratio>1)throw Error('Hull non validi');
  return sum+pt*ratio;
 },0);
}
export function landingRoll({roll,transports,critical=false,air=0,naval=0,supplied=false}){
 if(!Number.isInteger(roll)||roll<1||roll>6||!Number.isInteger(transports)||transports<0||transports>3||![-1,0,1].includes(air)||![-1,0,1].includes(naval)||typeof critical!=='boolean'||typeof supplied!=='boolean')throw Error('Parametri sbarco non validi');
 const modifier=Number(critical)+Math.max(0,transports-1)+air+naval-Number(supplied);
 return {roll,modifier,success:transports>0&&roll!==1&&(roll===6||roll+modifier>=5)};
}
export function landingOdds(input){return [1,2,3,4,5,6].filter(roll=>landingRoll({...input,roll}).success).length/6;}
export function selectAmphibiousBattle(candidates,attacks,pick){
 if(!Number.isFinite(pick)||pick<0||pick>=1)throw Error('Sorteggio non valido');
 const zones=[...new Set(candidates)].sort(),priority=[...new Set(attacks.filter(a=>a.contested&&zones.includes(a.interceptZone)).map(a=>a.interceptZone))].sort();
 const list=priority.length?priority:zones,chosen=list[Math.floor(pick*list.length)]??null;
 return {chosen,deferred:attacks.filter(a=>a.contested&&a.interceptZone!==chosen).map(a=>a.id)};
}
