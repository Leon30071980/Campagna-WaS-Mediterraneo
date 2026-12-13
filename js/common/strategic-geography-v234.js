// Mare Nostrum v2.34 — eight-zone reference staged for Nhost 092 trial.
// Confini, raggio e date rappresentative sono assunzioni esplicite del prototipo.
import {STRATEGIC_PORTS} from './strategic-logistics-v2.js';
export const STRATEGIC_SEASONS=Object.freeze([
 ['Estate 1940','1940-06-10'],['Inverno 1940','1940-12-01'],['Primavera 1941','1941-05-31'],
 ['Estate 1941','1941-08-31'],['Inverno 1941','1941-12-31'],['Primavera 1942','1942-05-31'],
 ['Estate 1942','1942-08-31'],['Inverno 1942','1942-12-31'],['Primavera 1943','1943-05-31'],['Estate 1943','1943-08-31']
].map(([label,date])=>Object.freeze({label,date})));
const rawZones=[["occidente","Mediterraneo Occidentale",2,38,["sardegna"]],["sardegna","Mar di Sardegna",8.5,38.5,["occidente","tirreno","sicilia"]],["tirreno","Mar Tirreno",13,40,["sardegna","sicilia","ionio"]],["sicilia","Mar di Sicilia",13.5,36.2,["sardegna","tirreno","ionio","libico"]],["ionio","Mar Ionio",18.8,38,["tirreno","sicilia","adriatico","egeo","libico"]],["adriatico","Mar Adriatico",16.8,43,["ionio"]],["egeo","Mar Egeo",25.2,38.3,["ionio","levante","libico"]],["levante","Mediterraneo Orientale",31,33.5,["egeo","libico"]],["libico","Mar Libico",20.2,34.2,["ionio","sicilia","egeo","levante"]]];
export const ZONES=Object.freeze(rawZones.map(([id,name,lon,lat,neighbors])=>Object.freeze({id,name,lon,lat,neighbors:Object.freeze(neighbors)})));
export const ZONE_BY_ID=Object.freeze(Object.fromEntries(ZONES.map(z=>[z.id,z])));
const portGeo={"gibilterra":["occidente",-5.35,36.14],"orano":["occidente",-0.7,35.73],"algeri":["occidente",3.06,36.77],"bougie":["occidente",5.07,36.75],"marsiglia":["occidente",5.36,43.3],"tolone":["sardegna",5.93,43.12],"cagliari":["sardegna",9.11,39.21],"bona":["sardegna",7.77,36.9],"biserta":["sardegna",9.87,37.27],"tunisi":["sardegna",10.3,36.82],"genova":["tirreno",8.93,44.41],"la-spezia":["tirreno",9.83,44.1],"la-maddalena":["tirreno",9.41,41.21],"napoli":["tirreno",14.27,40.84],"palermo":["tirreno",13.36,38.12],"trapani":["sicilia",12.49,38.02],"malta":["sicilia",14.51,35.9],"tripoli":["sicilia",13.19,32.9],"messina":["ionio",15.56,38.19],"augusta":["ionio",15.21,37.23],"taranto":["ionio",17.24,40.47],"valona":["ionio",19.48,40.46],"navarino":["ionio",21.69,36.92],"bengasi":["libico",20.06,32.12],"venezia":["adriatico",12.34,45.43],"trieste":["adriatico",13.76,45.65],"pola":["adriatico",13.85,44.87],"brindisi":["adriatico",17.95,40.65],"durazzo":["adriatico",19.44,41.31],"pireo":["egeo",23.63,37.94],"suda":["egeo",24.07,35.48],"lero":["egeo",26.85,37.14],"rodi":["egeo",28.23,36.45],"tobruk":["levante",23.96,32.08],"mersa-matruh":["levante",27.24,31.35],"alessandria":["levante",29.92,31.2],"port-said":["levante",32.3,31.25],"haifa":["levante",35,32.82],"beirut":["levante",35.52,33.9],"limassol":["levante",33.04,34.67],"famagosta":["levante",33.95,35.12]};
export const PORTS=Object.freeze(STRATEGIC_PORTS.map(p=>{
 const g=portGeo[p.id];if(!g||!ZONE_BY_ID[g[0]])throw new Error('Geografia mancante: '+p.id);
 return Object.freeze({...p,zoneId:g[0],lon:g[1],lat:g[2]});
}));
export const PORT_BY_ID=Object.freeze(Object.fromEntries(PORTS.map(p=>[p.id,p])));
const control={
 navarino:[['1940-10-28','allies'],['1941-04-30','axis']],
 pireo:[['1940-10-28','allies'],['1941-04-27','axis']],
 suda:[['1940-10-28','allies'],['1941-05-28','axis']],
 beirut:[['1941-07-14','allies']],
 orano:[['1942-11-10','allies']],algeri:[['1942-11-08','allies']],bona:[['1942-11-12','allies']],bougie:[['1942-11-11','allies']],
 biserta:[['1942-11-10','axis'],['1943-05-07','allies']],tunisi:[['1942-11-10','axis'],['1943-05-07','allies']],
 tripoli:[['1943-01-23','allies']],
 tobruk:[['1941-01-22','allies'],['1942-06-21','axis'],['1942-11-13','allies']],
 bengasi:[['1941-02-06','allies'],['1941-04-04','axis'],['1941-12-24','allies'],['1942-01-29','axis'],['1942-11-20','allies']],
 'mersa-matruh':[['1942-06-29','axis'],['1942-11-08','allies']],
 palermo:[['1943-07-22','allies']],augusta:[['1943-07-13','allies']],trapani:[['1943-07-22','allies']],messina:[['1943-08-17','allies']],
 tolone:[['1942-11-27','axis']],marsiglia:[['1942-11-11','axis']]
};
// La cronologia termina con Estate 1943; Francia nel giugno 1940 rappresentata
// come neutrale in attesa di una regola politica separata (non utilizzabile).
export function portSide(port,turn){
 const season=STRATEGIC_SEASONS[turn];if(!season||!port)throw new Error('Porto o stagione non valida');
 let side=port.initialSide;
 for(const [date,owner] of control[port.id]||[])if(date<=season.date)side=owner;
 return side;
}
export function inRange(origin,target){
 return !!ZONE_BY_ID[origin]&&(origin===target||ZONE_BY_ID[origin].neighbors.includes(target));
}
export function accessiblePorts(side,turn){return PORTS.filter(p=>portSide(p,turn)===side);}
export function canTransfer(from,to){return !!from&&!!to&&inRange(from.zoneId,to.zoneId);}
export function defaultPortStatus(port,turn){
 const date=STRATEGIC_SEASONS[turn]?.date;
 if(!date||!port)throw new Error('Porto o stagione non valida');
 // Indici esemplificativi: assedio di Malta e porti appena conquistati.
 const malta=port.id==='malta'&&turn===5;
 return {side:portSide(port,turn),anchorEfficiency:malta?75:100,repairEfficiency:malta?25:100};
}

