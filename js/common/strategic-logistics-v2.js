// Mare Nostrum v2.0 — modulo sperimentale, NON collegato alla produzione.
// Valori di bilanciamento approvati come proposta, non misure archivistiche.
// Gradi: 1=leggere, 2=CL, 3=CA/CVL, 4=BB rimodernate/BC, 5=BB moderne/CV.
// Controllo iniziale semplificato: neutral = non assegnabile; cronologia da definire per stagione.
export const STRATEGIC_PORTS = Object.freeze([["taranto","Taranto",120,20,5,5,"axis"],["la-spezia","La Spezia",110,20,5,5,"axis"],["napoli","Napoli",85,14,5,3,"axis"],["genova","Genova",65,20,5,5,"axis"],["la-maddalena","La Maddalena",60,5,5,2,"axis"],["trieste","Trieste",60,16,5,5,"axis"],["pola","Pola",50,12,4,3,"axis"],["messina","Messina",50,8,3,3,"axis"],["augusta","Augusta",50,6,3,2,"axis"],["cagliari","Cagliari",40,5,3,2,"axis"],["palermo","Palermo",40,10,3,3,"axis"],["brindisi","Brindisi",35,6,3,2,"axis"],["venezia","Venezia",35,10,3,3,"axis"],["navarino","Navarino",30,3,3,1,"neutral"],["pireo","Pireo–Salamina",30,8,3,2,"neutral"],["suda","Suda",25,3,3,1,"neutral"],["lero","Lero",20,5,2,1,"axis"],["tripoli","Tripoli",20,3,2,1,"axis"],["tobruk","Tobruk",15,2,2,1,"axis"],["trapani","Trapani",15,2,2,1,"axis"],["valona","Valona",12,2,2,1,"axis"],["bengasi","Bengasi",12,2,2,1,"axis"],["rodi","Rodi",12,2,2,1,"axis"],["durazzo","Durazzo",8,1,1,1,"axis"],["alessandria","Alessandria d’Egitto",120,16,5,4,"allies"],["gibilterra","Gibilterra",100,18,5,5,"allies"],["malta","Malta – La Valletta",80,16,5,3,"allies"],["orano","Orano–Mers el-Kébir",85,14,5,3,"neutral"],["algeri","Algeri",80,10,5,3,"neutral"],["port-said","Port Said",50,8,5,2,"allies"],["haifa","Haifa",40,6,3,2,"allies"],["beirut","Beirut",30,4,3,1,"neutral"],["bona","Bona",25,4,2,1,"neutral"],["bougie","Bougie",20,3,2,1,"neutral"],["famagosta","Famagosta",15,2,2,1,"allies"],["limassol","Limassol",12,2,2,1,"allies"],["mersa-matruh","Mersa Matruh",10,1,1,1,"allies"],["tolone","Tolone",110,20,5,5,"neutral"],["biserta","Biserta–Ferryville",75,16,5,4,"neutral"],["marsiglia","Marsiglia",65,12,5,3,"neutral"],["tunisi","Tunisi–La Goulette",35,5,3,2,"neutral"]].map(([id,name,pcp,pr,anchorMax,repairMax,initialSide])=>Object.freeze({id,name,pcp,pr,anchorMax,repairMax,initialSide})));
export const UNIT_LOGISTICS = Object.freeze(Object.fromEntries(Object.entries({"CV":[10,5,5],"BB":[10,5,5],"BB2":[8,4,4],"BC":[8,4,4],"CVL":[6,3,3],"CA":[4,3,3],"CL":[3,2,2],"DD":[1,1,1],"DE":[1,1,1],"TB":[1,1,1],"SS":[1,1,1],"AUX":[2,2,1]}).map(([k,[pcp,pr,grade]])=>[k,Object.freeze({pcp,pr,grade})])));
export const MAX_STORMS_PER_TYPE = 4;
export const MAX_HULL_REPAIR_PER_TURN = 2;
export const OPERATIONAL_RANGE_ZONES = 1;
export const MISSION_TYPES = Object.freeze(['convoglio','pattugliamento','intercettazione','scorta']);
export function logisticsFor(unit) {
  const catalogType=String(unit?.tipo??'').trim().toUpperCase();
  const catalogClass=String(unit?.cls??'').trim().toUpperCase();
  const alias=x=>x==='SUB'?'SS':x;
  const cls=UNIT_LOGISTICS[alias(catalogType)]?alias(catalogType):alias(catalogClass);
  const key=cls==='BB'&&unit?.refitted===true?'BB2':cls;
  const r=UNIT_LOGISTICS[key];
  if(!r)throw new Error('Classe logistica non configurata: '+key);
  return r;
}
export function hullId(unit) {
  const name=String(unit?.nome??'').trim().replace(/\s*\((I|II|III)\)$/,'');
  if(!name)throw new Error('Identità scafo mancante');
  return name;
}
function efficiency(value=100) {
  if(!Number.isInteger(value)||value<0||value>100)throw new Error('Efficienza non valida');
  return value;
}
export function portCapacity(port, status={}) {
  if(!port)throw new Error('Porto non valido');
  return {pcp:Math.floor(port.pcp*efficiency(status.anchorEfficiency)/100),pr:Math.floor(port.pr*efficiency(status.repairEfficiency)/100)};
}
export function validateDeployment(port,units,side,status={}) {
  const cap=portCapacity(port,status),seen=new Set();let used=0;
  if(!['axis','allies'].includes(side)||(status.side??port.initialSide)!==side)throw new Error('Porto non disponibile alla fazione');
  for(const u of units){
    const id=hullId(u);if(seen.has(id))throw new Error('Scafo duplicato: '+id);seen.add(id);
    if(u.sunk||u.stato==='affondata'||u.stato==='DISTRUTTO')throw new Error('Scafo affondato: '+id);
    const r=logisticsFor(u);if(r.grade>port.anchorMax)throw new Error('Classe non ospitabile: '+id);used+=r.pcp;
  }
  if(used>cap.pcp)throw new Error('Capacità portuale superata');
  return {used,remaining:cap.pcp-used};
}
// Input: tutte le navi residenti (comprese quelle in riparazione).
// damage = Hull mancanti interi; allocations = [{id,hull}]. Restituisce una copia,
// non altera lo stato; l'API server dovrà applicare il risultato atomicamente.
export function planRepairs(port,units,allocations,side,status={}){
  validateDeployment(port,units,side,status);
  const cap=portCapacity(port,status),byId=new Map(units.map(u=>[hullId(u),u]));
  const planned=new Map();let used=0;
  for(const a of allocations){
    const u=byId.get(a.id);if(!u||planned.has(a.id))throw new Error('Assegnazione non valida: '+a.id);
    const r=logisticsFor(u),damage=u.damage;
    if(!Number.isInteger(damage)||damage<0||!Number.isInteger(a.hull)||a.hull<1||a.hull>MAX_HULL_REPAIR_PER_TURN||a.hull>damage)throw new Error('Hull non validi: '+a.id);
    if(r.grade>port.repairMax)throw new Error('Classe non riparabile: '+a.id);
    used+=a.hull*r.pr;planned.set(a.id,a.hull);
  }
  if(used>cap.pr)throw new Error('Capacità riparazione superata');
  return {used,remaining:cap.pr-used,units:units.map(u=>planned.has(hullId(u))?{...u,damage:u.damage-planned.get(hullId(u)),repairingThisTurn:true}:{...u})};
}
export function validateStorms(assignments, aircraftKey=u=>u.typeId){
  const counts=new Map();
  for(const u of assignments){
    const key=aircraftKey(u);if(!key||!u.zoneId)throw new Error('Stormo senza tipo o zona');
    const n=(counts.get(key)||0)+1;if(n>MAX_STORMS_PER_TYPE)throw new Error('Limite stormi superato: '+key);counts.set(key,n);
  }
  return counts;
}
