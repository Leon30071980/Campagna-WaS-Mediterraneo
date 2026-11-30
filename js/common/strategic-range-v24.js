// v2.4 staging — read-only strategic range reference model, NOT server authority.
// Distances: proposed approximate gameplay matrix, NOT nautical navigation data.
// Class data: sourced where possible; provisional class/type estimates clearly marked.
import {PORTS,ZONE_BY_ID,PORT_BY_ID} from './strategic-geography-v2.js';
import {historicalClass} from './historical-classes.js';
export const RANGE_PROTOCOL='naval-range-v1';
export const FUEL_FRACTION=0.6;
export const ZONE_IDS=["occidente","baleari","ligure","tirreno","africa-ovest","sicilia","ionio","adriatico","libia","egeo","creta","levante"];
export const PORT_ZONE_NM={"taranto":[1050,750,675,450,775,400,225,300,475,550,525,875],"la-spezia":[700,350,75,250,475,550,650,900,825,1025,1000,1350],"napoli":[825,500,300,125,550,350,375,600,550,750,725,1075],"genova":[675,350,75,275,475,600,700,925,875,1075,1050,1400],"la-maddalena":[625,250,150,150,350,400,575,800,725,950,925,1275],"trieste":[1475,1175,1100,875,1200,825,600,225,850,925,900,1225],"pola":[1425,1125,1050,825,1150,775,550,175,800,875,850,1175],"messina":[825,525,450,225,550,250,200,425,375,575,550,900],"augusta":[850,600,525,300,575,175,175,450,325,575,550,875],"cagliari":[550,225,300,175,275,300,525,775,650,925,900,1225],"palermo":[725,425,375,150,450,225,300,550,500,700,675,1000],"brindisi":[1100,825,725,525,825,450,225,150,500,550,525,850],"venezia":[1500,1200,1125,900,1225,850,625,250,875,950,925,1250],"navarino":[1125,875,775,575,850,450,125,450,275,250,225,575],"pireo":[1300,1050,975,750,1025,625,325,650,400,100,250,500],"suda":[1275,1025,950,725,1000,550,300,625,350,200,150,400],"lero":[1400,1150,1075,850,1125,725,425,750,500,125,200,325],"tripoli":[900,650,700,475,600,150,400,725,300,750,650,900],"tobruk":[1375,1125,1050,825,1100,650,400,775,275,425,175,375],"trapani":[675,400,375,150,400,175,375,600,475,750,725,1050],"valona":[1100,800,725,500,825,450,200,200,450,500,475,825],"bengasi":[1175,925,900,675,900,450,325,700,75,475,325,575],"rodi":[1450,1200,1125,900,1175,775,475,775,550,200,200,250],"durazzo":[1150,850,775,550,875,500,250,175,500,550,525,875],"alessandria":[1675,1425,1350,1125,1400,950,700,1025,600,525,350,150],"gibilterra":[225,575,850,950,500,975,1250,1500,1325,1600,1575,1900],"malta":[800,550,550,350,525,100,250,525,300,600,550,875],"orano":[75,375,650,725,300,750,1025,1275,1125,1375,1350,1700],"algeri":[200,175,475,525,75,550,825,1075,900,1175,1150,1475],"port-said":[1800,1550,1475,1250,1525,1075,825,1150,725,575,475,150],"haifa":[1875,1625,1550,1325,1600,1150,900,1225,800,650,550,200],"beirut":[1875,1625,1550,1325,1600,1150,900,1225,850,650,550,250],"bona":[450,200,375,300,175,325,600,850,675,950,925,1250],"bougie":[300,150,425,425,50,450,725,975,825,1075,1050,1375],"famagosta":[1825,1575,1475,1275,1550,1100,825,1150,825,575,475,225],"limassol":[1750,1500,1425,1200,1475,1025,775,1075,750,525,425,150],"mersa-matruh":[1550,1300,1225,1000,1275,825,575,875,450,475,250,250],"tolone":[525,225,150,350,375,600,775,1025,925,1175,1150,1475],"biserta":[550,300,375,225,275,200,475,750,575,825,800,1125],"marsiglia":[500,250,175,375,375,625,825,1050,975,1200,1175,1525],"tunisi":[600,350,425,250,325,175,450,725,550,800,775,1125]};
export const VERIFIED_CLASS_NM={"Littorio":[4700,14,"https://www.navypedia.org/ships/italy/it_bb_vittorio_veneto.htm"],"Zara":[5230,16,"https://www.navypedia.org/ships/italy/it_cr_Zara.htm"],"Duca degli Abruzzi":[4125,17,"https://www.navypedia.org/ships/italy/it_cr_abruzzi.htm"],"Soldati I":[2200,20,"https://www.navypedia.org/ships/italy/it_dd_soldati.htm"],"Soldati II":[2200,20,"https://www.navypedia.org/ships/italy/it_dd_soldati.htm"],"Navigatori":[3800,18,"https://www.navypedia.org/ships/italy/it_dd_navigatori.htm"],"Maestrale":[4000,12,"https://www.navypedia.org/ships/italy/it_dd_maestrale.htm"],"Spica":[1900,15,"https://www.navypedia.org/ships/italy/it_dd_spica.htm"],"Orsa (Pegaso)":[5100,14,"https://www.navypedia.org/ships/italy/it_dd_Pegaso.htm"],"Ciclone":[4000,14,"https://www.navypedia.org/ships/italy/it_dd_ciclone.htm"],"Turbine":[3200,14,"https://www.navypedia.org/ships/italy/it_dd_Turbine.htm"],"Marcello":[8000,8,"https://www.navypedia.org/ships/italy/it_ss_marcello.htm"],"Marconi":[10500,8,"https://www.navypedia.org/ships/italy/it_ss_Marconi.htm"],"Illustrious":[9250,14,"https://www.navypedia.org/ships/uk/brit_cv1_illustrious.htm"],"Hunt II":[2100,20,"https://www.navypedia.org/ships/uk/brit_de_hunt_2.htm"],"D":[5500,15,"https://www.navypedia.org/ships/uk/brit_dd_c_d.htm"],"J":[5500,15,"https://www.navypedia.org/ships/uk/brit_dd_j_k_n.htm"],"K":[5500,15,"https://www.navypedia.org/ships/uk/brit_dd_j_k_n.htm"],"N":[5500,15,"https://www.navypedia.org/ships/uk/brit_dd_j_k_n.htm"]};
export const ESTIMATED_CLASS_NM={"Queen Elizabeth":5000,"Andrea Doria":4800,"Conte di Cavour":4800,"King George V":6500,"Nelson":6500,"Revenge":4500,"Renown":6500,"Admiral":6500,"Ark Royal":7000,"Aquila":4000,"Sparviero":4000,"Eagle":4500,"Wasp":8500,"Trento":4000,"Bolzano":4000,"Suffren":4500,"County (Kent)":8500,"York":7500,"Leander":5500,"Leander (Perth)":5500,"Dido":4000,"Arethusa":5000,"Town (Edinburgh)":6500,"Town (Southampton)":6500,"Town (Gloucester)":6500,"Crown Colony (Fiji)":6000,"Crown Colony (Ceylon)":6000,"La Galissonnière":5000,"Alberto di Giussano":3500,"Luigi Cadorna":3500,"Raimondo Montecuccoli":3800,"Duca d’Aosta":3900,"Capitani Romani":3000,"C (Carlisle)":3500,"C (Ceres)":3500,"Dardo":2200,"Folgore":2200,"Oriani":2500,"Leone":2500,"Nazario Sauro":2500,"Dubrovnik":3000,"Vasilefs Georgios":3500,"Tribal":4500,"E":5000,"F":5000,"G":5000,"H":5000,"I":5000,"L":5000,"P":4000,"V e W":3000,"Le Fantasque":3000,"Acciaio":4500,"Adua":4500,"Argonauta":4500,"Perla":4500,"Sirena":4500,"Liuzzi":7000,"Glafkos":3500,"T":7000,"U":4000,"Tipo VIIB":7500,"Tipo VIIC":8000};
export const TYPE_FALLBACK_NM={"BB":4000,"BB2":4000,"BC":4000,"CV":4500,"CVL":3500,"CA":3500,"CL":3000,"DD":2000,"DE":2000,"TB":1500,"SUB":3500,"SS":3500,"AUX":2000};
export const ZONE_EDGES=[["occidente","baleari",325],["occidente","africa-ovest",275],["baleari","ligure",285],["baleari","tirreno",375],["baleari","africa-ovest",230],["ligure","tirreno",285],["tirreno","sicilia",340],["africa-ovest","sicilia",450],["sicilia","ionio",315],["sicilia","libia",350],["ionio","adriatico",425],["ionio","egeo",360],["ionio","libia",260],["ionio","creta",310],["libia","creta",330],["libia","levante",630],["egeo","creta",240],["creta","levante",345]];
export const KNOWN_CORRIDORS=[["gibilterra","malta",1025,["occidente","africa-ovest","sicilia"]],["alessandria","malta",875,["levante","libia","sicilia"]],["messina","tripoli",350,["ionio","sicilia"]],["palermo","tripoli",375,["tirreno","sicilia"]],["napoli","tripoli",525,["tirreno","sicilia"]],["taranto","tripoli",525,["ionio","sicilia"]]];
const own=(o,k)=>Object.hasOwn(o,k);
export function endurance(u){
 const cls=historicalClass(u)||'';
 const code=String(u?.tipo||'').trim().toUpperCase();
 const found=VERIFIED_CLASS_NM[cls];
 if(found)return {className:cls,nm:found[0],knots:found[1],source:found[2],quality:'source',budget:Math.floor(found[0]*FUEL_FRACTION)};
 const nm=ESTIMATED_CLASS_NM[cls]??TYPE_FALLBACK_NM[code];
 if(!Number.isFinite(nm)||nm<=0)return {className:cls,nm:null,budget:null,quality:'unknown'};
 return {className:cls,nm,budget:Math.floor(nm*FUEL_FRACTION),quality:own(ESTIMATED_CLASS_NM,cls)?'class-estimate':'type-estimate'};
}
export function forceBudget(units){
 if(!Array.isArray(units)||!units.length)return {budget:0,radius:0,limiting:[],estimated:false};
 const profiles=units.map(u=>({name:u.nome,...endurance(u)}));
 const budget=Math.min(...profiles.map(p=>p.budget??0));
 return {budget,radius:Math.floor(budget/2),limiting:profiles.filter(p=>(p.budget??0)===budget).map(p=>p.name),estimated:profiles.some(p=>p.quality!=='source')};
}
export function distanceToZone(portId,zoneId){
 const i=ZONE_IDS.indexOf(zoneId),r=PORT_ZONE_NM[portId];
 return i<0||!r?null:r[i];
}
export function zoneReach(portId,units){
 const f=forceBudget(units);
 return ZONE_IDS.map(zoneId=>{const nm=distanceToZone(portId,zoneId);return {zoneId,nm,reachable:units.length>0&&nm!==null&&nm*2<=f.budget};});
}
function zonePath(from,to){
 if(!ZONE_BY_ID[from]||!ZONE_BY_ID[to])throw Error('Zona sconosciuta');
 const best=new Map([[from,0]]),paths=new Map([[from,[from]]]),queue=new Set(ZONE_IDS);
 while(queue.size){
  const cur=[...queue].sort((a,b)=>(best.get(a)??Infinity)-(best.get(b)??Infinity)||a.localeCompare(b))[0];
  const d=best.get(cur);if(d===undefined)break;queue.delete(cur);
  if(cur===to)return {nm:d,zones:paths.get(cur)};
  for(const [a,b,nm] of ZONE_EDGES){const next=a===cur?b:b===cur?a:null;if(!next||!queue.has(next))continue;
   if(d+nm<(best.get(next)??Infinity)){best.set(next,d+nm);paths.set(next,[...paths.get(cur),next]);}}
 }
 throw Error('Rotta non disponibile');
}
function greatCircle(a,b){
 const rad=Math.PI/180,delta=(b.lat-a.lat)*rad,dl=(b.lon-a.lon)*rad;
 const h=Math.sin(delta/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dl/2)**2;
 return 3440.065*2*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));
}
export function portRoute(fromId,toId){
 const a=PORT_BY_ID[fromId],b=PORT_BY_ID[toId];
 if(!a||!b||a.id===b.id)throw Error('Porti distinti obbligatori');
 const known=KNOWN_CORRIDORS.find(x=>(x[0]===fromId&&x[1]===toId)||(x[1]===fromId&&x[0]===toId));
 if(known)return {fromId,toId,nm:known[2],zones:known[0]===fromId?[...known[3]]:[...known[3]].reverse(),quality:'corridor-estimate'};
 // A canonical orientation makes distances symmetric even with equal-cost paths.
 if(fromId>toId){const r=portRoute(toId,fromId);return {...r,fromId,toId,zones:[...r.zones].reverse()};}
 const path=zonePath(a.zoneId,b.zoneId);
 const local=a.zoneId===b.zoneId;
 const raw=local?greatCircle(a,b)*1.25:path.nm+distanceToZone(a.id,a.zoneId)+distanceToZone(b.id,b.zoneId);
 const nm=Math.max(25,Math.ceil(Math.max(raw,greatCircle(a,b))/25)*25);
 return {fromId,toId,nm,zones:path.zones,quality:'graph-estimate'};
}
export function evaluateTransfer(fromId,toId,units){
 const route=portRoute(fromId,toId),f=forceBudget(units);
 return {...route,...f,reachable:units.length>0&&route.nm<=f.budget};
}
export function evaluateConvoy(fromId,toId,units,{refuelAtDestination=false}={}){
 const route=portRoute(fromId,toId),f=forceBudget(units);
 // A convoy does not automatically rebase the naval units. Without refuelling,
 // round trip must fit one budget. With a friendly compatible refuelling stop,
 // each leg must fit independently.
 const required=route.nm*(refuelAtDestination?1:2);
 return {...route,...f,required,refuelAtDestination,reachable:units.length>0&&required<=f.budget};
}
export function evaluateEscort(baseId,convoy,units,startIndex=0,endIndex=convoy.zones.length-1,{refuelAtDestination=false}={}){
 if(!PORT_BY_ID[baseId]||!Number.isInteger(startIndex)||!Number.isInteger(endIndex)||startIndex<0||endIndex<startIndex||endIndex>=convoy.zones.length)throw Error('Tratto scorta non valido');
 const z=convoy.zones;
 const startsAtOrigin=startIndex===0&&baseId===convoy.fromId;
 const endsAtDestination=endIndex===z.length-1&&baseId===convoy.toId;
 const whole=startIndex===0&&endIndex===z.length-1;
 const weight=(i,j)=>{let n=0;for(let k=i;k<j;k++){const a=z[k],b=z[k+1];const edge=ZONE_EDGES.find(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a));if(!edge)throw Error('Rotta non contigua');n+=edge[2];}return n;};
 // Split the convoy distance proportionally between adjacent zones; a partial
 // escort of a single zone conservatively covers half a neighbouring segment.
 const total=weight(0,z.length-1);
 const fraction=whole?1:total===0?1:Math.min(1,(weight(startIndex,endIndex)+(startIndex>0?weight(startIndex-1,startIndex)/2:0)+(endIndex<z.length-1?weight(endIndex,endIndex+1)/2:0))/total);
 const along=Math.ceil(convoy.nm*fraction);
 const approach=startsAtOrigin?0:distanceToZone(baseId,z[startIndex]);
 const back=endsAtDestination?0:whole&&startsAtOrigin?convoy.nm:distanceToZone(baseId,z[endIndex]);
 const canRefuel=refuelAtDestination&&whole&&startsAtOrigin;
 const required=canRefuel?Math.max(approach+along,back):approach+along+back;
 const f=forceBudget(units);
 return {...f,zones:z.slice(startIndex,endIndex+1),approach,along,back,required,refuelAtDestination:canRefuel,reachable:units.length>0&&required<=f.budget};
}
export function missionZones(force,forces){
 if(force.mission==='convoglio')return portRoute(force.portId,force.destinationId).zones;
 if(force.mission==='scorta'){const c=forces.find(f=>f.id===force.escortFor&&f.mission==='convoglio');if(!c)throw Error('Convoglio assente');const z=portRoute(c.portId,c.destinationId).zones;const start=force.escortStart??0,end=force.escortEnd??z.length-1;if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<start||end>=z.length)throw Error('Tratto scorta non valido');return z.slice(start,end+1);}
 if(!ZONE_BY_ID[force.zoneId])throw Error('Zona sconosciuta');return [force.zoneId];
}
export function presentInZone(force,forces,zoneId){return missionZones(force,forces).includes(zoneId);}

