// Mare Nostrum v2.0 — geografia schematica di gioco, da convalidare.
// Confini, raggio e date rappresentative sono assunzioni esplicite del prototipo.
import {STRATEGIC_PORTS} from './strategic-logistics-v2.js';
export const STRATEGIC_SEASONS=Object.freeze([
 ['Estate 1940','1940-06-10'],['Inverno 1940','1940-12-01'],['Primavera 1941','1941-05-31'],
 ['Estate 1941','1941-08-31'],['Inverno 1941','1941-12-31'],['Primavera 1942','1942-05-31'],
 ['Estate 1942','1942-08-31'],['Inverno 1942','1942-12-31'],['Primavera 1943','1943-05-31'],['Estate 1943','1943-08-31']
].map(([label,date])=>Object.freeze({label,date})));
const rawZones=[
 ['occidente','Mediterraneo occidentale',-1,36.8,['baleari','africa-ovest']],
 ['baleari','Mare delle Baleari',5,39.4,['occidente','ligure','tirreno','africa-ovest']],
 ['ligure','Mar Ligure',9,43,['baleari','tirreno']],
 ['tirreno','Mar Tirreno',12,40.5,['ligure','baleari','sicilia']],
 ['africa-ovest','Costa nordafricana occidentale',4.5,35.9,['occidente','baleari','sicilia']],
 ['sicilia','Canale di Sicilia',13,35.5,['tirreno','africa-ovest','ionio','libia']],
 ['ionio','Mar Ionio',19,37.2,['sicilia','adriatico','egeo','libia','creta']],
 ['adriatico','Mar Adriatico',16.5,43,['ionio']],
 ['libia','Mar Libico',19,32.9,['sicilia','ionio','creta','levante']],
 ['egeo','Mar Egeo',25,38.5,['ionio','creta']],
 ['creta','Mar di Creta',25,34.8,['ionio','egeo','libia','levante']],
 ['levante','Mediterraneo orientale',31,33.2,['libia','creta']]
];
export const ZONES=Object.freeze(rawZones.map(([id,name,lon,lat,neighbors])=>Object.freeze({id,name,lon,lat,neighbors:Object.freeze(neighbors)})));
export const ZONE_BY_ID=Object.freeze(Object.fromEntries(ZONES.map(z=>[z.id,z])));
const portGeo={
 taranto:['ionio',17.24,40.47],'la-spezia':['ligure',9.83,44.10],napoli:['tirreno',14.27,40.84],genova:['ligure',8.93,44.41],
 'la-maddalena':['tirreno',9.41,41.21],trieste:['adriatico',13.76,45.65],pola:['adriatico',13.85,44.87],messina:['ionio',15.56,38.19],
 augusta:['ionio',15.21,37.23],cagliari:['baleari',9.11,39.21],palermo:['tirreno',13.36,38.12],brindisi:['adriatico',17.95,40.65],
 venezia:['adriatico',12.34,45.43],navarino:['ionio',21.69,36.92],pireo:['egeo',23.63,37.94],suda:['creta',24.07,35.48],
 lero:['egeo',26.85,37.14],tripoli:['sicilia',13.19,32.90],tobruk:['libia',23.96,32.08],trapani:['sicilia',12.49,38.02],
 valona:['adriatico',19.48,40.46],bengasi:['libia',20.06,32.12],rodi:['egeo',28.23,36.45],durazzo:['adriatico',19.44,41.31],
 alessandria:['levante',29.92,31.20],gibilterra:['occidente',-5.35,36.14],malta:['sicilia',14.51,35.90],orano:['occidente',-0.70,35.73],
 algeri:['africa-ovest',3.06,36.77],'port-said':['levante',32.30,31.25],haifa:['levante',35.00,32.82],beirut:['levante',35.52,33.90],
 bona:['africa-ovest',7.77,36.90],bougie:['africa-ovest',5.07,36.75],famagosta:['levante',33.95,35.12],limassol:['levante',33.04,34.67],
 'mersa-matruh':['levante',27.24,31.35],tolone:['ligure',5.93,43.12],biserta:['sicilia',9.87,37.27],marsiglia:['ligure',5.36,43.30],
 tunisi:['sicilia',10.30,36.82]
};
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
