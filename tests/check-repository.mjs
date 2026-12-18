// Node 18+: node tests/check-repository.mjs
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {LOCAL_CLASSES} from '../js/axis/ship-profiles.js';
import {ALLIED_PROFILES,ALLIED_NAMED} from '../js/allies/ship-profiles.js';
import {localShipProfile} from '../js/common/local-ship-profiles.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(p,e.name)):[join(p,e.name)]);
let refs=0,profiles=0;
for(const p of [join(root,'index.html'),...walk(join(root,'js')),...walk(join(root,'css'))]){
 const s=readFileSync(p,'utf8');assert(!s.includes('assets/naval/'),p);
 for(const m of s.matchAll(/(?:from\s*['"]|url\(['"]?|(?:src|href)=\\?["'])(\.{1,2}\/[^"'\\\s)]+?\.(?:js|css|webp|png|svg|jpg)(?:\?v=\d+\.\d+)?)(?=["'\\\s)])/g)){
 const u=m[1].split('?')[0],target=resolve(p.endsWith('.css')||u.endsWith('.js')?dirname(p):root,u);
 assert(existsSync(target),p+' -> '+u);refs++;
 }
}
for(const k of [...Object.keys(LOCAL_CLASSES),...Object.keys(ALLIED_PROFILES)]){const [tipo,cls]=k.split('|'),p=localShipProfile({tipo,nome:'TEST'},cls);assert(p&&existsSync(resolve(root,p.image.split('?')[0])),k);profiles++;}
for(const k of Object.keys(ALLIED_NAMED)){const [tipo,nome]=k.split('|'),p=localShipProfile({tipo,nome},'Test');assert(p&&existsSync(resolve(root,p.image.split('?')[0])),k);profiles++;}
for(const path of ['assets/common/status/operational.png','assets/common/status/repair.png','assets/common/status/sunk.webp','assets/common/status/construction.svg','assets/common/icons/favicon.png','assets/axis/icons/favicon.png','assets/allies/icons/favicon.png','assets/allies/flags/white-ensign.webp','assets/allies/flags/us-flag.webp','assets/allies/flags/free-france.webp','assets/allies/flags/greek-ensign.webp'])assert(existsSync(resolve(root,path)),path);
console.log(refs+' riferimenti statici e '+profiles+' associazioni profilo verificati.');

// Verifica anche il registro delle miniature aeree.
import '../tests/check-aircraft.mjs';
import '../tests/check-port-visual.mjs';

// Versione coerente tra pagina di accesso, applicazione e rapporto di collaudo.
const appHtml=readFileSync(join(root,'index.html'),'utf8');
const release='v'+JSON.parse(readFileSync(join(root,'package.json'),'utf8')).version.split('.').slice(0,2).join('.');
assert(appHtml.includes(release+'</title>'));
assert(appHtml.includes("const APP_VERSION='"+release+"'"));
assert(appHtml.match(/<div class="nhost-app-version"[^>]*>([^<]+)<\/div>/)?.[1]===release);
assert(appHtml.includes("'Mare Nostrum '+APP_VERSION+' — collaudo interfaccia"));

// v1.54: un solo comando manuale per fazione e aggiornamento automatico preservato.
const mainSource=readFileSync(join(root,'js/common/main.js'),'utf8');
assert(!mainSource.includes("appendAction(toolbar,'Aggiorna dati'"),'Pulsante duplicato in Battaglia');
assert(mainSource.includes("Rapporto in elaborazione: il controllo degli aggiornamenti è automatico."),'Avviso di sincronizzazione automatica mancante');
assert(mainSource.includes("watchCampaign({"),'Sottoscrizione Nhost mancante');
for (const header of ['js/axis/header.js','js/allies/header.js']) {
 const source=readFileSync(join(root,header),'utf8');
 assert.equal((source.match(/>Ricarica<\/button>/g)||[]).length,1,header+' deve avere un solo pulsante Ricarica');
 assert(!source.includes('>Aggiorna dati</button>'),header+' mantiene la vecchia etichetta');
}

// v1.55: regressione login: verifica la sintassi dei moduli che avviano la UI.
import {execFileSync} from 'node:child_process';
for(const modulePath of ['js/common/main.js','js/common/api.js','js/axis/header.js','js/allies/header.js']) {
 execFileSync(process.execPath,['--check',join(root,modulePath)],{stdio:'pipe'});
}


// v1.57: i parametri query fanno parte dell'identità dei moduli ES nel browser.
const apiSource=readFileSync(join(root,'js/common/api.js'),'utf8');
const authSource=readFileSync(join(root,'js/common/auth.js'),'utf8');
const authImport=s=>s.match(/from\s+['"](\.\/auth\.js[^'"]*)['"]/)?.[1];
const configImport=s=>s.match(/from\s+['"](\.\/config\.js[^'"]*)['"]/)?.[1];
assert(authImport(mainSource),'import autenticazione UI mancante');
assert.equal(authImport(mainSource),authImport(apiSource),'UI e API devono condividere la stessa istanza auth, inclusa la query string');
assert.equal(configImport(authSource),configImport(apiSource),'configurazione Nhost coerente');
assert.equal(configImport(mainSource),configImport(apiSource),'configurazione UI/API coerente');
for(const p of ['js/common/auth.js','js/common/config.js','js/common/port-visual.js'])execFileSync(process.execPath,['--check',join(root,p)],{stdio:'pipe'});


// v1.58: il dettaglio per tipo deve riconciliare esattamente i totali per scafo.
import {fleetTypeBreakdown,SHIP_TYPES} from '../js/common/catalog-display.js';
import {fleetStatusTotals} from '../js/common/fleet-rules.js';
const testFleet=[
 {nome:'A (I)',tipo:'BB',anno:1940,ritirato:1942},
 {nome:'A (II)',tipo:'BB',anno:1942},
 {nome:'B',tipo:'BC',anno:1940},
 {nome:'C',tipo:'DD',anno:1940},
 {nome:'D',tipo:'CV',anno:1943},
 {nome:'E',tipo:'SUB',anno:1940},
 {nome:'F',tipo:'X',anno:1940},
 {nome:'G',tipo:'',anno:1940}
];
const classified=fleetStatusTotals(testFleet,{B:{stato:'danneggiata',turno:0},C:{stato:'affondata',turno:0}},0);
const breakdown=fleetTypeBreakdown(classified);
assert.equal(classified.attiva.length,4,'ammodernamento futuro non conta come scafo aggiuntivo');
for(const [status,units] of Object.entries(classified)){
 assert.equal(breakdown[status].reduce((sum,row)=>sum+row.count,0),units.length,'dettaglio e totale '+status);
 assert.deepEqual(breakdown[status].slice(0,SHIP_TYPES.length).map(row=>row.type),SHIP_TYPES);
}
assert.equal(breakdown.attiva.find(row=>row.type==='BB').count,1);
assert.equal(breakdown.riparazione.find(row=>row.type==='BC').count,1);
assert.equal(breakdown.affondata.find(row=>row.type==='DD').count,1);
assert.equal(breakdown.costruzione.find(row=>row.type==='CV').count,1);
assert.equal(breakdown.attiva.find(row=>row.type==='X').count,1);
assert.equal(breakdown.attiva.find(row=>row.type==='ALTRO').count,1);
assert(mainSource.includes('appendFleetTypeBreakdown(d,typeBreakdown[key])'),'dettaglio visibile sotto ogni stato');

// v1.59: riepilogo lineare senza icone ripetute, totali invariati.
assert(mainSource.includes("'fleet-type-entry'"),'voci lineari del riepilogo');
assert(!mainSource.includes('fleet-type-icon'),'nessuna miniatura per tipo nella testata');
assert(mainSource.includes("text(top,'span',fleets[key].length,'v num')"),'totale originale conservato');
const fleetCss=readFileSync(join(root,'css/common/responsive.css'),'utf8');
assert(fleetCss.includes('/* v1.59 — proposta 3')&&!fleetCss.includes('--fleet-type-image'),'stile lineare senza vecchie sagome');

// v1.66 — stessa geometria Axis, unico riquadro con cornice e targa originali.
const royalHeaderSource=readFileSync(join(root,'js/allies/header.js'),'utf8');
const royalMarkup=JSON.parse(royalHeaderSource.slice(royalHeaderSource.indexOf('= ')+2).trim().replace(/;$/,''));
assert.match(royalMarkup,/assets\/allies\/header\/banner-v167\.webp\?v=\d+\.\d+"/,'fondale ridimensionato');
assert(royalMarkup.includes('viewBox="0 0 1916 821"'),'stesse dimensioni Axis');
assert(royalMarkup.includes('clip-path="url(#royal-frame-clip)"')&&royalMarkup.includes('clip-path="url(#royal-plaque-clip)"'),'cornice e targa condivise');
assert(royalMarkup.includes('clip-path="url(#royal-clean-frame-top)"'),'rimozione residui corona Axis');
assert(royalMarkup.includes('clip-path="url(#royal-knot-clip)"'),'nodo originale');
assert(royalMarkup.includes('x="958" y="710"'),'posizione titolo originale');
assert(!royalMarkup.includes('royal-title-strip')&&!royalMarkup.includes('royal-complete-banner')&&!royalMarkup.includes('/crest.webp'),'nessuna fascia separata o duplicazione stemma');
for(const p of ['banner.webp','banner-panorama.webp','banner-v163.webp','banner-v164.webp','banner-v167.webp','old-banner/banner.png','old-banner/swordfish-torpedoes.webp'])assert(existsSync(join(root,'assets/allies/header',p)),p);
const royalLayoutCss=readFileSync(join(root,'css/allies/command.css'),'utf8');
assert(royalLayoutCss.includes('.royal-banner.royal-banner-v167{aspect-ratio:1916/821;}'),'rapporto Axis');
assert(!royalLayoutCss.includes('royal-title-strip')&&!royalLayoutCss.includes('royal-complete-banner'),'rimossi layout separati');

assert(royalMarkup.includes('x="888" y="0" width="140" height="25"'),'ritaglio cornice originale senza residui');

 // v1.68 — basi aeree e compatibilità delle caselle
 import {AIR_BASE_OPTIONS,aircraftBase,aircraftBaseLabel,setAircraftBase,canUseShore,canUseCarrier,selectedCarrier,aircraftAllowedInSlot} from '../js/common/aircraft-bases.js';
 import {generateBattle as generateAircraftTestBattle} from '../js/common/battle-engine.js';
 assert.equal(AIR_BASE_OPTIONS.length,4);
 const land={nome:'LAND TEST',base:'LAND BASED',tipo:'TB',anno:1940,pt:20};
 const dual={nome:'DUAL TEST',base:'IMBARCABILE',tipo:'DB',anno:1940,pt:20};
 const embarked=setAircraftBase({nome:'SEA TEST',tipo:'TB',anno:1940,pt:20},'IMBARCATO');
 const floatplane={nome:'FLOAT TEST',base:'IDRO',tipo:'PB',anno:1940,pt:20};
 const cv={nome:'CV TEST',cls:'CV',tipo:'CV',anno:1940,pt:170,hangar:2};
 assert.equal(aircraftBaseLabel(land),'Terrestre');
 assert.equal(aircraftBaseLabel(dual),'Imbarcabile');
 assert.equal(aircraftBaseLabel(embarked),'Imbarcato');
 assert.equal(embarked.base,'IMBARCABILE');assert.equal(embarked.carrierOnly,true);
 assert.equal(aircraftBase(JSON.parse(JSON.stringify(embarked))),'IMBARCATO');
 assert.equal(aircraftBase(setAircraftBase({...embarked},'IMBARCABILE')),'IMBARCABILE');
 assert.equal(canUseShore(land),true);assert.equal(canUseCarrier(land),false);
 assert.equal(canUseShore(dual),true);assert.equal(canUseCarrier(dual),true);
 assert.equal(canUseShore(embarked),false);assert.equal(canUseCarrier(embarked),true);
 assert.equal(canUseShore(floatplane),true);assert.equal(canUseCarrier(floatplane),false);
 for(const [u,shore,sea] of [[land,true,false],[dual,true,true],[embarked,false,true],[floatplane,true,false]]){
  assert.equal(aircraftAllowedInSlot(u,'AIR',0,true,cv),shore);
  assert.equal(aircraftAllowedInSlot(u,'CV1',1,true,cv),sea);
  assert.equal(aircraftAllowedInSlot(u,'CV1',1,true,null),false);
  assert.equal(aircraftAllowedInSlot(u,'CV1',3,true,cv),false);
 }
 assert.equal(aircraftAllowedInSlot(embarked,'CV1',0,false,null),false);
 assert.equal(aircraftAllowedInSlot(land,'CV1',0,false,null),true);
 assert.equal(aircraftAllowedInSlot(dual,'CV1',1,false,null),true);
 assert.equal(selectedCarrier({navi:[cv],porto:{CV1:[cv.nome]}},()=>true),cv);
 assert.equal(selectedCarrier({navi:[cv],porto:{CV1:[cv.nome]}},()=>false),null);
 const aircraftSquads=['BB1','BB2','BB3','CA1','CL1','SUB','CV1','AIR','CA2','CA3','CL2','CL3','CL4'].map(id=>({id,nome:id,forma:id==='AIR'?'riserva':id==='CV1'?'portaerei':'mista',nucleo:{n:id==='AIR'?3:id==='CV1'?1:0,cls:[]},scorta:{n:id==='CV1'||id==='CA1'?2:0,cls:[]}}));
 const escortDD={nome:'ESCORT DD',cls:'DD',tipo:'DD',anno:1940,pt:5};
 const airFixture={navi:[cv,escortDD],aerei:[land,dual,embarked],perdite:{},ui_squadre:aircraftSquads,porto:{CA1:[escortDD.nome],CV1:[cv.nome,embarked.nome,land.nome],AIR:[embarked.nome,land.nome,dual.nome]}};
 const aircraftBattle=generateAircraftTestBattle(airFixture,0,42);
 const cvGroup=aircraftBattle.gruppi.find(g=>g.id==='CV1'||g.id==='IFCV1');
 assert(cvGroup&&cvGroup.unita.some(u=>u.nome===embarked.nome),'imbarcato estratto insieme a CV');
 assert(!cvGroup.unita.some(u=>u.nome===land.nome),'terrestre escluso dalla CV');
 for(const g of aircraftBattle.gruppi.filter(g=>g.id==='AIR'||g.id==='IFAIR'))assert(!g.unita.some(u=>u.nome===embarked.nome),'imbarcato escluso da AIR');
 const noCV={...airFixture,navi:[],porto:{CV1:[embarked.nome,dual.nome],AIR:[embarked.nome,land.nome,dual.nome]}};
 const noCVBattle=generateAircraftTestBattle(noCV,0,42);
 assert(!noCVBattle.gruppi.flatMap(g=>g.unita).some(u=>u.nome===embarked.nome),'imbarcato escluso senza CV');
 const unassigned={...airFixture,porto:{CV1:['',embarked.nome,dual.nome],AIR:[embarked.nome,land.nome,dual.nome]}};
 assert(!generateAircraftTestBattle(unassigned,0,42).gruppi.flatMap(g=>g.unita).some(u=>u.nome===embarked.nome),'imbarcato escluso senza CV assegnata');

// v1.69 — presenza isolata, condivisa fra entrambe le interfacce.
import {presenceStatus,presenceTransition,PRESENCE_INTERVAL_MS,PRESENCE_EXPIRY_MS} from '../js/common/presence.js';
assert.equal(PRESENCE_INTERVAL_MS,3000);assert.equal(PRESENCE_EXPIRY_MS,45000);
assert.deepEqual(presenceStatus({side:'allies',online:true,last_seen:'2026-11-24T12:00:00Z'},'axis'),{state:'online',lastSeen:'2026-11-24T12:00:00Z'});
assert.equal(presenceStatus({side:'axis',online:false,last_seen:null},'allies').state,'offline');
assert.equal(presenceStatus({side:'axis',online:true},'axis').state,'unknown');
assert.equal(presenceStatus(null,'axis').state,'unknown');
for(const p of ['js/axis/header.js','js/allies/header.js'])assert(readFileSync(join(root,p),'utf8').includes('opponent-presence'));
assert(mainSource.includes('presence.start(model.side)')&&mainSource.includes('presence.stop({notify:true})'));
assert(apiSource.includes('campaign_presence_ping')&&apiSource.includes('graphPost(token,body,true,4000)'));

// v1.70 — suoni esclusivamente sui passaggi confermati.
assert.equal(presenceTransition(null,'online'),null);
assert.equal(presenceTransition('offline','online'),'online');
assert.equal(presenceTransition('online','offline'),'offline');
assert.equal(presenceTransition('online','online'),null);
assert.equal(presenceTransition('online','unknown'),null);
assert.equal(presenceTransition('unknown','offline'),null);
for(const p of ['js/axis/header.js','js/allies/header.js'])assert(readFileSync(join(root,p),'utf8').includes('btn-presence-sound'));

 // v1.71 — verifica fattori, determinismo, scorta effettiva e fallback.
 import {reinforcementFactor,hasRequiredEscort,SQUAD_ROLES,LIGHT_WAVE_HEAVY_FACTOR} from '../js/common/battle-engine.js';
 assert.deepEqual([0,149,150,199,200,239,240,259,260,279,280,350].map(reinforcementFactor),[1,1,.85,.85,.65,.65,.4,.4,.2,.2,0,0]);
 assert.equal(LIGHT_WAVE_HEAVY_FACTOR,.35);
 assert.equal(SQUAD_ROLES.BB1,'Corazzate · Primaria');
 assert(hasRequiredEscort([{unita:[{tipo:'BB'},{tipo:'DD'}]}]));
 assert(!hasRequiredEscort([{unita:[{tipo:'BB'}]}]));
 assert(!hasRequiredEscort([{unita:[{tipo:'CV'}]}]));
 assert(hasRequiredEscort([{unita:[{tipo:'CL'}]}]));
 assert.deepEqual(generateAircraftTestBattle(airFixture,0,42),aircraftBattle);
 for(let i=0;i<32;i++){
  const b=generateAircraftTestBattle(airFixture,0,(i*2654435761)>>>0);
  assert(hasRequiredEscort(b.gruppi));
  assert(hasRequiredEscort(b.gruppi.filter(g=>!g.rinforzo)));
  assert(b.totale>=150&&b.totale<=280);
 }
 const onlyDD={...airFixture,navi:[escortDD],aerei:[],porto:{CA1:[escortDD.nome]}};
 const small=generateAircraftTestBattle(onlyDD,0,42);
 assert.equal(small.totale,5);assert.equal(small.fuoriRange,true);assert.equal(small.tentativi,500);
 assert.throws(()=>generateAircraftTestBattle({...onlyDD,porto:{}},0,42),/Nessuna formazione valida/);
 assert.throws(()=>generateAircraftTestBattle({...airFixture,navi:[cv],aerei:[],porto:{CV1:[cv.nome]}},0,42),/Nessuna formazione valida/);

// v1.72 — qualifica CL4 e documentazione delle caselle miste.
assert.equal(SQUAD_ROLES.CL4,'Gruppo speciale incrociatori');
assert(mainSource.includes('2 CA/CL + 4 CA/CL o DD'));

// v1.73 — documentazione del punteggio e attivazione esplicita lato Nhost.
assert(mainSource.includes('Formula C (v1.73)'));
assert(mainSource.includes('C = 1 + 0,5 × (C₀ − 1)'));
assert(mainSource.includes('Formula C attivata su Nhost tramite lo script 025 della v1.73'));

// v1.74 — guida sequenziale, probabilità condizionate e correttivi dei rinforzi.
for(const label of ['1 · Come nasce una battaglia','2 · Come si interpreta il tiro','3 · Prima ondata: probabilità per ogni squadra','4 · Rinforzi: ordine e condizioni','5 · Rinforzi: percentuali dopo i correttivi','6 · Controlli finali e casi particolari'])assert(mainSource.includes(label),label);
assert(mainSource.includes('percent(pct/100/3*LIGHT_WAVE_HEAVY_FACTOR)'));
assert(mainSource.includes('squadName(id),role'));
assert(mainSource.includes('A parità di distanza conserva la prima incontrata'));

// v1.79: tutti i percorsi AIR condividono la classificazione carrier-only.
const airBases179=await import('../js/common/aircraft-bases.js');
const naval179=[{nome:'CV-only',base:'IMBARCATO',tipo:'TB'},{nome:'Flag',base:'IMBARCABILE',carrierOnly:true,tipo:'TB'},{nome:'String flag',base:'IMBARCABILE',carrierOnly:'true',tipo:'TB'},{nome:'Dual',base:'IMBARCABILE',tipo:'TB'}];
for(const a of naval179.slice(0,3)){assert.equal(airBases179.aircraftAllowedInSlot(a,'AIR',0,true,{hangar:3}),false);assert.equal(airBases179.aircraftAllowedInSlot(a,'CV1',1,true,{hangar:3}),true);}
assert.equal(airBases179.aircraftAllowedInSlot(naval179[3],'AIR',0,false,null),true);
assert.deepEqual(airBases179.carrierOnlySupportSlots({aerei:naval179,porto:{AIR:['CV-only','Dual','Flag','String flag'],CV1:['','CV-only']}}),[{index:0,name:'CV-only'},{index:2,name:'Flag'},{index:3,name:'String flag'}]);
assert(mainSource.includes("'Sovrascrivi'")&&apiSource.includes('campaign_overwrite_save'));

// v1.80 — richieste separate: nessuna cancellazione diretta tramite saveBattle.
assert(mainSource.includes("'Annulla battaglia'")&&mainSource.includes('requestBattleCancel(model.stateRevision)'));
assert(mainSource.includes("r.request_kind==='cancel'")&&mainSource.includes('cancel?resolveBattleCancel:resolveBattleRedraw'));
assert(!mainSource.includes('storeBattle(null)'));
assert(apiSource.includes('campaign_request_battle_cancel')&&apiSource.includes('campaign_resolve_battle_cancel'));

// v1.81 — ogni esemplare identico conserva il proprio esito.
const {withBattleUnitOutcome}=await import('../js/common/battle-engine.js');
const repeatedPlanes={seed:42,gruppi:[{id:'AIR',unita:[{nome:'Sea Fighter',esito:'illesa',pt:6}]},{id:'CV1',unita:[{nome:'Carrier',esito:'illesa',pt:25},{nome:'Sea Fighter',esito:'illesa',pt:6},{nome:'Sea Fighter',esito:'illesa',pt:6},{nome:'Sea Fighter',esito:'illesa',pt:6}]},{id:'IFCV1',rinforzo:true,unita:[{nome:'Sea Fighter',esito:'illesa',pt:6},{nome:'Sea Fighter',esito:'illesa',pt:6}]}]};
const lastDestroyed=withBattleUnitOutcome(repeatedPlanes,1,3,'affondata','CV1','Sea Fighter');
assert.deepEqual(lastDestroyed.gruppi[1].unita.map(u=>u.esito),['illesa','illesa','illesa','affondata']);
assert.equal(repeatedPlanes.gruppi[1].unita[3].esito,'illesa');
assert.deepEqual(lastDestroyed.gruppi[0],repeatedPlanes.gruppi[0]);
assert.deepEqual(lastDestroyed.gruppi[2],repeatedPlanes.gruppi[2]);
const bothDestroyed=withBattleUnitOutcome(lastDestroyed,1,1,'affondata','CV1','Sea Fighter');
assert.deepEqual(bothDestroyed.gruppi[1].unita.map(u=>u.esito),['illesa','affondata','illesa','affondata']);
const lastRestored=withBattleUnitOutcome(bothDestroyed,1,3,'illesa','CV1','Sea Fighter');
assert.deepEqual(lastRestored.gruppi[1].unita.map(u=>u.esito),['illesa','affondata','illesa','illesa']);
const reinforcementDestroyed=withBattleUnitOutcome(lastRestored,2,1,'affondata','IFCV1','Sea Fighter');
assert.deepEqual(reinforcementDestroyed.gruppi[2].unita.map(u=>u.esito),['illesa','affondata']);
assert.throws(()=>withBattleUnitOutcome(repeatedPlanes,1,3,'affondata','AIR','Sea Fighter'),/Formazione cambiata/);
assert.throws(()=>withBattleUnitOutcome(repeatedPlanes,1,4,'affondata','CV1','Sea Fighter'),/Formazione cambiata/);
assert(!mainSource.includes('.unita.find(x=>x.nome===u.nome)'));
assert(mainSource.includes('withBattleUnitOutcome(model.state.battaglia,groupIndex,unitIndex,value,g.id,u.nome)'));

// v1.82 — supporto extra: 60/40 dopo attivazione; vera CV invariata.
const {selectExtraAircraft}=await import('../js/common/battle-engine.js');
const drawExtra=(available,...values)=>selectExtraAircraft(available,()=>{assert(values.length,'sorteggio inatteso');return values.shift();});
assert.deepEqual(drawExtra(['TB','DB'],0,.1),['TB']);
assert.deepEqual(drawExtra(['TB','DB'],.5999,.99),['DB']);
assert.deepEqual(drawExtra(['TB','DB'],.6),['TB','DB']);
assert.deepEqual(drawExtra(['TB','DB'],.999),['TB','DB']);
assert.deepEqual(drawExtra(['TB']),['TB']);
assert.deepEqual(drawExtra([]),[]);
assert(mainSource.includes("'62,5%','22,5%','15%','0%'"));

// v1.83 — limiti inclusivi, eccezione solo per una formazione fuori intervallo.
assert(mainSource.includes('Nuova estrazione senza autorizzazione'));
assert(mainSource.includes('else appendAction(toolbar,\'Richiedi nuova estrazione\''));
assert(mainSource.includes('b.totale<BATTLE_LIMITS.min||b.totale>BATTLE_LIMITS.max'));
assert(mainSource.includes('Annullare definitivamente la formazione richiede comunque il consenso avversario.'));

// v2.5 — insegna greca locale, medesima regola delle altre bandiere alleate.
import {unitNation as greekNation} from '../js/common/catalog-display.js';
for(const nome of ['VASILISSA OLGA','GLAFKOS','NIREFS','PROTEFS','TRITON (GRE)','GEORGIOS AVEROF','VASILEFS GEORGIOS','VASILISSA OLGA (II)'])assert.equal(greekNation({nome},'allies',true),'gr',nome);
assert.equal(greekNation({nome:'TEST',nazione:'Grecia'},'allies',true),'gr');
assert.equal(greekNation({nome:'TRITON'},'allies',true),'gb-navy');
assert.equal(greekNation({nome:'USS TEST'},'allies',true),'us');
for(const p of ['index.html','js/common/main.js']){const source=readFileSync(join(root,p),'utf8');assert(source.includes("nation==='gr'?'greek-ensign.webp'"),p);}
assert.equal(readFileSync(join(root,'assets/allies/flags/greek-ensign.webp')).subarray(8,12).toString(),'WEBP');
