// Mare Nostrum — staged airport prototype; not loaded by the production campaign.
// The capacity is a game-balancing proposal, not historical capacity.
// Ownership follows a regional anchor of the existing ten-season campaign.
// Independent airport IDs, no connection to naval PCP or PR.
import {PORT_BY_ID,portSide} from './strategic-geography-v213.js';
export const AIRFIELDS=Object.freeze([["gibraltar-north-front","Gibilterra – North Front","occidente",4,"gibilterra",0],["oran-la-senia","Orano – La Sénia","occidente",4,"orano",0],["algiers-maison-blanche","Algeri – Maison Blanche","occidente",6,"algeri",0],["bone-les-salines","Bona – Les Salines","occidente",4,"bona",0],["grosseto","Grosseto","tirreno",4,"la-spezia",0],["naples-capodichino","Napoli – Capodichino","tirreno",4,"napoli",0],["cagliari-elmas","Cagliari – Elmas","tirreno",4,"cagliari",0],["palermo-boccadifalco","Palermo – Boccadifalco","tirreno",4,"palermo",0],["catania-gerbini","Catania – Gerbini","centrale",6,"augusta",0],["comiso","Comiso","centrale",4,"augusta",0],["castelvetrano","Castelvetrano","centrale",4,"trapani",0],["malta-luqa","Malta – Luqa","centrale",4,"malta",1],["malta-hal-far","Malta – Hal Far","centrale",2,"malta",0],["malta-ta-qali","Malta – Ta Qali","centrale",2,"malta",1],["tunis-el-aouina","Tunisi – El Aouina","centrale",4,"tunisi",0],["bizerte-sidi-ahmed","Biserta – Sidi Ahmed","centrale",2,"biserta",0],["tripoli-castel-benito","Tripoli – Castel Benito","centrale",4,"tripoli",0],["benghazi-benina","Bengasi – Benina","centrale",4,"bengasi",0],["tobruk-el-adem","Tobruk – El Adem","centrale",2,"tobruk",0],["taranto-grottaglie","Taranto – Grottaglie","centrale",4,"taranto",0],["brindisi-campo-casale","Brindisi – Campo Casale","adriatico",4,"brindisi",0],["tirana","Tirana","adriatico",2,"durazzo",0],["athens-eleusis","Atene – Eleusi","egeo",4,"pireo",0],["crete-maleme","Creta – Maleme","egeo",4,"suda",0],["rhodes-maritsa","Rodi – Maritsa","egeo",2,"rodi",0],["alexandria-aboukir","Alessandria – Aboukir","levante",6,"alessandria",0],["mersa-matruh-airfield","Mersa Matruh","levante",4,"mersa-matruh",0],["nicosia","Nicosia","levante",4,"limassol",0],["lydda","Lydda","levante",4,"haifa",0]].map(([id,name,zoneId,slots,controlPort,firstTurn])=>Object.freeze({id,name,zoneId,slots,controlPort,firstTurn})));
export function airportOwner(field,turn){return turn<field.firstTurn?'inactive':portSide(PORT_BY_ID[field.controlPort],turn)}
export function availableAirfields(side,turn){return AIRFIELDS.filter(f=>airportOwner(f,turn)===side)}
export function modelLimit(typeId,turn,losses=[]){
 const unavailable=losses.filter(l=>l.typeId===typeId&&l.destroyedTurn+1===turn).length;
 return Math.max(0,4-unavailable)
}
export function aircraftRemaining(typeId,turn,wings=[],losses=[]){return Math.max(0,modelLimit(typeId,turn,losses)-wings.filter(w=>w.typeId===typeId).length)}
export function freeSlots(field,wings=[]){return Math.max(0,field.slots-wings.filter(w=>!w.carrierShip&&w.airportId===field.id).length)}
export function assignAirportWing({field,type,side,turn,wings,losses=[],idFactory=()=>crypto.randomUUID()}){
 if(airportOwner(field,turn)!==side)throw Error('Aeroporto non controllato');
 if(!type.land)throw Error('Modello non idoneo a base terrestre');
 if(type.start>turn||type.end<=turn)throw Error('Modello non disponibile nella stagione');
 if(!freeSlots(field,wings))throw Error('Aeroporto pieno');
 if(!aircraftRemaining(type.id,turn,wings,losses))throw Error('Nessuno stormo disponibile per questo modello');
 return {id:idFactory(),typeId:type.id,airportId:field.id,zoneId:field.zoneId};
}
export function fillAirfields({side,turn,wings,losses=[],types,airportIds=null,random=Math.random,idFactory=()=>crypto.randomUUID()}){
 const fields=availableAirfields(side,turn).filter(f=>!airportIds||airportIds.includes(f.id));
 const out=wings.map(w=>({...w})),added=[];
 for(;;){
 const eligible=fields.filter(f=>freeSlots(f,out)>0);
 const pool=types.filter(t=>t.land&&t.start<=turn&&t.end>turn).flatMap(t=>Array.from({length:aircraftRemaining(t.id,turn,out,losses)},()=>t));
 if(!eligible.length||!pool.length)break;
 const slots=eligible.flatMap(f=>Array.from({length:freeSlots(f,out)},()=>f));
 const index=n=>Math.min(n-1,Math.max(0,Math.floor(random()*n)));
 const f=slots[index(slots.length)],t=pool[index(pool.length)];
 const w=assignAirportWing({field:f,type:t,side,turn,wings:out,losses,idFactory});out.push(w);added.push(w);
 }
 return {wings:out,added};
}
export const PATROL_TYPES=Object.freeze(['CL','DD','TB','SS']);
export function validateMissionPrototype(f,shipType,convoyZoneCount=null){
 const errors=[],types=f.shipIds.map(shipType);
 if(f.mission==='pattugliamento'){
 if(types.some(t=>!PATROL_TYPES.includes(t)))errors.push('Pattugliamento: consentiti soltanto CL, DD, TB, SS');
 if(types.length>4)errors.push('Pattugliamento: massimo quattro navi per TF (proposta)');
 }else if(types.includes('SS'))errors.push('Sommergibili ammessi soltanto in pattugliamento');
 if(f.mission==='scorta'&&convoyZoneCount!==null&&Number(f.escortStart??0)===0&&Number(f.escortEnd??convoyZoneCount-1)===convoyZoneCount-1)errors.push('Scorta di settore: scegliere un tratto inferiore alla rotta completa (proposta)');
 return errors;
}
export function detectionProbability({patrol,air}){return 1-(patrol?1/3:1)*(air?1/2:1)}
export function tacticalGroups(forces){
 let initial=forces.filter(f=>['pattugliamento','convoglio'].includes(f.mission)),support=forces.filter(f=>['intercettazione','scorta'].includes(f.mission));
 if(!initial.length&&support.length){initial=support;support=[]}
 return {initial,support,supportTurn:3}
}