export const AIRFIELDS=Object.freeze([{"id":"gibraltar-north-front","name":"Gibilterra – North Front","zoneId":"occidente","slots":4,"controlPort":"gibilterra","firstTurn":0},{"id":"oran-la-senia","name":"Orano – La Sénia","zoneId":"occidente","slots":4,"controlPort":"orano","firstTurn":0},{"id":"algiers-maison-blanche","name":"Algeri – Maison Blanche","zoneId":"occidente","slots":6,"controlPort":"algeri","firstTurn":0},{"id":"bone-les-salines","name":"Bona – Les Salines","zoneId":"sardegna","slots":4,"controlPort":"bona","firstTurn":0},{"id":"grosseto","name":"Grosseto","zoneId":"tirreno","slots":4,"controlPort":"la-spezia","firstTurn":0},{"id":"naples-capodichino","name":"Napoli – Capodichino","zoneId":"tirreno","slots":4,"controlPort":"napoli","firstTurn":0},{"id":"cagliari-elmas","name":"Cagliari – Elmas","zoneId":"sardegna","slots":4,"controlPort":"cagliari","firstTurn":0},{"id":"palermo-boccadifalco","name":"Palermo – Boccadifalco","zoneId":"tirreno","slots":4,"controlPort":"palermo","firstTurn":0},{"id":"catania-gerbini","name":"Catania – Gerbini","zoneId":"ionio","slots":6,"controlPort":"augusta","firstTurn":0},{"id":"comiso","name":"Comiso","zoneId":"sicilia","slots":4,"controlPort":"augusta","firstTurn":0},{"id":"castelvetrano","name":"Castelvetrano","zoneId":"sicilia","slots":4,"controlPort":"trapani","firstTurn":0},{"id":"malta-luqa","name":"Malta – Luqa","zoneId":"sicilia","slots":4,"controlPort":"malta","firstTurn":1},{"id":"malta-hal-far","name":"Malta – Hal Far","zoneId":"sicilia","slots":2,"controlPort":"malta","firstTurn":0},{"id":"malta-ta-qali","name":"Malta – Ta Qali","zoneId":"sicilia","slots":2,"controlPort":"malta","firstTurn":1},{"id":"tunis-el-aouina","name":"Tunisi – El Aouina","zoneId":"sardegna","slots":4,"controlPort":"tunisi","firstTurn":0},{"id":"bizerte-sidi-ahmed","name":"Biserta – Sidi Ahmed","zoneId":"sardegna","slots":2,"controlPort":"biserta","firstTurn":0},{"id":"tripoli-castel-benito","name":"Tripoli – Castel Benito","zoneId":"sicilia","slots":4,"controlPort":"tripoli","firstTurn":0},{"id":"benghazi-benina","name":"Bengasi – Benina","zoneId":"libico","slots":4,"controlPort":"bengasi","firstTurn":0},{"id":"tobruk-el-adem","name":"Tobruk – El Adem","zoneId":"levante","slots":2,"controlPort":"tobruk","firstTurn":0},{"id":"taranto-grottaglie","name":"Taranto – Grottaglie","zoneId":"ionio","slots":4,"controlPort":"taranto","firstTurn":0},{"id":"brindisi-campo-casale","name":"Brindisi – Campo Casale","zoneId":"adriatico","slots":4,"controlPort":"brindisi","firstTurn":0},{"id":"tirana","name":"Tirana","zoneId":"adriatico","slots":2,"controlPort":"durazzo","firstTurn":0},{"id":"athens-eleusis","name":"Atene – Eleusi","zoneId":"egeo","slots":4,"controlPort":"pireo","firstTurn":0},{"id":"crete-maleme","name":"Creta – Maleme","zoneId":"egeo","slots":4,"controlPort":"suda","firstTurn":0},{"id":"rhodes-maritsa","name":"Rodi – Maritsa","zoneId":"egeo","slots":2,"controlPort":"rodi","firstTurn":0},{"id":"alexandria-aboukir","name":"Alessandria – Aboukir","zoneId":"levante","slots":6,"controlPort":"alessandria","firstTurn":0},{"id":"mersa-matruh-airfield","name":"Mersa Matruh","zoneId":"levante","slots":4,"controlPort":"mersa-matruh","firstTurn":0},{"id":"nicosia","name":"Nicosia","zoneId":"levante","slots":4,"controlPort":"limassol","firstTurn":0},{"id":"lydda","name":"Lydda","zoneId":"levante","slots":4,"controlPort":"haifa","firstTurn":0}].map(f=>Object.freeze(f)));