// v2.7: visualizzazione schematica delle rotte; nessuna modifica al protocollo.
export function seaZoneRoute(from,to){return zonePath(from,to).zones;}
// Anteprima conservativa: il rinforzo raggiunge la base del convoglio, compie la rotta e torna alla propria base, senza ipotizzare rifornimenti.
export function evaluateRendezvous(origin,assembly,destination,units){const approach=origin===assembly?0:portRoute(origin,assembly).nm;const convoy=portRoute(assembly,destination);const f=forceBudget(units),required=2*(approach+convoy.nm);return {...f,approach,along:convoy.nm,required,zones:convoy.zones,reachable:units.length>0&&required<=f.budget};}

// v2.8: la selezione di un convoglio o scorta conserva le formazioni collegate.
export function visibleForceRoutes(forces,selectedId){const selected=forces.find(f=>f.id===selectedId),convoy=selected?.mission==='scorta'?selected.escortFor:selected?.mission==='convoglio'?selected.id:null;return forces.filter(f=>!selected||f.id===selected.id||convoy&&(f.id===convoy||f.escortFor===convoy)).sort((a,b)=>Number(a.mission==='scorta')-Number(b.mission==='scorta'));}
// Offset grafico: ogni segmento ha un punto intermedio traslato; estremi reali invariati.
export function routeOffsetPoints(points,offset=0){if(!offset||points.length<2)return points.map(p=>[...p]);const out=[[...points[0]]];for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);if(!n)continue;out.push([(a[0]+b[0])/2-dy/n*offset,(a[1]+b[1])/2+dx/n*offset],[...b]);}return out;}
