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
export const AMPHIBIOUS_TERRITORIES=Object.freeze(Object.fromEntries([["malta","Malta",2,2,5,100,true],["sicily","Sicilia",2,3,5,100,true],["sardinia","Sardegna",1,2,4,50,true],["crete","Creta",1,2,4,75,true],["dodecanese","Dodecaneso",1,1,3,50,true],["cyprus","Cipro",1,1,3,50,true],["albania","Albania",1,1,3,50,false],["greece","Grecia",2,3,4,100,false],["tripoli","Tripolitania",1,2,3,50,false],["bengasi","Cirenaica",1,2,3,50,false],["tobruk","Tobruk",1,2,4,50,false],["tunisia","Tunisia",2,2,4,75,false],["algeria","Algeria",2,3,4,75,false],["mersa","Egitto occidentale",1,2,3,50,false],["egypt","Egitto orientale",2,3,5,100,false]].map(([id,name,need,minTransports,defense,points,island])=>[id,Object.freeze({id,name,need,minTransports,defense,points,island})])));
export const TROOP_TRANSPORT=Object.freeze({type:'TR-A',armor:2,vitalArmor:5,hull:3,aa:3,speed:1,gunnery:0});
export const AMPHIBIOUS_RULES=Object.freeze({maxPerSide:1,minWarships:3,maxTransports:3,tacticalTurnLimit:null,landingObjective:'reach-sector',superiorityRatio:1.5,captureSupplySeasons:1});
export function canAttackTerritory(region,side){
 return !!region&&!!AMPHIBIOUS_TERRITORIES[region.id]&&['axis','allies'].includes(side)&&['axis','allies'].includes(region.owner)&&region.owner!==side&&Number.isInteger(region.shortages)&&region.shortages>=1;
}
// Private validation. Origin capacity and range are derived from trusted server data by the future caller.
export function validateAmphibiousPlan({region,side,transports,warships,availableTransports,roundTripReachable,existingOperations=0}){
 const errors=[],rule=AMPHIBIOUS_TERRITORIES[region?.id];
 if(!canAttackTerritory(region,side))errors.push('Territorio non attaccabile');
 if(!Number.isInteger(existingOperations)||existingOperations<0||existingOperations>=AMPHIBIOUS_RULES.maxPerSide)errors.push('Una sola operazione per fazione e stagione');
 if(!rule||!Number.isInteger(transports)||transports<rule.minTransports||transports>AMPHIBIOUS_RULES.maxTransports)errors.push('Numero trasporti non valido');
 if(!Number.isInteger(availableTransports)||availableTransports<0||transports>availableTransports)errors.push('Trasporti sorgente insufficienti');
 const allowed=new Set(['BB','BB2','BC','CV','CVL','CA','CL','DD','DE','TB']);
 if(!Array.isArray(warships)||warships.length<AMPHIBIOUS_RULES.minWarships||new Set(warships.map(w=>w.id)).size!==warships.length||warships.some(w=>!w.id||!allowed.has(w.type)||w.available!==true))errors.push('Servono almeno tre navi da guerra di superficie disponibili e distinte');
 if(roundTripReachable!==true)errors.push('Autonomia A/R insufficiente');
 return errors;
}
export function amphibiousDetected({navalPatrol=false,airRecon=false}={}){return navalPatrol===true||airRecon===true;}
export function landingRoll({roll,transports,defense,critical=false,air=0,naval=0,supplied=false}){
 if(!Number.isInteger(roll)||roll<1||roll>6||!Number.isInteger(transports)||transports<0||transports>3||![3,4,5].includes(defense)||![-1,0,1].includes(air)||![-1,0,1].includes(naval)||typeof critical!=='boolean'||typeof supplied!=='boolean')throw Error('Parametri sbarco non validi');
 const modifier=Number(critical)+Math.max(0,transports-1)+air+naval-Number(supplied),threshold=defense+1;
 return {roll,modifier,threshold,success:transports>0&&roll!==1&&(roll===6||roll+modifier>=threshold)};
}
export function landingOdds(input){return [1,2,3,4,5,6].filter(roll=>landingRoll({...input,roll}).success).length/6;}
// Count only landed survivors in an intercepted operation; no interception means surviving transports reach the objective.
export function transportOutcome(transports,intercepted){
 if(!Array.isArray(transports)||transports.length<1||transports.length>3||new Set(transports.map(t=>t.id)).size!==transports.length||transports.some(t=>!t.id||!Number.isInteger(t.hull)||t.hull<0||t.hull>TROOP_TRANSPORT.hull||typeof t.reached!=='boolean'))throw Error('Esito trasporti non valido');
 return {landed:transports.filter(t=>t.hull>0&&(!intercepted||t.reached)).length,lost:transports.filter(t=>t.hull===0).length,returning:transports.filter(t=>t.hull>0).length};
}
export function amphibiousCaptureState(region,newOwner){
 const rule=AMPHIBIOUS_TERRITORIES[region?.id];
 if(!rule||!['axis','allies'].includes(newOwner)||!['axis','allies'].includes(region.owner)||region.owner===newOwner)throw Error('Conquista non valida');
 return {...region,owner:newOwner,previousOwner:region.owner,stock:rule.need,max:rule.need*3,need:rule.need,shortages:0,capacity:100,change:'Conquista anfibia'};
}
// Pure battle queue: one ordinary battle plus up to two amphibious battles.
// Participants are reserved once; same-zone events share one battle.
// A same-priority conflict across different amphibious zones is rejected rather than silently resolved.
export function planBattleQueue(ordinary,attacks){
 if(!Array.isArray(attacks)||attacks.length>2||new Set(attacks.map(a=>a.side)).size!==attacks.length||attacks.some(a=>!['axis','allies'].includes(a.side)||!a.id||!a.zone||!Array.isArray(a.units)))throw Error('Operazioni anfibie non valide');
 const byZone=new Map(),claimed=new Map();
 for(const a of attacks.filter(a=>a.intercepted)){
  if(!byZone.has(a.zone))byZone.set(a.zone,{zone:a.zone,amphibious:[],ordinary:false,units:new Set()});
  const b=byZone.get(a.zone);b.amphibious.push(a.id);
  for(const id of a.units){if(claimed.has(id)&&claimed.get(id)!==a.zone)throw Error('Unità richiesta da due battaglie anfibie: '+id);claimed.set(id,a.zone);b.units.add(id);}
 }
 if(ordinary){if(!ordinary.zone||!Array.isArray(ordinary.units))throw Error('Battaglia ordinaria non valida');if(!byZone.has(ordinary.zone))byZone.set(ordinary.zone,{zone:ordinary.zone,amphibious:[],ordinary:false,units:new Set()});const b=byZone.get(ordinary.zone);b.ordinary=true;for(const id of ordinary.units)if(!claimed.has(id)||claimed.get(id)===ordinary.zone)b.units.add(id);}
 return [...byZone.values()].map(b=>({...b,units:[...b.units]}));
}
