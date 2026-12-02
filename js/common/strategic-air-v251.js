// Mare Nostrum — candidate v2.51. Pure air-operations engine; not wired into production.
// radiusKm is a calibrated combat radius, NOT maximum ferry range. Unknown data fails closed.
export const AIR_RULES=Object.freeze({landSupportLimit:4,independentRecon:2,supportRecon:1,independentBattleD6:4,maxReconProbability:5/6});
export function airReconPoints(wings){return wings.reduce((n,w)=>n+(w.forceId||w.carrierShip?AIR_RULES.supportRecon:AIR_RULES.independentRecon),0)}
export function airReconThreshold(points){
 if(!Number.isInteger(points)||points<0)throw new RangeError('Punti ricognizione non validi');
 return points===0?7:points===1?6:points<=4?5:points<=8?4:points<=13?3:2;
}
export function airReconProbability(wings){return (7-airReconThreshold(airReconPoints(wings)))/6}
export function contactProbability(wings,patrol=false){return 1-(1-airReconProbability(wings))*(patrol?1/3:1)}
function d6(value){if(!Number.isInteger(value)||value<1||value>6)throw Error('D6 non valido');return value}
export function detects({wings,enemyShips,patrol,navalRoll,airRoll}){const n=d6(navalRoll),a=d6(airRoll);return Boolean(enemyShips)&&((patrol&&n>=3)||a>=airReconThreshold(airReconPoints(wings)))}
export function landSupportCount(wings,forceId){return wings.filter(w=>!w.carrierShip&&w.forceId===forceId).length}
export function canAddLandSupport(wings,forceId,wingId=''){return !forceId||landSupportCount(wings.filter(w=>w.id!==wingId),forceId)<AIR_RULES.landSupportLimit}
export function combatRadius(unit){const radius=unit?.airRadiusKm;return Number.isInteger(radius)&&radius>0&&radius<=6000?radius:null}
export function distanceKm(a,b){
 if(![a,b].every(v=>v&&Number.isFinite(v.lat)&&Number.isFinite(v.lon)&&Math.abs(v.lat)<=90&&Math.abs(v.lon)<=180))throw Error('Coordinate non valide');
 const rad=x=>x*Math.PI/180, dLat=rad(b.lat-a.lat),dLon=rad(b.lon-a.lon);
 const q=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;
 return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,q))));
}
export function canReachAirZone(unit,base,zone){const radius=combatRadius(unit);if(radius===null||!base||!zone)return false;try{return distanceKm(base,zone)<=radius}catch{return false}}
export function eligibleAirfields({unit,zone,fields,wings,side}){
 return fields.filter(f=>f.owner===side&&Number.isInteger(f.slots)&&f.slots>0&&canReachAirZone(unit,f,zone))
  .map(f=>({...f,used:wings.filter(w=>!w.carrierShip&&w.baseId===f.id).length,distanceKm:distanceKm(f,zone)}))
  .filter(f=>f.used<f.slots).sort((a,b)=>a.distanceKm-b.distanceKm||a.used/a.slots-b.used/b.slots||a.id.localeCompare(b.id));
}
// For convoys/scorts, a terrestrial wing is assigned to ONE operational sector. It never multiplies into other sectors.
export function wingEligibleInZone(w,zoneId,forces,forceZones){
 if(w.carrierShip){const f=forces.find(f=>f.shipIds.includes(w.carrierShip));return !!f&&forceZones(f).includes(zoneId)}
 if(w.zoneId!==zoneId)return false;
 return !w.forceId||forces.some(f=>f.id===w.forceId&&forceZones(f).includes(zoneId));
}
// Entry groups must already contain the existing mission-based entryTurn, including the fallback when no initial TF exists.
export function selectBattleWings(wings,engagedForces,independentRolls){
 const out=[],seen=new Set();
 for(const w of [...wings].sort((a,b)=>a.id.localeCompare(b.id))){
  if(seen.has(w.id))throw Error('Stormo duplicato');seen.add(w.id);
  const f=w.carrierShip?engagedForces.find(f=>f.shipIds.includes(w.carrierShip)):w.forceId?engagedForces.find(f=>f.id===w.forceId):null;
  if(w.forceId||w.carrierShip){if(f)out.push({...w,forceId:f.id,entryTurn:f.entryTurn??1});continue}
  if(d6(independentRolls[w.id])>=AIR_RULES.independentBattleD6)out.push({...w,entryTurn:1});
 }
 return out;
}
