## v3.80 - Fronte orientale e Operazione Torch

- SQL 115 separa Alessandria, Port Said e Sinai, Palestina. I tre settori valgono 50 punti ciascuno e richiedono rispettivamente 3, 2 e 2 TR-A per uno sbarco. Per l’Asse il controllo del settore precedente deve risalire almeno all’inizio della stagione.
- Il Mar Rosso rifornisce Port Said alleata senza consumo di scorte. Dal turno successivo alla conquista di Alessandria l’Asse può tentare lo sbarco contro difese rifornite oppure avanzare da Alessandria operativa. Uno sbarco fallito preclude l’avanzata su Port Said nella stessa stagione. Dopo la conquista l’Asse ha 1 PRF iniziale e consuma 1 PRF a stagione.
- Gli Alleati ricevono via terra 2 PRF ad Alessandria se controllano Mersa Matruh e 1 PRF in Palestina se controllano Port Said. In assenza del collegamento occorrono i convogli.
- La Grecia continentale dell’Asse protegge l’Albania dagli sbarchi alleati. L’Algeria è esclusa dalle conquiste. Nell’Inverno 1942 il Marocco francese e l’Algeria passano agli Alleati. La fascia spagnola resta neutrale.
- L’interfaccia accetta il vecchio server a 15 territori e segnala in Logistica la necessità di SQL 115. Installare lo script privato prima delle conferme dei piani o a risultati consolidati. Dopo l’aggiornamento ricaricare entrambe le sessioni e verificare i 17 territori. Ricontrollare eventuali bozze di convoglio alleato diretto a Port Said.

## v3.79 - Confini dei Balcani

- Uniformati i confini di Albania, Grecia e Jugoslavia allo spessore della carta originale. I tracciati del 1940 delimitano sia i colori sia le linee bianche.
- Raccordati i confini sulla costa dalmata e aggiornato il riferimento al modulo cartografico. Restano invariati fazioni, calendario e rotte.

## v3.78 - Ripristino accesso

- Aggiornato il riferimento al modulo balcanico per evitare il riutilizzo della copia v3.76. Accesso disattivato fino alla registrazione del gestore. Esclusi email e password dalla trasmissione nativa del modulo.

## v3.77 - Dalmazia italiana

- Nel 1940 Zara, Fiume, Lagosta e Pelagosa sono verdi. Il simbolo di Pelagosa è fuori scala. Dalla primavera 1941 le linee di confine distinguono la fascia Zara–Spalato e Cattaro. Verde unico per tutto l’Asse.
- Solo cartografia, senza nuovi porti operativi.

## v3.76 - Balcani nel 1940

- Confini schematici del 1940 per le prime due stagioni. Ripristinati Kosovo e Macedonia jugoslava, la frontiera greco-jugoslava e la costa greca della Tracia. Da Primavera 1941 torna la carta di occupazione.
- Grecia e Creta seguono Pireo e Suda. La Romania è neutrale in estate e segue l’Asse da Inverno 1940. Nessuna modifica alle zone navali o alle regole.

## v3.75 - Gibilterra sulla mappa strategica

La Rocca segue il colore della fazione del porto, azzurro per gli Alleati. La zona è ingrandita per restare visibile dietro il simbolo del porto. Il resto della Spagna e lo stretto conservano i colori originali.

## v3.74 - Correzione del profilo Alcione e dei controlli automatici

- Il profilo dell’Asse riconosce anche CANT Z.1007 Alcione e CRDA CANT Z.1007 bis. Una chiave di profilo esplicita mantiene la precedenza. Lo Z.506 Airone resta distinto.
- Il messaggio di conferma identifica la ricognizione o il supporto aereo selezionato. Resta invariato il ritiro per ruolo e zona. La pagina e il rapporto di collaudo mostrano la stessa versione.
- I controlli delle mappe storiche usano i rispettivi dati di riferimento. Le rotte correnti sono verificate sulla geografia SQL 110 a nove zone, compresi il Mar Libico, le scorte di tratta e il passaggio di Messina.
- Aggiornati i controlli su trascinamento, selezione, riserve, priorità degli hangar, pianificazione, punti ed esiti. La prova degli esiti usa i pulsanti effettivi su dati simulati e intercetta localmente l’invio.
- Con Node.js 18 o successivo, `npm test` esegue in processi separati tutti i file `tests/check-*.mjs` e segnala eventuali errori. Il precedente controllo generale resta disponibile con `npm run test:repository`. La verifica locale con Node.js 24 ha superato 80 test su 80.
- Nessun intervento SQL, nessuna eliminazione di file e nessuna modifica alle regole o ai salvataggi. I test locali non richiedono un account e non coprono una sessione autenticata nel browser.

## v3.73 — azzeramento delle missioni sulla mappa dopo la risoluzione
- Appena il server conferma gli esiti di entrambe le fazioni, la mappa di ciascuna non mostra più TF, convogli, missioni anfibie, ricognizioni e supporti aerei operativi, anche nelle zone senza battaglie. Niente frecce o riquadri residui; le riserve non sono missioni operative.
- Proiezione di sola lettura: piano originale conservato per riparazioni, evacuazioni, logistica e storico. Il server già azzera le TF al cambio stagione (ack_results); gli eventuali stormi trasferiti/evacuati sopravvissuti sono riserve, non nuove missioni. Nessuna modifica SQL o risultati.
- Selezioni e cache operative azzerate dopo risoluzione. Sintassi JS e sei casi di fase verificati; verifica nel browser autenticato da effettuare.

## v3.72 — hangar portaerei e aviazione imbarcata
- Nella creazione/modifica TF: hangar dedicato per CV/CVL, caricamento automatico delle nuove portaerei dai modelli compatibili disponibili, imbarco/sbarco manuale, completamento e svuotamento. Le modifiche sono locali fino alla conferma della TF e al salvataggio del piano. Le scorte aggiuntive e le nuove portaerei anfibie ricevono il completamento automatico.
- L'assegnazione automatica globale dà precedenza agli hangar; nessuno stormo terrestre già assegnato viene spostato. Limite per modello e rimpiazzi condivisi come da carrier-v1, slot hangar separati dai quattro stormi terrestri per TF. Nessuna modifica SQL.
- Esiti consolidati: stormi imbarcati raggruppati sotto la portaerei, con esiti e PT invariati; hangar vuoti segnalati. Rapporti e battaglie già generate non modificati.
- Sintassi JS e fixture di capacità/stock/raggruppamento verificate; verifica grafica autenticata da effettuare.

## v3.71 — punteggio ufficiale e danni visivi
- Riepilogo dei PT ufficiali in testa agli esiti consolidati, distinto dal valore delle flotte; voci navale/aereo/convogli/territori/totale. SQL 114 richiesto per mostrare il dato immediatamente dopo la risoluzione, prima delle riparazioni; nessuna modifica alle formule di punteggio.
- Evidenziazione simmetrica: rosso perso, arancione Hull residui fino al 50%, giallo danno leggero oltre 50%, normale illesa. Storico: se gli Hull massimi non sono documentati, gravità non stimata; SQL 114 ricava gli Hull massimi dagli eventi storici, non dal catalogo attuale.
- Installazione SQL 114 e verifica autenticata da confermare. Nessuna modifica ai controlli di invio, ai risultati esistenti o agli avvistamenti.

## v3.70 — post-battaglia simmetrico
- Esiti consolidati: entrambe le fazioni usano lo stesso componente compatto, pannelli iniziale/rinforzi, sezioni navi/stormi/convogli, ordinamento per tipo/PT, colore, sagoma, Hull ed esito, riepilogo PT. Profili mancanti non stimati; i dati avversari completi richiedono SQL 113 (solo partecipanti dopo risoluzione).
- Nessuna modifica alla pianificazione, ai tiri, ai risultati o alla visibilità prima della conclusione. I cataloghi privati non sono consultati dal client per l'avversario.

## v3.69 — battaglie multiple, soglia 85% (SQL 112)
- Installazione SQL 112 r3 confermata dal log del 17 dicembre 2026: anteprima transazionale, fixture SQL, rotte, duplicati, operazioni anfibie, rollback, installazione atomica e impronta dei dati campagna invariata. Quattro funzioni private installate e motore collegato. Contatti esistenti non rigenerati.
- Due o tre zone ordinarie con avvistamento riuscito e probabilità strettamente superiore all'85%, compatibilmente con priorità anfibie, massimo tre battaglie e unicità di TF, convogli, scafi e stormi. Priorità per probabilità decrescente, parità casuale; se nessuna combinazione multipla valida, sorteggio ordinario di una zona avvistata.
- Regole nell'interfaccia aggiornate, compresi i punti ricognizione SQL 109. Nessuna modifica all'invio esiti, alle pianificazioni o ai rapporti preesistenti. Verifica visiva autenticata e prima stagione reale da effettuare.

## v3.68 — resoconto PT delle flotte in battaglia
- Valore PT delle unità proprie impegnate, distinto per navi, stormi, turno di ingresso e totale per battaglia; costo individuale accanto al nome. Unità duplicate conteggiate una volta, costi assenti esplicitamente indicati, mercantili/TR-A senza costo di catalogo esclusi dal valore navale/aereo.
- Dopo consolidamento, punteggio ufficiale stagionale delle due fazioni da scoreboard/storico se disponibile. Valore flotta avversaria non ricostruito senza metadati; nessuna modifica al database, alle regole o all'invio degli esiti. Verifica visiva autenticata da effettuare.

## v3.67 — ordinamento tattico delle unità in battaglia
- Per ciascun turno di ingresso, navi per gerarchia di tipo del Porto e PT decrescenti nel tipo, anche tra task force diverse; stormi per massimo PT del tipo presente e PT decrescenti nel tipo. Nomi e ID conservati, formazione indicata nella coda stagionale.
- Stesso ordine nei risultati consolidati propri; dati avversari mantenuti nell'ordine server in assenza dei metadati di costo e tipo. Nessuna modifica SQL, agli avvistamenti o all'invio esiti. Verifica visiva autenticata da effettuare.

## v3.66 — battaglia compatta con sagome e tipi originali
- Ripristinate sagome, sigle colorate e palette della vecchia interfaccia; righe tattiche con identità a sinistra e comandi Hull a destra, riepilogo Hull abbreviato, pannelli iniziale/rinforzi e adattamento agli schermi stretti. Nessun dato avversario ricostruito dal catalogo privato.
- Generazione, esiti, ID e invio invariati; nessuna modifica SQL. Verifica visiva autenticata da effettuare.

## v3.65 — battaglia compatta (soluzione C)
- Pannelli affiancati per schieramento iniziale e rinforzi, unità navali e stormi separati, comandi Hull e stato su righe compatte, senza miniature ingombranti. Una colonna su schermi stretti; larghezza massima 1060 px.
- Layout applicato alla battaglia ordinaria, alla coda stagionale e agli esiti consolidati. Conferme, ID, dati riservati, esiti e meccaniche server invariati; nessuna modifica SQL. Verifica visiva autenticata da effettuare.

## v3.64 — elenco navale uniforme per pattugliamento e intercettazione
- I porti restano ordinati per distanza operativa dal settore selezionato (zone attraversate, NM, nome). Le navi compatibili di ciascun porto adottano l'ordinamento dei convogli per gruppo tipo/classe, valore massimo PT del gruppo e PT individuali, con classe storica visibile, autonomia e PT separati.
- Ordine delle classi stabile anche con filtri attivi; selezione cumulativa per porto, criteri di compatibilità, rotte dei convogli e regole operative invariati. Nessuna modifica al database. Verifica visiva nel browser da effettuare.

## v3.39 — filtro geografico delle destinazioni corretto
- Nuovi convogli: il settore scelto sulla mappa deve coincidere con il settore del porto di arrivo. Bengasi nel Libico, Tobruk nell'Orientale, Tripoli in Sicilia; restano i controlli di proprietà, logistica e trasporti residui.
- Scorte di tratta di convogli esistenti: filtro per settori attraversati, con indicazione esplicita «Solo scorta di tratta» quando non è possibile creare un nuovo convoglio verso quel porto nel settore selezionato. L'editor preserva il settore di arrivo dei convogli esistenti. La pianificazione globale da Logistica resta invariata.
- Test wizard e fixture con geografia SQL 110 superati. Nessuna modifica al database; verifica nel browser da effettuare.

## v3.38 — selezione destinazioni convogli indipendente dal settore
- Il wizard propone tutte le rotte mercantili autorizzate con trasporti residui, senza imporre il passaggio nel settore cliccato. Se la rotta non lo attraversa, l'editor si apre nel settore di destinazione. Le scorte di tratta di convogli esistenti restano filtrate per settore.
- Il settore di arrivo è esplicito nelle opzioni e nell'anteprima; Tobruk resta nel Mediterraneo Orientale. Le disponibilità mercantili, l'autonomia, i porti autorizzati e la geografia SQL 110 restano invariati. Test wizard e sintassi superati; verifica nel browser da effettuare.

## v3.37 — Mar Libico, SQL 110 installata
- Collaudo e installazione SQL 110 superati: nove zone, 1.640 rotte, 554 sequenze aggiornate, 369 distanze navali e 450 aeree; 24 casi D6, stagione integrata con rollback dello scenario, campagna preservata. Nessuna missione o riserva esistente da modificare; backup creato.
- Frontend allineato al protocollo geography-110-v1. Verifica sintattica e test della matrice candidato superati; verifica bilaterale di sola lettura e controllo visivo della mappa ancora necessari. Le nuove distanze sono approssimazioni di gioco.

## v3.36 — candidato Mar Libico / SQL 110 (non ancora pubblicato)
- Nove zone: Libico collegato a Ionio, Sicilia, Egeo, Orientale; Ionio non più direttamente con Orientale. Bengasi, Benina e idroscalo Bengasi in Libico; Tobruk invariato.
- 1.640 rotte, 554 sequenze aggiornate, NM porto-porto invariati; 369 distanze navali e 450 aeree. Nuovi valori di gioco approssimati: calibrazione operativa da verificare. Test candidato di coerenza matrice e campionamento poligoni superati. Non equivale a verifica del raster e di tutte le geometrie di navigazione.
- Frontend richiede `geography-110-v1` su bootstrap e read. Migrazione e collaudo Hasura necessari prima di unire questo branch. Nessuna modifica alle regole dei dadi, limiti di battaglia o storico. Missioni esistenti ambigue devono essere riviste prima dell'installazione; le riserve di Bengasi/Benina seguono le basi.

## v3.35 — carta operativa compatta e filtri di visualizzazione
- Porti con etichette compatte senza sfondo pieno; aeroporti e idroscali con icona e soli slot occupati/disponibili per le basi proprie, nomi completi dal 180% di zoom e dettagli al passaggio del mouse. Pulsante Tutti i nomi per la vista estesa, compatibilmente con lo spazio. I dati riservati della fazione opposta non sono esposti.
- Filtri indipendenti Porti, Aeroporti, Idroscali, Task force (navali ordinarie e relative frecce); convogli e supporti indipendenti restano separati. Preferenze locali per sessione e fazione; filtri senza effetti sul piano. Rotte, missioni e SQL invariati.
- Test JavaScript e fixture filtri, zoom, memoria, privacy e layout superati; verifica visiva reale da effettuare.

## v3.34 — eliminazione unica della task force e delle scorte
- Elimina task force e Annulla convoglio eseguono, con una sola conferma, la rimozione della formazione e di tutte le scorte di tratta collegate. Le navi e i trasporti tornano disponibili; gli stormi terrestri associati tornano in riserva ove la base è compatibile, altrimenti vengono liberati come quelli imbarcati. Le missioni indipendenti e gli altri convogli restano invariati. Salva piano registra le modifiche secondo la procedura esistente.
- Test di rimozione a cascata, annullamento, blocco e conservazione delle altre missioni superati. Nessuna modifica SQL. Verifica operativa nel browser da effettuare.

## v3.33 — scorte di tratta integrate nella rotta del convoglio
- Eliminati dalla mappa i riquadri autonomi delle scorte di tratta. Le frecce arancioni partono dai porti effettivi e raggiungono il percorso viola nel primo passaggio coperto, con composizione sintetica delle unità. Il percorso del convoglio non viene modificato; i suoi riquadri mantengono navi, aerei e punti aggregati per settore. Le scorte restano modificabili nei dettagli del convoglio e in Logistica. Nessuna modifica al database.
- Verifica sintattica e test dei punti di ricongiungimento superati. Collaudo visivo sulla cartografia reale da effettuare.

## v3.32 — pulsanti di selezione delle scorte di tratta
- Menu a tendina per il tratto di ciascuna nave sostituito da pulsanti compatti con settore, NM richieste/disponibili, evidenziazione della scelta e deselezione con secondo clic o Non assegnata. Copertura dei settori aggiornata immediatamente. Autonomia, regole e salvataggio invariati. Nessuna modifica SQL.
- Verifica sintattica e test delle selezioni superati; collaudo visivo nel browser da effettuare.

## v3.31 — eliminazione supporto aereo dalla mappa
- Clic sul contatore aereo indipendente: dettaglio delle missioni, modelli e basi; pulsante Elimina con conferma, rientro in riserva dei soli stormi indipendenti del settore. Le TF, gli imbarcati, le riserve e le altre zone restano inalterate. Eliminazione locale da registrare con Salva piano; azione disabilitata a piano bloccato e in collaudo di sola lettura.
- Test di rimozione selettiva e sintassi superati. Nessuna modifica SQL. Verifica visiva nel browser da effettuare.

## v3.30 — scorte navali lungo la rotta dei convogli (13 dicembre 2026)
- Nello stesso editor del convoglio, oltre alla scorta principale per l'intera rotta, sezione Scorte di tratta: tutte le basi amiche con navi libere compatibili, scelta del tratto per ciascuna unità, NM richieste/disponibili e conteggi di copertura per settore. Nessuna assegnazione automatica; navi già impegnate, in trasferimento, danneggiate o già selezionate per la scorta principale escluse.
- Il salvataggio unico crea formazioni `scorta` collegate al convoglio, raggruppate per base effettiva e intervallo di settori. Scorte già collegate mantenute e modificabili. Nessun ulteriore trasporto mercantile. Nessuna modifica SQL o cambio delle regole di autonomia/ingaggio. Accesso dal convoglio sulla mappa e da Logistica.
- Verifica con la matrice Genova–Bengasi (1.100 NM, Tirreno–Ionio), unità di prova DD, partecipazione per tratta, copertura e assenza di assegnazioni doppie. Verifica sintattica superata; collaudo operativo nel browser da effettuare.

## v3.29 — attivazione missioni aeree SQL 109 (13 dicembre 2026)
- Migrazione 109 installata con esito positivo riportato dal collaudo di installazione: 24 casi D6, 8 missioni non valide respinte, stagione integrata con rollback, piano reale invariato, 15 territori e 1.640 rotte preservati.
- Frontend richiede il protocollo `air-mission-109-v1` coerente tra bootstrap e read. Ricognizione esclusiva: 2 punti, nessuna battaglia; supporto navale: 1 punto e regole di partecipazione esistenti. Riserve: 0 punti. Missioni preesistenti senza ruolo: supporto navale. Controllo client dei ruoli incompatibili, senza riscrivere i piani.
- Collaudo di sola lettura esteso al protocollo 109, ai punti/soglie D6 e alla validità dei ruoli del piano privato. Verifica sintattica e fixture client eseguite; collaudo bilaterale reale ancora necessario.

## v3.27 — comando diretto dalla mappa e missioni guidate (13 dicembre 2026)
- Clic sulla zona di mare: scelta diretta Crea task force / Crea supporto aereo. Poi Pattugliamento, Intercettazione o Scorta convoglio. Per la scorta prima porti di partenza e arrivo, poi scelta nuovo convoglio o scorta di tratta già pianificata e selezione delle unità. Le rotte proposte attraversano la zona scelta, quelle nuove rispettano sorgenti e quote mercantili SQL 108. In fase bloccata resta la sola selezione della zona.
- Missioni aeree predisposte: Ricognizione esclusiva (2 punti avvistamento, nessuna battaglia) e Supporto navale (1 punto, partecipa secondo regole D6 esistenti). Il nuovo comportamento è abilitato soltanto se bootstrap e read espongono `air-mission-109-v1`; con SQL 108 resta il motore precedente e la ricognizione esclusiva è disabilitata. Le assegnazioni esistenti senza missione diventeranno supporto dopo attivazione 109; nessun ruolo sulle riserve; portaerei e associazioni TF restano supporto.
- Controlli sintattici e wizard con fixture passati; collaudo browser e migrazione SQL 109 ancora da effettuare. Nessuna modifica al database in questo rilascio.

## v3.26 — navigazione compatta e porti sorgente convogli (13 dicembre 2026)
- Le otto sezioni del menu restano su una sola riga per entrambe le fazioni, con icone ridotte e scorrimento orizzontale su schermi stretti.
- Porto e Logistica mostrano solo le partenze autorizzate dalle rotte mercantili del server, con trasporti residui (inclusi quelli riservati alle operazioni anfibie). Le destinazioni dipendono dalla partenza. La modifica di un convoglio riutilizza la sua quota; i convogli senza scorta restano ammessi. Nessuna modifica SQL.
- Test: 7 fixture di rotte e quote, sintassi JavaScript e verifica statica del menu. Collaudo visivo sul browser reale non eseguito.

## v3.25 — interfaccia per SQL 108 (13 dicembre 2026)
- Compatibilità obbligatoria con 15 territori e protocolli anfibi SQL 108; nessuna nuova migrazione.
- Operazione anfibia separata, sorgenti e bersagli autorizzati, trasporti condivisi con i convogli, selezione naviglio, supporto terrestre/imbarcato, destinazione dopo conquista, rotta automatica in mappa.
- Coda stagionale fino a tre battaglie; esiti propri per ciascuna battaglia, TR-A, convogli; invio unico anche senza intercettazioni; storico e punti territoriali.
- Modalità `?collaudo=1`: blocca tutte le mutation GraphQL e disattiva la presenza; usare Gestione campagna > Esegui collaudo interfaccia con entrambe le fazioni prima di riprendere la partita.
- Collaudo JavaScript sintattico ed esiti stagionali con fixture superati. Il collaudo bilaterale nel browser con gli account reali resta da svolgere.

## v3.8 — stanziamento aereo separato dalle missioni (richiede migrazione Nhost 101)
- Assegnazioni manuali e automatiche alle basi creano riserve, non supporti operativi. Impiego dalla riserva (scelta della base) nel comando aereo o nell'editor TF; ritiro mantiene base, identità e slot, libera eventuale rientro alternativo. Rotte, ricognizione e battaglie escludono le riserve. Il comando Metti in riserva consente ritirare le missioni indipendenti preesistenti; quelle già pianificate non cambiano automaticamente. Svuota aeroporti libera solo riserve. Portaerei, limiti modello, stagioni e rimpiazzi invariati. Client abilitato soltanto quando bootstrap/read espongono air-reserve-101-v1. Prima della migrazione resta il comportamento precedente.

## v3.7 — aeroporti e idroscali con elenco compatto stile Naviglio
- Schede aeree con contatori per ruolo, barra occupazione slot (inclusi arrivi riservati), righe colorate per tipo con sigla, immagine, nome modello, stato, settore e PT. Eliminato il doppio elenco slot/stormi; mantenuti i comandi di assegnazione, rimozione e compilazione ponderata. Stessa grafica per stormi imbarcati e da riallocare; aggiunta colonna Tipo alla disponibilità per modello. Nessuna modifica Nhost o alle regole.

## v3.6 — assegnazione aerea ponderata
- Priorità storiche distinte per fazione e stagione su 29 aeroporti e 21 idroscali, preferenze per ruolo, forza in PT e penalità lieve per ripetizione del modello nella stessa base. Il comando diventa Assegna aerei automaticamente; priorità visibile nelle schede delle basi. Riempie gli slot compatibili senza alterare stormi già assegnati, limiti modello, rimpiazzi, raggio, hangar o proprietà delle basi. Valori di bilanciamento, non ordini di battaglia documentali. Nessun aggiornamento Nhost.

## v3.5 — compilazione flotte secondo importanza storica delle basi
- Pesi per tutti i 41 porti, distinti per fazione e adattati alla stagione. Priorità alle basi di flotta e preferenze per classi; Malta più adatta a unità leggere e sommergibili, Algeri acquisisce importanza dopo Torch, La Spezia cresce nel 1943. Distribuzione basata sui PT già presenti, con lieve casualità e vincoli PCP/grado/controllo invariati. Non sposta unità già assegnate. Priorità visibile nella scheda porto. Nessuna modifica Nhost.

## v3.4 — sessioni Axis/Allies indipendenti e presenza strategica
- Accessi memorizzati per fazione, ripristino esplicito Axis/Allies e ripristino automatico della sola fazione già aperta nella scheda. Logout e rinnovo non cancellano l'altra fazione. Pulsante Altra fazione apre la pagina di accesso in una nuova scheda senza disconnettere la corrente. Primo accesso dopo aggiornamento richiesto (vecchia chiave unica non riutilizzata).
- Ripristino indicatore e suono presenza, con heartbeat autenticato limitato alla campagna attiva. Migrazione 100 SQL + tracking Hasura necessari per lo stato online; nessuna modifica a piani o punteggi. Se non installata, stato sconosciuto. Migrazione 099 indipendente.

## v3.3 — correzione rotte navali (attivazione Nhost 099 richiesta)
- Audit cartografico completo: 820 coppie / 1.640 rotte, 206 coppie corrette (412 direzioni). Eliminati settori intermedi superflui e verificato corridoio meridionale senza Egeo entro +10% della lunghezza minima cartografica. 19 differenze che aggiungerebbero settori conservate per non introdurre passaggi artificiali. NM di gioco invariati. L'app mantiene le rotte 097 fino al protocollo 099 coerente in bootstrap e read. Migrazione transazionale con verifica integrale della matrice, salvaguardia piani confermati e salvataggi, riallineamento scorte e validazione dei piani attivi.

## v3.2 — composizione sulle frecce
- Piccole sigle con quantità di navi e stormi sulle frecce di provenienza, colore della rotta e contorno bianco. Tratti navali aggregati: composizione dei soli porti contribuenti; rotta convoglio: navi organiche, scorte identificate sulle proprie frecce. Le etichette seguono drag e zoom e cercano spazio libero. Nessuna modifica alle missioni o a Nhost.

## v3.1 — accostamento dei riquadri allo zoom corrente
- Corretto il controllo delle collisioni durante il drag: usa le dimensioni effettivamente visibili, non quelle nominali della carta. Le posizioni manuali già convalidate non vengono scartate dal layout automatico al ricaricamento. Le frecce non bloccano gli spostamenti. Riducendo lo zoom, riquadri molto vicini possono sovrapporsi visivamente; ripristino automatico disponibile. Nessun aggiornamento Nhost.

## v3.0 — icona aereo centrata e trascinamento senza ostacoli delle frecce
- Icona sopra il titolo Supporto aereo, centrata. Rotte non interattive e libere di incrociarsi; eliminata la penalizzazione del traffico per le frecce di composizione. Anteprima di trascinamento non bloccata da altri riquadri, rilascio all'ultima posizione valida senza sovrapposizioni di riquadri. Vincolo di settore e percorso convoglio conservati. Nessun aggiornamento Nhost.

## v2.99 — supporto aereo più compatto
- Eliminata la dicitura Indipendente dal riquadro aereo sulla mappa. Intestazione a una riga con icona e Supporto aereo, fascia oro PT immediatamente sotto; dimensioni e bersaglio delle frecce adeguati. TF e regole operative invariate.

## v2.98 — fascia oro per i punti tattici
- Totale PT su fascia oro (#d9ba69), immediatamente sotto il nome della TF o del supporto aereo indipendente e prima della composizione. Dimensioni dei riquadri, calcolo dei PT, posizioni manuali e rotte invariati.

## v2.97 — punti tattici nei riquadri operativi
- Totale PT in grassetto su ogni TF e supporto aereo indipendente; le TF includono stormi associati e imbarcati, dettaglio navale/aereo nel tooltip. Convogli: composizione e punti per tratta, scorte incluse. I PT provengono dal catalogo, senza alterare ricognizione o punteggi strategici. Valore non disponibile indicato con — PT. Dimensioni riquadri adeguate, drag e rotte invariati.

## v2.96 — selezione multipla delle navi per porto nella task force
- Nel selettore delle navi ogni porto ha il comando Seleziona tutte / Deseleziona tutte e il conteggio selezionate/compatibili. Il comando usa tutte le navi compatibili del porto, anche se nascoste dai filtri; mantiene le selezioni degli altri porti, rispetta il limite di 100 navi e conserva le verifiche di missione, autonomia e capacità. Nessun aggiornamento Nhost.

## v2.95 — trascinamento grafico dei riquadri sulla mappa
- Drag con mouse su TF e supporto aereo indipendente nel proprio settore; convogli agganciati alla tratta. Frecce aeree e navali aggiornate in anteprima e ricalcolo marittimo al rilascio. Disposizione salvata localmente per campagna/fazione/stagione, con ripristino automatico. Nessuna modifica al piano o al database; verifica browser da eseguire.

## v2.94 — grafica supporto aereo indipendente
- Il supporto aereo non associato a TF usa un riquadro con intestazione blu petrolio, icona aereo, titolo Supporto aereo / Indipendente e composizione per tipologia su fondo bianco, in stile TF. Dimensioni del layout e bersaglio delle frecce aggiornati. Nessun cambiamento a stormi associati, missioni o regole Nhost.

## v2.93 — disponibilità aerei in fondo
- La tabella Disponibilità complessiva per modello è spostata dopo aeroporti, idroscali, eventuali riallocazioni e portaerei. Rimane aperta e accessibile anche senza protocollo portaerei. Nessuna modifica alle regole o ai dati.

## v2.92 — gestione e assegnazione casuale delle basi aeree
- La scheda mostra soltanto aeroporti/idroscali della propria fazione nella zona selezionata. Comandi in alto per tutte le basi amiche e per la zona; anche comandi per singola base. Riempimento casuale delle disponibilità compatibili, nel settore fisico se raggiungibile, senza sovrascrivere assegnazioni; svuotamento con conferma degli stormi indipendenti, conservando quelli associati alle TF e imbarcati. Salvataggio manuale e regole server invariati.

## v2.91 — idroscali operativi (migrazione Nhost 098)
- Verifica post-installazione fornita dall'amministratore: 50 basi, 172 slot, 21 idroscali, 126 nuove distanze e protocollo attivo; nessuno stormo da riallocare. Gli idroscali sono esclusivi per IDRO e hanno capacità indipendenti. UI e versione aggiornate, con icone dedicate e anteprima automatica dei raggi; 29 aeroporti terrestri invariati. Posizioni e capacità convenzionali di gioco. Compatibilità con il server precedente mantenuta; collaudo in browser ancora da eseguire.

## v2.90 — raggi aerei di tutti gli stormi della base
- Clic sull'aeroporto proprio: anteprima automatica dei soli modelli effettivamente assegnati, raggruppati per nome con quantità, tipo e raggio in km. Eliminato selettore del modello. Coni suddivisi per modello nelle zone raggiungibili, colore per ruolo; etichette in primo piano e legenda sopra la carta, azzeramento e X conservati. Coni indicativi, non cerchi geografici in scala; regole, piani e Nhost invariati.

## v2.89 — chiusura rapida del raggio aereo
- Accanto al nome del velivolo evidenziato, sopra la mappa, compare una X rossa che cancella soltanto l'anteprima del raggio aereo. Il comando esistente Azzera raggio aereo resta disponibile; entrambi usano la stessa azione locale. Nessuna modifica alle assegnazioni, alle rotte operative o a Nhost.

## v2.88 — selezione zona sincronizzata con il naviglio
- Il clic sul mare o sul nome della zona seleziona subito il settore, azzera il filtro del singolo porto e aggiorna la scheda operativa inferiore (Porti e naviglio / Aeroporti e stormi), mantenendo popup, zoom e trascinamento. Nelle zone prive di porti propri, Naviglio mostra il nome della zona e un avviso esplicito. Nessuna modifica alle assegnazioni, ai piani o a Nhost.

## v2.87 — salvataggio e conferma sopra la mappa
- Salva piano e Conferma piano spostati dalla sezione in fondo alla pagina alla barra superiore della mappa, prima di Raggio task force. Blu per salvataggio, verde per conferma, grigio per azione non disponibile. Riepilogo, stato ed errori del piano riportati sopra la carta; mantenute le mutation, la revisione e la conferma esplicita. Nessuna modifica Nhost.

## v2.86 — navigazione operativa sotto la mappa
- Rimossi i tre pulsanti Comando zona, Ingrandisci zona e Mediterraneo intero dalla barra superiore; zoom e trascinamento restano invariati. Durante la pianificazione, quattro pulsanti sotto la carta: Porti e naviglio, Aeroporti e stormi, Task Force, Riparazioni e cantieri. Dettagli della zona temporaneamente nascosti (`SHOW_ZONE_DASHBOARD=false`), codice conservato. Clic sulle zone, basi e unità invariati. Nessuna modifica Nhost.

## v2.85 — colorazione territoriale della Francia settentrionale
- La regione cartografica 3 è verde (Asse) anche nella stagione iniziale, anziché solo dalla seconda. Invariate tutte le altre colorazioni e l'appartenenza effettiva di porti e aeroporti; modifica esclusivamente illustrativa. Nessuna modifica Nhost.

## v2.84 — comando operativo compatto
- Finestra operativa ridotta a 780 px, intestazione e missioni più basse, nome TF sulla riga del titolo, filtri e riepilogo compatti. Eliminati spazi delle righe vuote; dettaglio delle navi selezionate espandibile. Lista navale più densa, footer e Salva piano ridotti. Stili circoscritti al comando operativo, inclusa vista aerea; gestione porti e altre finestre invariate. Nessuna modifica Nhost.

## v2.83 — salvataggio unico task force e piano
- Rimossi i pulsanti intermedi di aggiunta/aggiornamento TF e Salva TF e assegna stormi. Salva piano valida e include automaticamente la formazione nel piano, invia una sola mutation e chiude la finestra solo dopo il completamento. Passando al supporto aereo, una formazione valida viene preparata localmente e selezionata per l'associazione degli stormi; nessun invio al server fino a Salva piano. In caso di errore la finestra resta aperta, le selezioni e il piano locale vengono conservati; la conferma definitiva resta separata. Nessuna modifica Nhost.

## v2.82 — supporto aereo compatto
- Finestra aerea più stretta, riepilogo su righe separate e lista a densità maggiore. Posizionamento esplicito di tipo, sagoma/nome, disponibilità e comandi −/quantità/+ nella stessa riga; nessuna riga vuota per modelli non assegnati. Informazioni sulle basi effettive e comandi di collegamento restano sotto soltanto quando necessari. Layout mobile adattato. Assegnazione automatica e regole invariate; nessuna modifica Nhost.

## v2.81 — rientro alla base per missioni ordinarie
- Rimossi i selettori di partenza/rientro operativo per pattugliamento, intercettazione e stormi. Il porto di riferimento è automatico; i nuovi stormi usano la base amica compatibile più vicina. La gestione fisica delle basi e la riallocazione di stormi incompatibili restano disponibili. Convogli e scorte conservano itinerari, tratte e rifornimento. I rientri alternativi esistenti non vengono cancellati automaticamente: comando esplicito di ripristino, verifica A/R e salvataggio prima della conferma. Nessuna modifica Nhost; protocollo storico mantenuto per leggere i piani già confermati.

## v2.80 — popup grafico delle basi
- Tooltip SVG personalizzato con lo stesso carattere, colore della fazione e bordo delle etichette permanenti. Dimensioni costanti allo zoom, posizione adattata ai bordi e nessuna interferenza con i clic. Basi vuote e non proprie mostrano soltanto il nome; le basi proprie occupate mostrano anche la composizione o gli slot. Nessun popup di settore marittimo. Nessuna modifica Nhost.

## v2.79 — etichette soltanto per basi occupate
- Per default i porti propri senza navi e gli aeroporti propri senza stormi terrestri hanno soltanto l'icona; il nome appare al passaggio del mouse. Basi non proprie: icone e nome al passaggio, nessuna inferenza sull'occupazione. I flag «Mostra tutti» ripristinano esplicitamente le etichette di tutte le basi della categoria. Clic e gestione invariati. Nessuna modifica Nhost.

## v2.78 — classe e dettagli laterali nelle schede porto
- Stato, PCP e Hull tornano a lato del nome; classe storica sotto il nome nella stessa colonna. Righe compatte con sagome fisse, pulsanti allineati e fallback su due righe solo nelle schede molto strette. Ordinamento naviglio e selettore per tipo, PCP decrescenti, Hull massimo decrescente, classe e nome. Nessuna modifica Nhost.

## v2.77 — correzione grafica delle schede porto nella vista zone
- Layout responsive alla larghezza della singola scheda (container query), non alla finestra del browser. Schede affiancate con larghezza minima 400 px dove disponibile; stato e PCP sotto il nome nelle schede strette, pulsante allineato e sagome a dimensione fissa per ciascun layout. Niente spezzatura lettera per lettera; nome completo disponibile al passaggio del mouse. Finestra di gestione ampia invariata. Nessuna modifica Nhost.

## v2.76 — mappa senza etichetta al passaggio sul mare
- Eliminato il tooltip mobile con il nome del settore e il testo duplicato sopra la mappa. Conservati evidenziazione della zona, nomi fissi, selezione, zoom, informazioni su basi, TF, stormi e autonomia. Nessuna modifica Nhost.

## v2.75 — inserimento multiplo delle navi nei porti
- Selezione tramite checkbox, mantenuta attraverso la ricerca; riepilogo aggiornato di unità selezionate, PCP impegnati e residui. Selezioni incompatibili disabilitate; possibilità di deselezionare tutto. Un unico pulsante aggiunge tutte le unità in una modifica locale atomica, con validazione delle regole esistenti e salvataggio del piano invariato. Nessuna modifica Nhost.

## v2.74 — allineamento e scala delle sagome nei porti
- Griglia uniforme nelle schede porto e nella finestra di gestione: sigla, sagoma e nome, stato/capacità e comando di rimozione. Il contenitore grafico delle navi ha dimensioni fisse indipendenti dalla lunghezza del nome; stessa sagoma e stessa scala per le navi della stessa classe. Adattamento per schermi stretti. Nessuna modifica alle immagini, al catalogo o a Nhost.

## v2.73 — gestione diretta dei porti dalla mappa
- Clic su simbolo o etichetta del porto, o sul nome nella tabella: finestra di gestione per i porti propri con capacità PCP occupata/libera, navi assegnate, aggiunta/rimozione e trasferimenti secondo le regole esistenti, aggiornamento dopo modifiche locali e salvataggio del piano. Porti avversari e neutrali: solo nome, zona e fazione; nessuna occupazione o composizione. Piano bloccato in sola lettura. Nessuna modifica Nhost.

## v2.72 — composizione navale compatta nei porti
- Le etichette dei porti propri mostrano quantità per tipo (es. 2 BB - 1 CL - 4 DD), includendo le stesse navi assegnate e non affondate del conteggio precedente. Le composizioni lunghe vanno a capo; i porti vuoti mostrano 0 navi. Nessuna composizione per porti nemici o neutrali. Etichette aeroportuali invariate. Nessuna modifica Nhost.

## v2.71 — mappa essenziale
- Il pannello informativo sotto la carta è temporaneamente disattivato (`SHOW_MAP_FOOTER=false`): istruzioni, diagnostica delle rotte, riepiloghi TF, tabella autonomia, legenda, pulsanti delle zone e nota cartografica. Conservati integralmente carta interattiva, comandi superiori, coni, rotte e gestione operativa. Nessuna modifica Nhost.

## v2.70 — tre missioni navali
- Pattugliamento, Intercettazione e Scorta Convoglio sono le sole categorie di missione negli editor e nel riepilogo. Scorta Convoglio ha due modalità: nuovo convoglio principale e aggregazione a una tratta di un convoglio esistente. Conservati i ruoli tecnici `convoglio` e `scorta` nel piano Nhost, i colori delle rotte, le autonomie e gli ingressi in battaglia; nessuna migrazione o conversione dei piani.

## v2.69 — etichette di porti e aeroporti
- Nomi delle sole basi della propria fazione per impostazione predefinita; due checkbox indipendenti «Mostra tutti i porti» e «Mostra tutti gli aeroporti». Simboli pubblici e dettagli al passaggio del mouse restano disponibili, senza esporre occupazione avversaria. Le rotte e i coni aerei non dipendono più dal filtro etichette. Nessuna modifica Nhost.

## v2.68 — sei zone operative (Nhost 097)
- Mar di Sardegna accorpato al Mediterraneo Occidentale; Mar di Sicilia e Mar Ionio accorpati nel Mediterraneo Centrale (ID interno ionio). Sei poligoni, sette collegamenti, 41 porti, 29 aeroporti. Matrici navali e 1640 rotte corrispondenti alla migrazione 097 confermata; politica MIN per le distanze operative delle aree accorpate. Le vecchie definizioni restano nel repository per i test e la compatibilità storica, non sono usate per la mappa operativa. Richiede Nhost 097.

## v2.67 — rotta unica del convoglio
- La rotta viola tratteggiata conserva il percorso marittimo calcolato tra i porti, senza deviazioni attorno ai riquadri. Ogni riquadro di passaggio è ancorato alla propria rotta, preferibilmente vicino al centro del settore; in caso di spazio insufficiente usa un collegamento grafico breve. I rinforzi da altri porti raggiungono il porto di partenza del convoglio, senza duplicare la tratta offshore. Le TF non convoglio mantengono il layout allineato. Nessuna modifica alle regole o a Nhost.

## v2.66 — TF allineate per settore
- Tutti i riquadri dello stesso settore, inclusi convogli e scorte, vengono collocati come un unico blocco centrato sulla parte marittima. Una colonna è preferita per 1–3 TF, con alternative orizzontali e griglie compatte per gruppi maggiori. Le dimensioni possono essere ridotte mantenendo composizione e fascia aerea. Se un blocco completo non entra, si mantiene il maggiore sottogruppo allineato e si cerca spazio vicino per il resto. Nessuna modifica alle meccaniche o al database.

## v2.65 — mappa operativa più pulita
- Rimosse le etichette numeriche dalle frecce di aggregazione navali e aeree. Le frecce aeree e le punte adottano il colore della fascia degli stormi (#203b4c), con arrivo sul suo bordo esterno e ricalcolo allo zoom. Le TF, comprese le proiezioni dei convogli, sono disposte vicino al centro marittimo di ogni settore compatibilmente con gli spazi disponibili. Nessuna modifica alle regole o al database.

## v2.64 — forza del convoglio per settore
- Un riquadro viola per ogni passaggio della rotta (anche ripetuto), con navi organiche, scorte effettivamente assegnate al tratto e stormi associati presenti nel settore. I riquadri non duplicano le TF nel piano. Dettagli per passaggio, riepilogo completo anche quando la mappa è affollata; frecce aeree verso il riquadro del proprio settore. Le scorte conservano il proprio riquadro per la gestione. Nessuna modifica Nhost.

## v2.63 — posizione dei convogli verso la destinazione
- Il riquadro del convoglio è collocato nell'ultimo settore operativo, in prossimità dell'ultimo tratto della rotta verso il porto di arrivo. Posizionamento individuale con priorità e controllo di sovrapposizioni; confluendo verso il riquadro si mantiene la sequenza dei settori del convoglio. Nessuna modifica alle zone di avvistamento, alle regole dei convogli o al database Nhost.

## v2.62 — confluenza delle rotte navali
- I gruppi della stessa TF provenienti da porti differenti confluiscono su una linea unica quando condividono un punto della rotta marittima e la medesima sequenza residua dei settori. Le etichette riportano il numero cumulativo delle navi; un’unica freccia terminale indica la TF. Le altre TF, il transito dei convogli, le rotte aeree e le regole del database restano separati. Test sintetici per confluenze progressive e percorsi incompatibili.

## v2.61 — nomi delle navi sui coni di autonomia
- Per la TF selezionata, ogni cono blu mostra i nomi delle navi del porto di partenza che hanno autonomia sufficiente per il settore (anche con rientro alternativo). Contorno continuo se tutta la TF è in autonomia, tratteggiato se solo una parte. Etichette compatte a dimensione costante, elenco completo al passaggio del mouse e nel riepilogo espandibile. Nessuna modifica alle validazioni delle missioni o a Nhost.

## v2.60 — rientri alternativi operativi (richiede migrazione Nhost 096)
- Il protocollo alternate-return-v260 deve essere presente in bootstrap e read. Senza 096, resta attiva soltanto la simulazione precedente. Con 096, il comando zona permette di impostare il porto di arrivo della TF per pattugliamento/intercettazione e aeroporto di arrivo per stormi terrestri nuovi o esistenti, con budget andata + ritorno e prenotazione prudenziale di capacità.
- Dopo conferma del turno, i sopravvissuti navali vengono assegnati alla base di arrivo; gli stormi terrestri trasferiti sopravvissuti e ancora compatibili vengono riproposti nella nuova base. Le missioni ordinarie degli stormi mantengono il precedente reset stagionale. Convogli/scorte mantengono il sistema precedente di destinazione/rifornimento. Frecce di rientro sulla mappa. Migrazione e test SQL da effettuare privatamente, non inclusi nel repository.

## v2.59 — simulazione rientro alternativo (sola lettura)
- Nella mappa, selezionando una TF di pattugliamento/intercettazione o un modello aereo da un aeroporto, si può simulare una base amica di arrivo. Calcolo andata + rientro entro il budget esistente; porti compatibili per grado e PCP, aeroporti con slot libero. I coni mostrano le zone simulate. Nessuna modifica al piano, alle rotte effettive o al database.
- Rientro operativo, salvataggio e risoluzione non ancora attivi. Per la migrazione 096 usare Verifica_Rientri_v259.ps1 in sola lettura e conservare privatamente il risultato.

## v2.58 — provenienza degli stormi sulla mappa
- Frecce rosse tratteggiate dagli aeroporti effettivi degli stormi terrestri propri verso il riquadro aereo o la TF nel settore operativo assegnato. Raggruppamento per base, settore e TF; numero A = stormi. Gli imbarcati non generano frecce da aeroporti. Per TF multizona con riquadro altrove la freccia indica il settore effettivo.
- Frecce e contatori seguono lo zoom come le rotte navali; interruttore Rotte task force e aerei. Nessuna modifica alle regole, alle assegnazioni o a Nhost. Rientro in basi alternative non ancora implementato.

## v2.57 — colori e modello dei coni operativi
- Coni navali blu, coni aerei rossi tratteggiati con nome del modello in una piccola etichetta rossa semitrasparente a testo bianco. Etichette a dimensione costante durante lo zoom; posizionamento lungo il cono con riduzione delle sovrapposizioni e senza intercettare i clic. Nessuna modifica alle regole, alle origini dei coni o a Nhost.

## v2.56 — coni operativi dalle basi
- Sostituiti i puntini verdi/grigi con coni navali verde petrolio dai porti effettivi delle navi della TF selezionata verso le zone raggiungibili A/R da tutti i gruppi, e coni aerei azzurri tratteggiati dall'aeroporto del modello selezionato. Nessun cono fuori raggio.
- Sovrapposizioni traslucide sotto nomi, contatori e rotte, senza intercettare i clic; coni navali ritagliati sul mare. Geometria indicativa per zone, non un nuovo calcolo di autonomia. Nessuna modifica alle regole o a Nhost.

## v2.55 — dimensioni tattiche indipendenti dallo zoom
- Riquadri TF, stormi indipendenti, testo delle rotte e contatori numerici mantengono la dimensione della vista d’insieme a ogni livello di zoom. Stesse posizioni centrali sulla carta; spessore, frecce e tratteggio non si ingrandiscono. Le frecce verso le TF vengono ritagliate sul nuovo bordo, mantenendo il percorso marittimo. Etichette delle basi evitano gli ingombri aggiornati. Nessun aggiornamento Nhost.

## v2.54 — leggibilità dei porti e degli aeroporti
- Simboli e testi di porti/aeroporti in pixel dello schermo, indipendenti dallo zoom: ancora circolare e aereo quadrato. Disposizione congiunta di simboli ed etichette; in caso di affollamento rimangono i simboli cliccabili, i nomi si aggiungono quando c’è spazio. Nomi dei porti minori automatici da 150% di zoom.
- Ricalcolo alla variazione della vista e della dimensione della carta, mantenendo le posizioni geografiche, i dati privati e la navigazione esistente. Riquadri TF, nomi marittimi e rotte invariati. Nessun aggiornamento Nhost.

## v2.53 — trascinamento mappa con tasto sinistro
- Trascinamento con tasto sinistro o centrale. Soglia di 5 pixel per distinguere il clic; blocco del clic al termine del trascinamento. Zoom, selezione, aeroporti e regole invariati. Nessun aggiornamento Nhost.

## v2.52 — aeroporti e navigazione mappa
- 29 aeroporti con simbolo aereo, proprietà, capacità e occupazione solo delle basi proprie. Dettagli per aeroporto; zone raggiungibili dal modello selezionato secondo matrice Nhost 095. Coordinate cartografiche indicative derivate dalle coordinate strategiche 095, ancorate ai porti vicini; nessuna modifica alle distanze.
- Zoom 100–500% centrato sul cursore, trascinamento con tasto centrale, reset Mediterraneo intero. Tutti gli elementi restano nella scena SVG durante lo zoom; popup e selezione TF invariati. Nessun aggiornamento Nhost.

## v2.51 — supporto aereo strategico (richiede migrazione 095)
- Client compatibile con il server precedente: fino al marker air-operations-v251 mostra v2.50 · 095 da attivare e mantiene le vecchie regole.
- Raggio operativo per modello, base fisica distinta da settore operativo, distanze di riferimento dal server, 4 stormi terrestri per TF (imbarcati esclusi), avvistamento graduato, estrazione indipendenti D6 4+ server-side. Possibilità di scegliere base e riallocare stormi esistenti senza cancellarli.
- Valori iniziali di bilanciamento, non raggi storici misurati. Migrazione e verifica Nhost tramite pacchetto amministrativo 095 fornito al proprietario; nessun admin secret in repository.

# Campagna W@S Mediterraneo — v2.68 (Nhost)

## Novità v2.50
- Ripristinato il piccolo popup non modale vicino al clic sulle zone di mare, sui nomi delle zone e nella lista zone, con apertura esplicita del comando operativo. Restano invariati i collegamenti diretti ai dettagli TF e alla gestione aviazione, nonché i riquadri della v2.49. Nessuna modifica Nhost.

## Novità v2.49
- Riquadri TF variante B: descrizione della missione in maiuscolo, in piccolo sopra il nome della TF nella fascia colorata. Altezza aumentata di 10 px anche nella variante compatta, con larghezza adattiva; composizione navale, sigle e sagoma aerea invariate. Nessuna modifica Nhost.

## Novità v2.48
- Ripristinata la sagoma aereo bianca nella fascia del supporto aereo associato a ogni TF, anche nei contatori compatti. Sigle e quantità invariate; altezza invariata, larghezza adattata all'icona. Nessuna modifica Nhost.

## Novità v2.47
- Mappa: contatori TF compatti con composizione sintetica e sigle/totali per ruolo degli stormi associati anche nella variante ridotta; aviazione indipendente per sigle. Clic sul mare apre il comando operativo; clic TF apre solo dettagli della formazione, con editor dedicati naviglio e supporto aereo, eliminazione e salvataggio. In editor TF non si può creare altre forze, cambiare destinatario aereo o svuotare l'intera zona. Per convogli/scorte multizona selezione settore aereo nella scheda TF. Regole e Nhost invariati.

## Novità v2.46
- Comando operativo, supporto aereo: rimossi i pulsanti Compila automaticamente TF e Svuota tutti. Restano Svuota zona, Svuota TF, assegnazione manuale e collegamento/scollegamento. Nessuna modifica Nhost; migrazione 094 della v2.45 ancora necessaria se non installata.

## Novità v2.45
- Rotte dei convogli: corrette 235 coppie di porti (470 direzioni) dove il passaggio nello Stretto di Messina riduce il percorso, ricostruito sulla maschera marina originale (220.057 pixel). Distanze strategiche ridotte del detour stimato, arrotondato a 25 NM; invariate le altre rotte e le distanze di pattugliamento. Matrice nuova attiva soltanto dopo SQL 094 e marker Nhost messina-v1. Script transazionale con controlli sulle scorte e sui piani esistenti; nessuna riscrittura dello storico o dei salvataggi. Eseguire Attiva_Messina_v2.45.ps1.

## Novità v2.44
- Cartografia: le rotte dirette Tirreno–Ionio e inverse attraversano lo Stretto di Messina tramite un passaggio calibrato sulla mappa, anche se il raster chiude il canale. Nessuna modifica delle matrici strategiche, distanze o regole Nhost; le rotte registrate via Mar di Sicilia restano tali. Verificato il passaggio nei due sensi su maschera di prova, con conservazione dei punti nella semplificazione.

## Novità v2.43
- Comando operativo: quattro missioni affiancate, riepilogo dinamico delle navi selezionate raggruppato per tipo e ordinato per valore PT (gruppo con nave più costosa per primo), distanza accanto al porto e rossa fuori zona. Aviazione: elenco più compatto, nomi e quantità ingranditi, sigle e colori originali v1.84, rimosse compilazioni automatiche globale e di zona (resta quella specifica TF). Validazioni e salvataggi invariati.

## Novità v2.42
- Comando operativo semplificato: eliminati i tre contatori iniziali, azioni centrali più grandi per task force e supporto aereo, selettore missione evidenziato, navi compatibili raggruppate per porto in ordine di distanza (numero minimo di settori adiacenti, poi miglia nautiche verso la zona), task force esistenti in sezione richiudibile. Pulsante Salva piano in evidenza a fondo dialogo; validazioni, assegnazioni, salvataggi e Nhost invariati.

## Novità v2.41
- Popup delle zone: 190 px, non modale, senza oscuramento; vicino al clic con riposizionamento ai bordi. Chiusura con X, Esc o clic esterno; comando operativo e collegamenti diretti TF/aviazione invariati. Solo frontend, nessuna migrazione Nhost.

## Novità v2.4
- Autonomia nominale per classe, budget di missione del 60%, raggio di pattugliamento A/R del 30%; la nave con autonomia minore limita la task force. Stime non documentate contrassegnate da *.
- 41 porti, 12 zone, 492 distanze e 1640 rotte indicative. Pattugliamento e intercettazione fuori zona base, convogli multizona, scorte integrali o parziali, trasferimenti compatibili con il budget di sola andata.
- Opzione rifornimento in porto amico compatibile; mappa con zone raggiungibili, catalogo Naviglio con autonomia e raggio, simulatore privato.
- Nhost: protocollo naval-range-v1, migrazione 079 confermata dal log di installazione, validazione server e contatti multizona; una battaglia per stagione e obiettivo convoglio per zona di origine. Gli stormi imbarcati seguono la portaerei. Non modifica automaticamente i piani salvati.
- Backup PostgreSQL e metadata verificati in lettura; ripristino su clone e collaudo browser autenticato ancora da eseguire. Distanze e parte delle autonomie restano stime di gioco.


## Novità v2.3
- Naviglio / Porto: selettore grafico per gli slot liberi con sagome originali, sigla, nome, Hull massimo, PCP e PT; ricerca per nome o tipo, ordine per classe e Hull decrescente, poi PT decrescenti e nome.
- Stessi vincoli di disponibilità e compatibilità v2.2, stesso salvataggio del piano. Modifica solo frontend: nessuna migrazione SQL.

La documentazione sottostante include la cronologia della versione legacy v1.84.

Campagna navale 1940–1943 per due fazioni: Axis (Regia Marina) e Allies (Royal Navy).
Frontend statico GitHub Pages; dati PostgreSQL, autenticazione Nhost e API Hasura GraphQL.
Nessun Google Apps Script attivo e nessun servizio a pagamento richiesto da questo rilascio.

## Funzioni
- Login, logout, tema e favicon dinamico per fazione.
- Porto e cataloghi privati: assegnazioni, compilazione casuale, modifica delle unità.
- Estrazione riproducibile da seme, esiti, doppia conclusione e rapporti post-battaglia.
- Storico, punteggi, avanzamento con conferma di entrambi, salvataggi nominati e automatici.
- Ripristino e reset con doppia approvazione e backup preventivo; punteggio iniziale di scenario.
- WebSocket sullo stato condiviso, polling di riserva, protezione dei campi attivi.

## Struttura del repository
Vedere [docs/REPOSITORY.md](docs/REPOSITORY.md) per la divisione common/axis/allies, l’ordine dei fogli di stile e l’inventario. Avvio da index.html, senza build.

## Novità v1.84
- Profilo Newfoundland 1943 per la sottoclasse Crown Colony (Ceylon): WebP approvato (528 × 152, trasparenza preservata), derivato dal profilo Fiji con sostituzione localizzata della torre X con un impianto AA. Disponibile in catalogo, Porto, Battaglia e rapporti, anche per Ceylon e Uganda. Profilo Fiji e dati di gioco invariati. Nessuna migrazione Nhost.

## Novità v1.83
- Battaglia: una formazione salvata sotto 150 o sopra 280 punti può essere riestratta con seme casuale nuovo senza consenso avversario. I limiti inclusivi, i 500 tentativi, le autorizzazioni per le formazioni in intervallo e per l'annullamento, e i salvataggi esistenti non cambiano. Le richieste pendenti vanno chiuse prima dell'estrazione libera. La conclusione fuori intervallo resta disponibile per evitare blocchi con porti insufficienti. Attivare SQL 034 sul Nhost già aggiornato a 032/033; nessuna modifica dei metadati Hasura.

## Novità v1.82
- Solo Supporto Extra No CV (CV1/IFCV1, entrambe le fazioni): dopo l'attivazione con due aerei operativi, 60% uno scelto casualmente (30% per ciascuno) e 40% entrambi. Con una sola casella valida esce l'unico aereo. Portaerei operativa e gruppo imbarcato invariati; probabilità di attivazione, correttivi dei rinforzi e regola AIR ripristinata nella v1.81 invariati. Nuovo identificatore cache per distinguere questa v1.82 dalla precedente annullata. Nessuna migrazione Nhost.

## Novità v1.81
- Battaglia: gli esiti vengono attribuiti all'esemplare identificato dalla posizione nel gruppo, non alla prima unità con lo stesso nome. Corrette le selezioni degli aerei duplicati sulla portaerei, anche nell'ultima casella e nei rinforzi. Il formato dei dati Nhost, le formazioni esistenti, il motore di estrazione e le autorizzazioni non cambiano. Nessuna nuova migrazione SQL richiesta.

## Novità v1.80
- Battaglia: nuova richiesta distinta Annulla battaglia. L’altra fazione può approvare o rifiutare; l’approvazione cancella atomicamente soltanto la formazione del richiedente, compresi seme, log ed esiti provvisori. Nessuna estrazione automatica; porto, turno, storico, punteggi e formazione avversaria invariati. Richiesta monouso, legata alla revisione, incompatibile con una richiesta di nuova estrazione simultanea della stessa fazione. La vecchia mutation di approvazione non può approvare annullamenti. Attivazione Nhost 032/033 dopo 028/029.

## Novità v1.79
- Supporto aereo AIR: aerei Imbarcati esclusi da selezione, compilazione casuale e motore di estrazione; riconoscimento anche delle rappresentazioni precedenti di carrierOnly. Segnalazione e pulizia esplicita di eventuali assegnazioni incompatibili, senza modificare le battaglie in corso. Gli Imbarcabili restano selezionabili.
- Gestione campagna: Sovrascrivi sui punti manuali e sugli archivi compatibili non di sistema. Nome e ID invariati, contenuto completo di entrambe le fazioni e data aggiornati atomicamente; backup automatici e reset protetti. Blocco in presenza di richieste o configurazione iniziale. Per attivare i controlli SQL e la sovrascrittura, applicare la migrazione privata 030 e i metadati Hasura 031.

## Novità v1.78
- La formazione estratta non si può scartare o rigenerare liberamente. La fazione avversaria riceve una richiesta senza dettagli della formazione; può autorizzare o rifiutare. Il consenso è monouso, legato a turno e revisione, revocabile prima dell’uso. Esiti e conclusione della propria battaglia sospesi nell’interfaccia durante una richiesta propria. Nessun cambiamento al motore di estrazione.
- Attivazione server: SQL privato 028 e metadati Hasura 029. Senza migrazione il frontend resta accessibile e non propone una rigenerazione libera. Modulo auth e config mantengono gli stessi riferimenti della v1.76.

## Novità v1.77
- Reset con scelta tra porto standard e personalizzato. Dopo doppia approvazione, editor privato dello stato iniziale degli scafi in servizio, conferma atomica e irrevocabile per fazione, blocco delle battaglie fino alla conferma di entrambe. Stati gestiti dal motore originale dopo la configurazione; le riparazioni iniziali seguono la finestra originale dal turno di partenza. I reset standard continuano a usare la mutation esistente.
- Attivazione del porto personalizzato: migrazione privata Nhost 026 e configurazione Hasura 027, da applicare separatamente. Nessuna modifica dei dati correnti al deploy frontend; senza migrazione il reset personalizzato non viene inviato. Login e riferimenti del modulo auth v1.76 invariati.

## Novità v1.76
- Corretto il disallineamento delle URL dei moduli ES: main e API condividono la stessa istanza del modulo auth (e config). Ripristinato il passaggio della sessione di login alle API. Regolamento ingrandito della v1.75 mantenuto; nessuna modifica al database.

## Novità v1.75
- Regolamento: caratteri più grandi per entrambe le fazioni (testo 17 px, tabelle 16 px, titoli 20 px), interlinea aumentata e scorrimento orizzontale delle tabelle su schermi stretti. Contenuti, motore e database invariati.

## Novità v1.74
- Regole di estrazione riorganizzate in sei fasi: diagramma di flusso, significato dei tiri, probabilità condizionate di assenza/parziale/completa, ordine e condizioni dei rinforzi, percentuali dopo entrambi i correttivi, controlli finali e CL4. Esempi numerici e nomi delle squadre della fazione corrente. Documentazione esplicita dei casi limite; formula C indicata come attiva dopo conferma dell'utente. Nessun cambiamento al motore o al database.

## Novità v1.73
- Regole: nuova formula C del punteggio, C = 1 + 0,5 × (C₀ − 1), con C₀ = max(1, rapporto totale + rapporto prima ondata / 30). Punteggio = danni inflitti × C / 30. Nessun tetto.
- L'attivazione del calcolo richiede lo script privato 025 su Nhost, che modifica soltanto le due assegnazioni del coefficiente nella funzione di conclusione esistente e non riscrive lo storico. La pubblicazione frontend non attiva il calcolo. Motore estrazioni invariato.

## Novità v1.72
- CL4: qualifica «Gruppo speciale incrociatori», con indicazione della composizione 2 CA/CL + 4 CA/CL o DD nel Porto e nelle Regole. Nomi degli ammiragli, composizione esistente, probabilità e motore di estrazione v1.71 invariati.

## Novità v1.71
- Motore battaglie C: dipendenze basate sulle unità realmente estratte, scorta indiretta DD verificata nella prima ondata e nella formazione definitiva, rinforzi facoltativi modulati al 100/85/65/40/20/0% della probabilità originale in base ai punti già in mare. I soli rinforzi BB/CV, quando la prima ondata è leggera, conservano il 35% della probabilità già modulata; il supporto extra senza CV resta escluso dalla penalizzazione.
- Limite 150–280 invariato; dopo 500 tentativi conserva la formazione valida più vicina al limite. Non accetta formazioni vuote o prive di DD se contengono BB/BC/CV. Se non esistono candidati validi, chiede di verificare il porto.
- Sezione Regole con tiri, percentuali condizionate, ordine e ruolo delle squadre. Qualifiche visive nel Porto, nomi e ID Nhost invariati. I semi dipendono dalla versione del motore, le formazioni già salvate non sono rigenerate. Formula punteggio e compatibilità del campo primaOndata con Nhost conservate.

## Novità v1.70
- Presenza: controllo ogni 3 secondi dopo la risposta Nhost, con rallentamento automatico in caso di errori. Suono ascendente al passaggio Offline → Online e discendente al passaggio Online → Offline; nessun suono alla prima rilevazione, per segnali ripetuti o stato sconosciuto. Pulsante audio nella testata, preferenza locale persistente. Nei browser è richiesta una prima interazione per abilitare l'audio.
- La scadenza server in caso di chiusura improvvisa resta 45 secondi fino all'applicazione dello script privato facoltativo che la riduce a 20 secondi. Nessun cambiamento ai dati o alle regole della campagna.

## Novità v1.69
- Indicatore presenza avversaria in entrambe le testate: verde Online, rosso Offline, grigio Sconosciuto. Segnale ogni 15 secondi, scadenza 45 secondi sul server, ultimo contatto nel tooltip; più schede gestite separatamente.
- Canale presenza indipendente dalla sincronizzazione della campagna, dal login e dalle revisioni di gioco. In caso di errore o migrazione mancante l'indicatore resta grigio. Richiede attivazione privata SQL e metadati Hasura della funzione `campaign_presence_ping`; nessuna credenziale nel repository. Nessun cambiamento alle regole o ai dati della campagna.

## Novità v1.68
- Catalogo aerei: Terrestre (LAND BASED), Idrovolante (IDRO), Imbarcabile (terra e portaerei) e Imbarcato (solo portaerei). Etichette, filtri e ordinamento aggiornati per entrambe le fazioni.
- Porto, compilazione casuale e generazione delle battaglie verificano la compatibilità operativa; l'impiego esclusivo imbarcato richiede una portaerei operativa assegnata. Gli slot di supporto senza CV escludono gli aerei Imbarcato. Le assegnazioni incompatibili con una modifica della base devono essere liberate prima del salvataggio. Gli idrovolanti conservano le regole precedenti.
- Compatibilità con Nhost: Imbarcato è rappresentato da base IMBARCABILE e carrierOnly:true nel JSON del catalogo. Il client verifica la categoria restituita dal salvataggio. Nessuna riclassificazione automatica del catalogo esistente. Il collaudo della persistenza sul Nhost attivo e l'applicazione del vincolo direttamente lato server restano da verificare; non sono state cambiate le funzioni SQL o le autorizzazioni.

## Novità v1.67
- Testata Allies: scena approvata ridimensionata uniformemente (circa 71%) e rialzata, mantenendo scafo, aerei e stemma sopra la targa. Estensione del paesaggio periferico con un nuovo fondale marino, senza specchiature. Cornice, targa, nodo, posizione delle bandiere e ingombro 1916 × 821 invariati rispetto alla geometria Axis. Banner precedenti conservati.
- Nessuna modifica a Nhost, alla logica di gioco o alla grafica Axis.

## Novità v1.66
- Testata Allies riportata alla struttura speculare Axis: unico riquadro 1916 × 821, stessa cornice originale, stessa posizione della targa, del nodo e delle bandiere. Eliminati blocchi separati e fasce laterali. Titolo Royal Navy e insegne di fazione.
- Fondale approvato v1.64 invariato; mascherate le linee della cornice già presenti nell'immagine. La targa originale si sovrappone parzialmente alla parte inferiore dello scafo, senza ricostruire il mare. Nessuna modifica a Nhost o alla grafica Axis.

## Novità v1.65
- Ingombro complessivo della testata Allies identico ad Axis (1916 × 821, targa inclusa). Disegno e targa organizzati in due righe entro un unico contenitore; immagine originale v1.64 ridotta uniformemente con fasce blu laterali, senza ricostruzioni del mare, deformazioni, ritagli o sovrapposizioni. Allineato anche il margine superiore mobile.
- Nessuna modifica al banner sorgente, alla grafica Axis, alla logica della campagna o a Nhost.

## Novità v1.64
- Testata Allies: immagine approvata originale completa, convertita in WebP qualità 96 senza ritagli, prolungamenti, ripetizioni o alterazioni della composizione. Proporzioni 1916 × 821; targa e bandiere in fascia separata sotto il disegno, per non coprire le navi. La testata complessiva è più alta. Versioni precedenti conservate.
- Nessuna modifica alla grafica Axis o alla logica della campagna.

## Novità v1.63
- Nuovo banner Allies approvato: mare più realistico, Swordfish più visibili con contrassegni britannici e incrociatore Town a due fumaioli. Fondale adattato senza deformare le unità, stemma integrato centrato, formato 1916 × 821 e targa originale conservati.
- Banner v1.62 e precedenti conservati. Nessuna modifica a Nhost o alla testata Axis.

## Novità v1.62
- Corretto il residuo della corona Axis sul bordo superiore della testata Allies: ricostruito localmente il bordo con un tratto pulito della cornice originale.
- Stemma Royal Navy sempre centrato, abbassato di 15 pixel nel riferimento 1916 × 821 per evitare il contatto con il bordo. Banner, navi, aerei e testata Axis invariati.

## Novità v1.61
- Testata Allies con dimensioni 1916 × 821, identiche ad Axis, e stemma centrato sull’asse x=958.
- Fondale panoramico ricomposto dall’immagine approvata con ridimensionamento uniforme, traslazione e prolungamento laterale del cielo e del mare; navi e aerei non rigenerati. Stemma ridimensionato per non coprire le unità. Targa, cornice e bandiere riportate alla geometria Axis. Immagine v1.60 conservata.
- Nessuna modifica ai dati Nhost o alla logica della campagna.

## Novità v1.60
- Nuovo banner Allies approvato (WebP ad alta qualità, proporzioni originali), stemma Royal Navy spostato nel cielo libero a sinistra della corazzata e targa abbassata sul mare. Cornice, titolo e bandiere conservati; rimosso il precedente livello dei siluri, già presenti nel nuovo disegno.
- Banner precedente e relativo livello siluri archiviati in `assets/allies/header/old-banner/`.
- Nessuna modifica alla logica della campagna, ai dati Nhost o alla grafica Axis.

## Novità v1.59
- Stato del naviglio: proposta 3, fascia compatta con sigle e conteggi su due livelli, separatori sottili, senza miniature per tipologia. Restano le quattro icone di stato, i totali e le categorie, incluso BC.
- Disposizione adattiva: sette colonne quando lo spazio lo consente, altrimenti due o più righe ordinate. Nessuna modifica ai conteggi, alle regole o a Nhost.

## Novità v1.58
- Stato del naviglio: dettaglio per tipologia sotto i quattro totali esistenti, con micro-badge e sagome di riferimento dei cataloghi Axis/Allies. Incluse tutte le categorie, BC e eventuali tipi aggiuntivi; valori nulli attenuati.
- Conteggi derivati dagli stessi scafi univoci già classificati dal riepilogo; nessun doppio conteggio degli ammodernamenti, nessun intervento sul database.
- Riquadro responsivo, con due o tre colonne di badge in base allo spazio disponibile; totali originali e controlli di sessione preservati.

## Novità v1.57
- Corretto il blocco di accesso causato da URL JavaScript diversi per il modulo di autenticazione tra interfaccia e API. I due moduli ora condividono la stessa sessione.
- Aggiunto controllo di regressione sul riferimento unico al modulo di autenticazione; nessun cambiamento alle credenziali, ai permessi o ai dati Nhost.
- Conservate tutte le miniature e le anteprime di Battaglia e Storico introdotte nella v1.56.

## Novità v1.56
- **Battaglia / Forza in mare**: miniature delle navi e degli aerei realmente estratti, nelle squadre della prima ondata e dei rinforzi. Il profilo viene risolto dal catalogo privato della fazione e riutilizza le immagini già presenti nel Porto.
- **Rapporto post-battaglia e Storico**: le miniature sono visibili per entrambe le flotte **solo dopo la conclusione di entrambe le fazioni**, esclusivamente con i dati pubblicati nel rapporto. Restano invariati i permessi Hasura e il divieto di leggere formazioni nemiche in anticipo.
- **Interazione**: miniature opache su fondo scuro, ingrandimento con mouse o clic/tocco, chiusura toccando altrove o con Esc. Se un profilo manca o la fonte fallisce, il nome resta leggibile senza immagini inventate.
- Nessuna modifica a estrazione, danni, punteggi, dati Nhost o logica di gioco. Esteso il test di regressione di Porto/Battaglia e corretto un controllo immagine con parametro cache obsoleto.

## Novità v1.55
- Corretto l'errore di sintassi JavaScript introdotto nella v1.54 che impediva l'inizializzazione dell'app e il funzionamento del pulsante Accedi.
- Aggiornato il versionamento delle risorse JavaScript a v1.55, evitando che il browser riutilizzi la precedente copia difettosa in cache.
- Conservate le semplificazioni dell'interfaccia della v1.54 e la sincronizzazione Nhost, senza alterare dati, autorizzazioni e regole di gioco.

## Novità v1.54
- Nelle testate Axis e Allies «Aggiorna dati» è stato rinominato «Ricarica», mantenendo la ricarica manuale da Nhost come funzione di riserva.
- Rimosso il pulsante «Aggiorna dati» duplicato nella sezione Battaglia; quando il rapporto è in elaborazione, il testo indica il controllo automatico degli aggiornamenti.
- Sincronizzazione WebSocket, polling HTTP di riserva, dati privati e regole della campagna invariati. Nessuna migrazione Nhost.

## Novità v1.53
- Corretto il contrasto delle miniature **navali** nel Porto: i profili bianchi o azzurro chiarissimo erano quasi invisibili sul fondo grigio della v1.52.
- Sfondo blu notte e contrasto maggiore per le sagome; larghezza anteprima nella casella da 46 a 64 px (52 px su schermi piccoli), ingrandimento da 260×136 a 360×176 px.
- Altezza delle miniature, spaziatura tra le caselle e tra le squadre, colonne del Porto e salvataggi Nhost invariati. Il selettore delle unità si adatta alla maggiore larghezza della miniatura.
- Segnalazione visiva assente solo dove il catalogo non dispone di un profilo storico o la sorgente remota fallisce; non viene sostituita da una sagoma inventata.

## Novità v1.52
- Corretto il difetto visivo della v1.51: rimosse le miniature semitrasparenti dietro al testo e ai menu, che rendevano irriconoscibili sagome e aerei.
- Ogni casella occupata con un profilo disponibile mostra una **miniatura opaca e nitida** in una piccola area distinta dalla selezione; passando il mouse, usando il focus da tastiera oppure toccandola compare un'anteprima ampliata (senza spostare le caselle).
- Clic o tocco sull'anteprima per aprire/chiudere, clic altrove o Esc per chiudere; nessuna miniatura sulle caselle libere, nessun segnaposto generico.
- Griglia del Porto, margini, distanze fra squadre e altezza delle righe invariati. Solo il menu di selezione diventa leggermente più stretto per ospitare la miniatura. Nessuna modifica ai dati Nhost o alle regole di gioco.

## Novità v1.51
- Nel Porto le caselle occupate mostrano una sagoma navale o una miniatura aerea tratta dai rispettivi cataloghi Axis/Allies. Vengono riutilizzati i profili esistenti: locali con priorità, Navypedia come riserva per le navi, soltanto miniature locali per gli aerei.
- Immagini decorative a bassa opacità e posizionamento assoluto, dietro nomi e controlli, senza alterare spaziatura, larghezza, altezza, margini, gap o colonne delle squadre. L'errore di caricamento rimuove l'immagine senza lasciare elementi rotti.
- Invariate selezione, modifiche e salvataggi Nhost; non cambiano le assegnazioni, le navi, gli aerei o le regole della campagna. Test aggiunti in `tests/check-port-visual.mjs`.

## Novità v1.50
- Completata la copertura grafica dell'**Asse: 20/20 modelli** con la miniatura sintetica approvata del **CANT Z.506 Airone**, in WebP trasparente 320×160 ottimizzato, nella cartella `assets/axis/aircraft/z506.webp`.
- Aggiunto il collegamento `Z506` nel registro Axis e alias per `CANT Z.506 "AIRONE"`, `CANT Z506B`, `CRDA CANT Z.506`, `Z.506 Airone`, `Airone`; espressamente distinta la famiglia Z.1007. Conservata la scelta manuale `profileKey`.
- Verifica di integrità del WebP e test di associazione senza interventi su Nhost, valori o cronologia della campagna. L'immagine è una ricostruzione digitale approvata, non fotografia storica.

## Novità v1.49
- Completata la copertura dei 19 aerei Allies originari con le due illustrazioni approvate **Blackburn Skua** e **Fairey Barracuda** (illustrazioni generate, ottimizzate in WebP trasparente 256×128, formato 2:1 per il catalogo).
- Separate le due miniature **Gloster Gladiator Mk.II terrestre** e **Sea Gladiator Mk.II navale**, entrambe recuperate dallo ZIP Royal Air Force dell'utente. L'immagine navale già usata in precedenza è conservata senza ricompressione con nuovo percorso; quella terrestre usa il PNG precedentemente non importato.
- Aggiunta la nuova unità **SEA GLADIATOR MK.II** al repertorio e al meccanismo di sincronizzazione Allies: entrata 1939, ritiro 1944 (fine impiego secondario), tipo F, base IMBARCABILE, punti ereditati dal Gladiator terrestre. La sincronizzazione avviene solo in fase modificabile, senza duplicati né alterazione del catalogo Axis.
- Ulteriori alias per rinomine, inclusi Skua, Barracuda, Gloster/Sea Gladiator, Handley Page Halifax e Bristol Beaufort. Nessuna migrazione Nhost.
- Il caricamento effettivo del nuovo velivolo nel database privato si completa alla prossima sessione Allies in fase modificabile, non al commit GitHub.

## Novità v1.48
- Aggiunta la miniatura Martlet fornita dall'utente (`f4f-4_martlet_mk4.png`), ottimizzata in WebP locale trasparente a 256×128 dal PNG originale 512×256 nella cartella `assets/allies/aircraft/`, senza alterare le immagini esistenti.
- Associata alla voce **MARTLET MK.II**. La miniatura riproduce il **Martlet Mk.IV**, variante storicamente diversa: nell'app la distinzione resta esplicita. Alias inclusi per rinomine comuni F4F-4 Martlet/Grumman Martlet.
- Copertura dei 19 modelli Allies originari: **17/19**; restano senza immagine soltanto Blackburn Skua e Fairey Barracuda. Il motore, Axis, i dati Nhost e i salvataggi non vengono modificati.

## Novità v1.47
- Importate due nuove immagini Sea fornite dall'utente: Sea Hurricane Mk.IB e Seafire Mk.III in formato WebP trasparente 512×256, nella cartella allies/aircraft. Il Seafire Mk.IB già a catalogo usa la miniatura Mk.III, dichiarata come variante di riferimento; nessuna modifica delle date dei velivoli.
- Corretto il resolver: nome normalizzato, alias controllati, varianti esplicite e campo `profileKey` persistente per nomi personalizzati. Scelta `Profilo immagine` nel form Aerei, con opzione Auto o selezione manuale; il cambio di nome non perde più l'immagine riconoscibile e una variante corretta prevale sul fallback generico.
- Bloccata la reinserzione automatica di Sea Hurricane o Seafire se la loro denominazione è cambiata (anche in Mk.III), mantenendo Nhost come unica fonte dello stato privato. Nessuna migrazione, nessuna modifica automatica a Porto o risultati.
- Controlli su associazioni Axis/Allies, caricamento file e compatibilità con le voci preesistenti; le immagini Gaijin restano soggette a diritti da verificare.

## Novità v1.46
- Aggiunte le configurazioni storiche Sea Hurricane Mk.IB (1941–1944) e Seafire Mk.IB (1942–1944) nel registro navale Allies, tipo F, base IMBARCABILE, punteggio ereditato dai modelli terresti corrispondenti (6 nel catalogo iniziale).
- Sincronizzazione *idempotente* con la mutazione protetta Nhost al prossimo accesso Allies quando la campagna è modificabile. Nessuna scrittura in caso di battaglia già avviata, nessuna sovrascrittura dei modelli esistenti e nessun cambiamento a Porto, perdite, navi, storico o Axis. Il rilascio su GitHub non certifica l'avvenuto inserimento nello stato privato Nhost.
- Miniature temporanee riutilizzate da Hurricane Mk.IIB e Spitfire Mk.Vb, dichiarate come immagini di varianti non navali. Nessun file duplicato; vedi docs/AIRCRAFT.md.
- 1944 è oltre la fine della campagna (1943): entrambi i tipi rimangono disponibili sino alla fine.

## Novità v1.45
- Importate 16 miniature Allies WebP (512×256, trasparenza e orientamento originali) dai PNG forniti dall'utente; una per file in assets/allies/aircraft. Copertura Allies 16/19: mancanti Skua, Barracuda e Martlet Mk.II.
- Aggiunto il Ba.65 Axis fornito in chat: Axis 19/20, manca soltanto CANT Z.506. Le altre immagini e regole Axis rimangono invariate.
- Varianti dichiarate correttamente: Gladiator Mk II navale, Spitfire Mk Vb e Sunderland Mk V (modello posteriore alla campagna). Due immagini alternative dello ZIP non importate per evitare duplicati.
- Versioni Sea di Hurricane e Spitfire rinviate alla consegna dei relativi file. Nhost, dati di gioco, bilanciamento, punteggi e salvataggi invariati. Copyright delle immagini Gaijin non verificato indipendentemente.

## Novità v1.44
- Bf 109G Gustav e Re.2001 OR riutilizzano rispettivamente le miniature Bf 109G-14/AS e Re.2001 CB, come concordato; niente duplicati e varianti dichiarate.
- Axis: 18/20 modelli coperti da 16 WebP. Ba.65 e Z.506 non presenti nello ZIP fornito; rimangono da reperire. Database e Allies invariati.

## Novità v1.43
- Importate 16 miniature Axis fornite dal giocatore, convertite da PNG a WebP senza modificare dimensioni (512 × 256), orientamento o trasparenza. File locali in assets/axis/aircraft/, attribuzione e fonte nei registri.
- I quattro modelli Axis non forniti (Ba.65 M, Bf 109G, Re.2001 OR, CANT Z.506) mantengono i riferimenti già presenti. Le varianti di riferimento restano esplicitamente indicate. Allies invariato.
- Diritti di ripubblicazione delle miniature War Thunder non verificati indipendentemente. Nessuna modifica al database o alle regole.

## Novità v1.42
- Catalogo Aerei: layout comune per miniature locali a colori, stessa dimensione e visualizzazione responsive; riferimenti pubblici a War Thunder e nota esplicita per le varianti diverse.
- 39 associazioni storiche, 36 schede reperite e 3 da integrare. I riferimenti non costituiscono il catalogo attivo Nhost.
- Predisposte le cartelle assets/axis/aircraft e assets/allies/aircraft; registri separati, caricamento esclusivamente locale di immagini autorizzate. Nessuna miniatura originale Gaijin è stata redistribuita: download non riuscito e diritto di riuso da verificare. Il catalogo visualizza i collegamenti e non tenta il caricamento esterno.
- Nessuna modifica a punteggi, nave/aereo, motore di battaglia o database. Vedere docs/AIRCRAFT.md.
 
## Novità v1.41
- Riordinati asset e moduli per common, axis e allies; testate e registri delle sagome separati. Motore e API Nhost unici.
- Rimossi dal ramo corrente 53 asset obsoleti/sostituiti e 2 file di codice/stile non caricati. File originali recuperabili dalla cronologia Git.
- Conservati senza ricompressione tutti gli asset attivi; favicon originali 64×64 estratti dai data URI. Verificati percorsi e mappa dei profili, stessa cascata CSS salvo vecchia galleria non utilizzata.
- Nessuna migrazione Nhost né modifica a regole, cataloghi privati, salvataggi e punteggi.

## Novità v1.40
- Aggiunto il profilo locale della portaerei statunitense USS Wasp (CV-7) dalla tavola originale fornita: WebP trasparente, azzurro chiaro, 528 × 152, 2 px/m e lunghezza fuori tutto 225,9 m (NHHC, DANFS). Nessuna modifica a unità, punti o campagna.

## Novità v1.39
- Gestione campagna: distinta la campagna attiva salvata su Nhost da Crea punto di ripristino, Archivio punti di ripristino e Backup automatici. Data e ora dell’ultima modifica della propria fazione e revisione; ogni copia mostra data di creazione e stagione.
- Nuovi salvataggi manuali riconoscibili dal prefisso riservato [Manuale] (nascosto nell’interfaccia, conservato nelle rinomine). Backup riconoscibili solo per etichetta, non per metadati certificati; vecchi archivi di origine indeterminata restano accessibili e non vengono modificati.
- Nessuna scrittura aggiuntiva al cambio turno, per evitare duplicazioni tra le fazioni. Le funzioni SQL private di creazione automatica dei backup non sono disponibili nel repository: verifica della frequenza effettiva e relativo intervento server ancora da eseguire.
- Nessuna migrazione Nhost, nessuna modifica a dati, regole o salvataggi esistenti.

## Novità v1.38
- Dopo l’annullamento dell’ultima versione futura, il Naviglio chiude il ramo e mostra una sola riga. Un suffisso (I) isolato viene nascosto nel Naviglio e nel Porto, senza rinominare le chiavi storiche nel database. Il ramo non può essere espanso con una sola configurazione. Elimina nave è distinto da Rimuovi ammodernamento e richiede di digitare il nome dello scafo. Nessun dato della campagna ripristinato o modificato dal rilascio.

## Novità v1.37
- Naviglio: pulsante Rimuovi sulle configurazioni future espanse. Si annulla prima l’ultima versione programmata, senza eliminare lo scafo; se il ritiro precedente coincide con l’ingresso della versione cancellata, viene ripristinata la scadenza finale ereditata. Sono protette le configurazioni già entrate in servizio o referenziate. Salvataggio tramite mutazione Nhost esistente, nessuna migrazione SQL.

## Novità v1.36
- Naviglio Axis/Allies: un solo scafo per riga; versioni espandibili, attuale/passata/futura/annullata. Filtri e conteggi per scafo.
- Ammodernamento programmabile (II/III) in un anno successivo entro il 1943, stessi record JSON legacy, ritiro precedente e date non sovrapposte. Le versioni esistenti non vengono migrate.
- Disponibilità della configurazione più recente; perdite e riparazioni valgono per lo scafo; dopo una perdita si mostra la versione del turno di perdita.
- Al caricamento, il client tenta la sostituzione nella stessa casella del Porto, solo se tuttora presente, compatibile e operativa, usando campaign_save_logistics con revisione. Rifiuti e incompatibilità non forzati; finché una sostituzione operativa resta pendente, non si genera una nuova formazione. Non recupera caselle già svuotate dal server.
- Registro per profili specifici per configurazione; nessun disegno inventato. Storici non riscritti. SQL privato non incluso: collaudo reale Nhost ancora necessario.

## Novità v1.35
- Importate le 16 tavole di `royal navy 2.zip`, normalizzate in WebP trasparente 528 × 152, tinta #D8EAF2 e scala nominale 2 px/m. Lunghezze indicative per classe (Navypedia e repertori navali).
- Classe Queen Elizabeth: quattro profili distinti, selezione per nome dello scafo; Valiant usa Queen Elizabeth come richiesto, Warspite, Malaya e Barham i rispettivi profili. Classe storica invariata.
- Nuovi profili D/E/F/G/H, V/W (W selezionata per gli scafi W), Le Fantasque, Vasilefs Georgios e sommergibili Glafkos, U, T. Profili Axis, testate e dati Nhost invariati.

## Novità v1.34
- Sostituite esclusivamente le due bandiere laterali Allies con la terza variante pittorica scelta dal giocatore, ottimizzata in WebP trasparente. Posizione, simmetria, resto della testata e logica invariati.

## Novità v1.33
- Aggiunto un siluro sotto ciascuno dei due Swordfish nella testata Allies, mediante un livello WebP trasparente separato. Sfondo, aerei originali, navi, stemma, nodo, bandiere e layout invariati.

## Novità v1.32
- Nuovo sfondo illustrato Allies: corazzata in primo piano più piccola e spostata verso destra, centro libero per lo stemma, scorta e biplani mantenuti nella composizione. Il precedente sfondo resta archiviato.
- Ritaglio del nodo dorato ristretto alla corda e al contorno inferiore, senza la superficie scura eccedente. Bandiere, cornice, testata Axis, logica e layout responsive invariati.

## Novità v1.31
- Testata Allies: White Ensign ondulate con asta, ombreggiatura e bandiera destra specchiata, nelle stesse proporzioni della Regia Marina. La bandiera rettangolare dei cataloghi resta invariata.
- Ripristinato integralmente il nodo dorato originale: livello SVG separato dopo la copertura del titolo, con ritaglio esteso sopra e sotto. Nessuna modifica alle testate Axis, ai pannelli, ai dati e al layout responsive v1.30.

## Novità v1.30
- Base grafica unica Axis/Allies: riepilogo naviglio, stati, menu, Porto, Battaglia, cataloghi, Storico, rapporti, Gestione e Regole condividono lo stile Axis. Testate, stemmi, bandiere e profili storici restano distinti.
- Layout responsive: griglia Porto a 4/3/2/1 colonne, schede catalogo con ordinamento e azioni sotto 960 px, rapporti impilati sotto 1000 px, menu e riepiloghi adattivi, input touch da 16 px, aree sicure iOS e finestre adattive. Tabelle storiche ampie scorrono nel proprio contenitore.
- Solo frontend: Nhost, autentificazione, logica turni, punteggi e dati invariati. Il vecchio royal.css resta in archivio e non viene più caricato.

## Novità v1.29
- Profilo Orsa (Pegaso): contrasto tonale e riempimento dello scafo corretti sulla tavola esistente; canvas 528 × 152, scala 2 px/m, lunghezza 89,3 m e allineamento invariati. Nessun altro profilo o dato di gioco modificato.

## Novità v1.28
- 38 profili Axis (comprese le due serie Soldati e le classi francesi e tedesche già mappate) rielaborati dalle tavole PNG dettagliate del pacchetto v1.14 e dai GIF originali di Bolzano e Acciaio. Non dalle sagome SVG semplificate. Tutti i WebP sono lossless, con tinta #D8EAF2 e trasparenza tonale, senza nuove ricostruzioni.
- Stesso canvas 528 × 152 e scala nominale 2 px/m della Royal Navy: proporzioni, dettagli del disegno e allineamento alla base conservati. Le immagini Royal Navy v1.27 sono invariate. La scala visualizzata è indicativa; non costituisce una tavola costruttiva.
- Vecchi SVG conservati come archivio; mappatura storica, lunghezze nominali, testata, regole, punteggi e Nhost invariati. Le classi non comprese nel repertorio conservano il comportamento precedente.

## Novità v1.27
- 27 profili locali Royal Navy / Commonwealth per BB, BC, CV, CA, CL e DD, derivati dai GIF dello ZIP «royal navy.zip» consegnato dal giocatore. WebP lossless trasparenti, colore #D8EAF2, contorni e proporzioni originali preservati; nessuna ricostruzione. Refuso artehusa corretto in arethusa. J e K hanno lo stesso disegno nel lotto originale.
- Mappatura sulle classi storiche già presenti nel catalogo, incluse Town (Southampton, Gloucester, Edinburgh), C (Carlisle, Ceres), County (Kent), Crown Colony (Fiji) e Leander (Perth), con indicazione della lunghezza nominale di classe e scala orizzontale indicativa comune. Il profilo non rappresenta necessariamente il refit preciso di ciascuna nave.
- Nessuna sostituzione artificiale per Queen Elizabeth, Crown Colony (Ceylon), Wasp, sommergibili e altre classi non incluse: resta il comportamento precedente (fonte Navypedia dove disponibile). Le 27 immagini non comprendono nuove tavole per queste classi.
- Testata, bandiere, sagome Axis, punteggi, motore di battaglia, dati e Nhost invariati.

## Novità v1.26
- Testata Royal Navy speculare al formato originale Axis (1916 × 821, anche su mobile): riusi della cornice, targa, ornamenti e scritta Campagna W@S originali Axis; titolo Royal Navy riprodotto in serif metallico equivalente, poiché il font Axis è incorporato nel raster. Ricomposizione dello sfondo fornito per mostrare la corazzata in primo piano sopra il titolo; aerei originali ritagliati dal dipinto, senza ridisegnarli.
- Riepilogo Allies usa lo stesso markup Axis: cinque riquadri, quattro icone del naviglio, identiche proporzioni e colori, stessi breakpoint. Titoli e punteggi restano relativi alla propria fazione.
- Bandiera USA fornita dal giocatore, salvata localmente: Wasp e unità USA riconosciute tramite nazionalità, prefissi o denominazioni americane; B-25J, B-24 e PBY-5 nel catalogo originale. Le denominazioni britanniche o attribuzioni esplicite a servizi alleati diversi conservano l'insegna appropriata. La bandiera allegata è a 50 stelle, utilizzata come richiesto.
- Axis, salvataggi, Nhost, motore e regole di gioco invariati.

## Novità v1.25
- Testata Allies ripresa dalla struttura Axis: cornice dorata, stemma della Royal Navy al centro, scena navale e targa inferiore blu/oro, titolo Quadro Comando Royal Navy, White Ensign ai due lati. Asset locali forniti dal giocatore, convertiti in WebP; lo sfondo è adattato al formato della testata senza deformazione. Nessuna ricostruzione generativa dell'immagine.
- Menu Royal Navy con le sette icone B originali già approvate per Axis.
- Cataloghi Allies: White Ensign per Regno Unito, Canada, Australia e Nuova Zelanda; bandiera Francia Libera per le unità francesi riconosciute. Le unità USA e Grecia mantengono i distintivi precedenti. Per i velivoli di origine americana in servizio britannico resta il White Ensign. La Francia è identificata da nazionalità esplicita, sigle di servizio o denominazioni francesi riconosciute; non si inferisce una nazionalità diversa per gli altri modelli.
- Testata Axis, dati della campagna, motore, icone di stato e Nhost invariati.

## Novità v1.24
- Sostituite le sette icone del menu Regia Marina v1.23 con ritagli delle sagome dell'immagine B approvata dal giocatore (barra_di_navigazione_navale_dorata_e_blu.png, 1916 × 821). Nessun ridisegno: rimozione dello sfondo mediante maschere alfa PNG e mantenimento delle proporzioni originali. Il colore si adatta al pulsante attivo e al tema.
- Icone navali di stato, profili, menu Royal Navy, dati e motore invariati.

## Novità v1.23
- Menu Regia Marina: alternativa B approvata, sette icone SVG piene e monocromatiche (ancora, spade incrociate, corazzata, aereo, archivio, ingranaggio e documento). Ridisegno vettoriale dell'anteprima; colore del testo ereditato automaticamente, scuro sulla scheda dorata attiva.
- Dimensioni, allineamento e spaziature coerenti, media query per schermi compatti; ordine e comportamento delle schede invariati.
- Menu Royal Navy e tutte le icone di stato, profili, dati, regole e Nhost invariati.

## Novità v1.22
- Naviglio e Aerei: filtri in alto, contatore dinamico delle righe visibili sul totale del catalogo privato, aggiornato anche con la ricerca, inclusi i risultati vuoti. I comandi Aggiungi nave/Aggiungi aereo sono in fondo al catalogo.
- Stato connessione Nhost, revisione, modalità di sincronizzazione e nota sulla privacy sono ora visibili esclusivamente nella sezione Gestione campagna. La sincronizzazione automatica, le notifiche di errore e i salvataggi rimangono invariati.
- Entrambe le fazioni; nessuna modifica ai dati, al motore, alle icone o alle regole di gioco.

## Novità v1.21
- Icona blu In costruzione rielaborata in stile simile al cantiere dell'icona In riparazione: scafo di corazzata sullo scalo, gru, sovrastruttura parziale e intelaiature ancora aperte. Le altre icone navali sono intatte.
- Catalogo Aerei di entrambe le fazioni: colonne Ritiro e Stato, ordinabili, con indicatore verde Operativo, rosso Obsoleto e blu In costruzione. Filtro Stato combinabile con Base e ricerca.
- Il criterio temporale è quello già utilizzato nelle regole del gioco: anno d'ingresso futuro = In costruzione; raggiunto l'anno di ritiro = Obsoleto; altrimenti Operativo. Nessuna obsolescenza inventata per le unità prive di anno ritiro.
- Nessuna modifica ai cataloghi privati, a Nhost, alla disponibilità effettiva o alle battaglie.

## Novità v1.20
- Nuovo stato automatico **In costruzione** (anno di entrata in servizio maggiore dell'anno del turno corrente); icona A blu, scafo su scalo di varo, identica alla proposta approvata. Le icone Operativa, In riparazione e Persa restano quelle originali.
- Catalogo Naviglio di entrambe le fazioni: filtro Stato combinabile con Tipo Nave e ricerca; ordinamento Stato per etichetta. Le versioni ritirate sono riconoscibili come Ritirata (solo catalogo, senza nuova icona), per non confonderle con le operative.
- Riepilogo: quattro stati, conteggio per scafo mediante la stessa funzione shipBase esistente. Gli ammodernamenti futuri non incrementano il totale costruzioni se una versione dello scafo è già entrata in servizio. Le perdite definitive prevalgono, le riparazioni e le disponibilità mantengono le regole precedenti.
- Stato calcolato solo nel frontend, aggiornato al cambio di turno. Nessuna modifica ai dati, ai punti, alla logica di disponibilità del porto, al motore o a Nhost.

## Novità v1.19
- Ripristinata la poppa del profilo locale Acciaio: tratto affusolato continuo e non più coincidente con la linea di galleggiamento. Correzione manuale del contorno in riferimento alla tavola del giocatore (Acciaio 1942); non è una nuova scansione o una ricostruzione integrale.
- Lunghezza fuori tutto 60,2 m, scala comune, colore #D8EAF2 e sfondo trasparente conservati; centro geometrico a 120 m. Nessun altro profilo navale, dato, regola di gioco o schema Nhost modificato.

## Novità v1.18
- Sostituiti esclusivamente i profili locali dei sommergibili tedeschi: Tipo VIIB (prima immagine fornita) e Tipo VIIC (seconda immagine fornita).
- Contorni vettoriali ricavati direttamente dalle immagini, senza ricostruzione generativa. Fondo trasparente, colore uniforme #D8EAF2, dettagli sottili semplificati e scala comune mantenuta (66,5 m e 67,1 m, rispettivamente).
- Nessuna modifica agli altri profili, alla nazionalità, alle regole di gioco o al database Nhost.

## Novità v1.17
- Naviglio: classe Soldati I (12 unità) e Soldati II (7 unità), secondo la distinzione già presente nei profili locali. Ordinamento, ricerca e profili coerenti; gruppo di gioco invariato.
- Bandiere storiche nelle righe di Naviglio e Aerei Axis: tricolore sabaudo coronato e insegna di guerra tedesca 1938–1945, utilizzate come indicatori storici di nazionalità in un gioco ambientato nel 1940–1943. La classificazione della nazionalità già adottata rimane invariata.
- I file WebP caricati sono stati individuati ma non erano estraibili dalla libreria: si utilizzano i corrispondenti SVG originali pubblici di Wikimedia Commons, con fallback grafico precedente in caso di rete non disponibile. Fonti: [Regno d’Italia, F l a n k e r](https://commons.wikimedia.org/wiki/File:Flag_of_Italy_(1861-1946)_crowned.svg), [insegna di guerra tedesca](https://commons.wikimedia.org/wiki/File:War_ensign_of_Germany_(1938%E2%80%931945).svg); licenze e attribuzioni nelle pagine dei file.
- Quadro comando di entrambe le fazioni: etichetta Turno, valore n di 10, stagione in un riquadro separato.
- Nessuna modifica alle sagome approvate v1.16, alle regole, ai punti o a Nhost.

## Novità v1.16
- Test A approvato: torri e canne principali ripristinate su 14 profili locali BB, CA e CL, per 54 postazioni di torre tracciate dalle tavole fornite; stile semplice, senza contorno decorativo.
- Scala reciproca e colore invariati. Profili BC e altre classi senza tavole locali restano invariati. Le canne sono leggermente stilizzate per la leggibilità nel catalogo.
- Nessuna modifica Nhost, ai dati della campagna o al motore di gioco.

## Novità v1.15
- Integrate le due nuove tavole originali del giocatore: Bolzano (196,9 m) e Acciaio (60,2 m, arrotondato da 60,18 m). La tavola corretta di Bolzano sostituisce il precedente riferimento remoto; Acciaio e le altre unità della classe hanno ora il proprio profilo locale.
- 38 profili locali SVG per 37 classi; identico colore, viewport comune di 240 m, sfondo trasparente e stilizzazione della v1.14.
- Riferimenti dimensionali: https://www.marina.difesa.it/noi-siamo-la-marina/pilastro-operativo/mezzi/mezzi-storici/Pagine/ABCD/bolzano.aspx ; https://en.wikipedia.org/wiki/Acciaio-class_submarine .
- Nessuna modifica al database o al motore.

## Novità v1.14
- 36 silhouette locali SVG, 35 classi (due serie Soldati), dalle tavole consegnate dal giocatore. Versione grafica V2: colore uniforme #D8EAF2, fondo trasparente, dettagli minuti e cavi ridotti, contorni semplificati; Pegaso ottenuto seguendo lo scafo della tavola non ombreggiata.
- Scala grafica comune: lunghezze fuori tutto indicative, 240 m per viewport, senza normalizzazione individuale a tutta larghezza. I dati del repertorio non determinano i punti o le regole di gioco.
- Bolzano escluso perché la tavola locale coincide con Zara; per le classi non coperte resta il precedente repertorio remoto, esplicitamente non in scala. Profili di classe, non ricostruzioni delle singole configurazioni per ogni turno.
- Riferimenti dimensionali: https://regiamarina.net/vessels-specifications-by-class/ ; https://www.italiansubmarines.com/classes/ ; https://naval-encyclopedia.com/ww2/italy/italian-destroyers-of-ww2.php .
- Nessuna modifica Nhost, ai cataloghi privati, ai punteggi o al motore di gioco.

## Novità v1.13
- Rimosse integralmente dal frontend le sagome vettoriali della v1.12 e i riferimenti alle tavole non approvate. Repertorio esclusivamente Navypedia: 65 associazioni (51 classi con almeno un profilo associato), con didascalia originale nave/anno e link alla scheda. Se manca un profilo della variante corretta, non viene sostituito con uno fittizio.
- Fonti esclusive: https://www.navypedia.org/ships/italy/it_index.htm, https://www.navypedia.org/ships/uk/uk_index.htm, https://www.navypedia.org/ships_index.htm. Link immagine estratti da Standard scale images; il sito sorgente mantiene il controllo dei file, non redistribuiti nel repository. I file non sono stati scaricabili nell'ambiente di sviluppo; disponibilità effettiva del singolo GIF/JPG e uso inline da verificare nel browser. Se fallisce il caricamento, appare un link alla scheda, senza icona rotta.
- Le sagome indicate sono riferimenti reali di classe o sottogruppo e non una certificazione dell'allestimento di ogni singola nave nel turno corrente. Sono inclusi, se indicati, disegni 1937/1939 e progetti non completati. I riferimenti specifici per varianti hanno precedenza.
- Classi ancora non documentate o schede non accessibili rimangono prive di immagine. Nessun dato privato o modifica Nhost. Le richieste delle immagini esterne non includono referrer o credenziali.
- Nessuna modifica a testata, bandiere, icone NP5/AE1 e regole di gioco.

## Novità v1.12 (superata dalla v1.13; sagome ritirate)
- Primo repertorio di profili laterali: 35 sagome SVG semplificate ricavate manualmente da tavole di riconoscimento navale statunitensi del 1943, con associazione a 43 classi storiche e ai relativi gruppi. Fonte per ogni profilo visibile nel catalogo; le immagini originali non vengono ripubblicate e l'app non carica risorse remote per il nuovo repertorio.
- La sagoma documenta il profilo della classe/gruppo, non l'allestimento esatto di ogni nave nel singolo turno. Non sono disegni costruttivi né sagome in scala reciproca. Le varianti Queen Elizabeth/Valiant, Warspite e Malaya sono distinte; Barham non ha un profilo in questo lotto. Vittorio Veneto e Littorio conservano il disegno fornito dal giocatore.
- Fonti: [FM 30-50, settembre 1943 (Regia Marina)](https://www.lonesentry.com/blog/italian-navy-ship-silhouettes.html); U.S. Army–Navy Journal of Recognition, novembre 1943 ([tavola BB/CV/CA](https://www.coatneyhistory.com/RNBBsCVs.jpg), [tavola CL/DD](https://www.coatneyhistory.com/RNCAsCLsDDs.jpg)); scansioni consultate solo come riferimento, tracciati vettoriali originali.
- Classi non coperte (in particolare sommergibili, portaerei mancanti e alcune classi di incrociatori/cacciatorpediniere) restano senza profilo; nessuna sagoma generica assegnata al posto di quella documentata.
- Testata approvata, bandiere, NP5/AE1, ordinamenti, Nhost e regole del gioco invariati.

## Novità v1.11
- Sostituite le icone Axis con le proposte selezionate NP5 (esplosione, fumo e nave affondata) e AE1 (caccia WWII con elica visto dall'alto).
- Icone ricavate direttamente dalla tavola approvata, senza riquadri o sfondo: WebP lossless locali con trasparenza; colori originali e dimensioni adeguate per la leggibilità.
- Testata, ordine del menu, Royal Navy (salvo numero di versione), database Nhost e logica di gioco invariati.

## Novità v1.10
- Quadro Comando Axis e catalogo Naviglio: nuova icona SVG rossa di una nave da guerra inclinata, parzialmente sommersa, con onde e bolle, per lo stato Persa.
- Tasto Aerei Axis: sagoma vettoriale di un caccia monomotore a elica ad ala bassa, ispirata al periodo 1940–43; non rappresenta un modello specifico.
- Ordine schede per entrambe le fazioni: Porto, Battaglia, Naviglio, Aerei, Storico, Gestione campagna, Regole.
- Nessuna modifica a Nhost, dati, regole, testata o logica di gioco.

## Novità v1.9
- Bandiere sabaude ai due lati del titolo Axis: disegno originale fornito dall'utente (216 × 166 px), sfondo esterno bianco rimosso con trasparenza, copia speculare a destra, asset locale WebP lossless. Nessuna rigenerazione IA.
- Testata v1.8 mantenuta identica come risorsa separata; le bandiere si adattano proporzionalmente alla larghezza senza coprire la scritta.
- Nessuna modifica a Nhost, regole o grafica Royal Navy salvo versione.

## Novità v1.8
- Testata Axis sostituita dalla composizione grafica approvata: dipinto della flotta, stemma centrale, cornice e targa dorate, come nell'anteprima fornita.
- Asset WebP locale (1916 × 821 pixel, 561270 byte) derivato dall'anteprima approvata, senza ulteriore rigenerazione; riquadro proporzionale e titolo accessibile. Versione sotto l'immagine. Nessun ritaglio, nessuna deformazione e nessun caricamento remoto della testata.
- Eliminati la fascia fotografica, il carosello e il relativo timer dalla UI attiva. Le risorse storiche delle release precedenti restano nel repository per eventuale rollback.
- Nessun intervento su Nhost, regole di gioco, dati o grafica Royal Navy (salvo versione).

## Novità v1.7
- Testata Axis: bandiere sabaude ondeggianti, ombre, aste e cordoni in SVG locale; carta del Mediterraneo vettoriale da dati geografici Natural Earth (pubblico dominio, https://www.naturalearthdata.com/about/terms-of-use/), senza confini politici.
- Carosello con le dieci foto originali a colori della rivista navale di Napoli del 5 maggio 1938: avanza di una foto ogni 5 secondi, con transizione breve, pausa manuale, al passaggio del mouse e durante la messa a fuoco da tastiera; 7, 4 o 2 foto visibili secondo la larghezza. Rispetta la riduzione delle animazioni. Gli URL alternativi servono solo da fallback; se entrambe le richieste falliscono la foto viene esclusa.
- Fonte: https://inchhighguy.wordpress.com/2023/04/12/italian-fleet-review-color-photographs-hugo-jaeger-collection-part-vii/; Hugo Jaeger / LIFE Photo Collection ©. Le immagini sono richiamate da URL esterni senza ritagli, filtri o ritocchi. Non vengono copiate nel repository pubblico in assenza di una licenza di redistribuzione verificata.
- Nessuna modifica alle regole, ai cataloghi, a Nhost o alla grafica Royal Navy salvo numero di versione.

## Novità v1.6
- Testata Axis: bandiere ondeggianti, aste e cordoni dorati e carta decorativa del Mediterraneo prelevati dalla parte superiore dell'anteprima approvata, ottimizzata in WebP. Lo stemma centrale rimane un elemento indipendente.
- Nessuna fotografia di nave o aereo dell'anteprima generata è stata utilizzata. La fascia fotografica v1.5 resta identica.
- Nessuna modifica a Nhost, regole del gioco o Royal Navy salvo numero di versione.

## Novità v1.5
- Nuova testata Regia Marina: emblema araldico originale, doppia insegna sabauda, titolo centrale in ottone, sette fotografie storiche senza didascalie visibili e con collegamenti alle fonti.
- Le fotografie sono mostrate nelle loro proporzioni originali senza filtri, ritagli, ricostruzioni IA o alterazione dei profili. Tre fotografie a colori e quattro in bianco e nero (per le quali non è stata individuata una versione a colori attendibile). Le foto del 1938 documentano la flotta dello stesso periodo storico prima della guerra.
- Emblema: [F l a n k e r / Wikimedia Commons, CC BY-SA 2.5](https://commons.wikimedia.org/wiki/File:Emblem_of_the_Regia_Marina.svg) ([licenza](https://creativecommons.org/licenses/by-sa/2.5/)); immagine invariata.
- Fonti delle immagini:
  - [Macchi C.202 Folgore, 1942–43](https://commons.wikimedia.org/wiki/File:C.202_fighter_taking_off.jpg): Fotografia a colori; Wikimedia Commons.
  - [Sommergibile Enrico Tazzoli](https://commons.wikimedia.org/wiki/File:Italian-submarine-Tazzoli.jpg): Fotografia storica in bianco e nero; Wikimedia Commons.
  - [Corazzate Vittorio Veneto e Littorio, 1940–43](https://commons.wikimedia.org/wiki/File:Vittorio_Veneto_and_Littorio_during_WW2.jpg): Regia Marina; fotografia in bianco e nero.
  - [Incrociatore classe Zara, Napoli, 5 maggio 1938](https://inchhighguy.wordpress.com/2023/04/12/italian-fleet-review-color-photographs-hugo-jaeger-collection-part-vii/): Hugo Jaeger / LIFE Photo Collection ©; fotografia originale a colori.
  - [Cacciatorpediniere alla rivista navale, Napoli, 5 maggio 1938](https://inchhighguy.wordpress.com/2023/04/12/italian-fleet-review-color-photographs-hugo-jaeger-collection-part-vii/): Hugo Jaeger / LIFE Photo Collection ©; fotografia originale a colori.
  - [Cacciatorpediniere Antonio Pigafetta, 1941–42](https://commons.wikimedia.org/wiki/File:RCT_Pigafetta_1942_Fraccaroli_Allan_2.jpg): Fotografia in bianco e nero; Aldo Fraccaroli, Italian Warships of World War II (1968), Wikimedia Commons.
  - [Savoia-Marchetti S.M.79 Sparviero, primi anni 1940](https://commons.wikimedia.org/wiki/File:Savoia-Marchetti_S.M.79.jpg): Fotografia in bianco e nero; Wikimedia Commons.
- Le foto sono richiamate da URL esterni, non ridistribuite. Disponibilità subordinata ai siti sorgente; per le foto LIFE il diritto di riutilizzo non è accertato. Nessuna modifica a Royal Navy (salvo numero di versione), Nhost o alle regole della campagna.

## Novità v1.4
- Proposta A (Ammiragliato italiano) per Axis: fotografie laterali, titolo centrale in ottone, insegne sabaude, sfondo blu notte senza carta geografica; navigazione e pannelli coordinati.
- Le due foto a colori della rivista navale di Napoli del 5 maggio 1938, attribuite a Hugo Jaeger / LIFE Photo Collection, sono richiamate tramite URL esterni al sito che le pubblica, senza redistribuzione dei file in questo repository, filtri, ritagli o ricostruzioni. Fonte: https://inchhighguy.wordpress.com/2023/04/12/italian-fleet-review-color-photographs-hugo-jaeger-collection-part-vii/ . Copyright LIFE/Time Inc.; la licenza di riutilizzo non è accertata, la visualizzazione dipende dal sito esterno. Per una distribuzione con fotografie proprie occorre verificare l'autorizzazione.
- Tema chiaro e mobile conservati; titolo sopra le immagini su schermi stretti. Royal Navy non ridisegnata.
- Nessuna modifica al database Nhost, alle regole o ai dati della campagna.

## Novità v1.3
- Naviglio: BB → BC → CV → CA → CL → DD → SUB; classi storiche consecutive ordinate per massimo valore della classe, poi punti decrescenti e nome. Ripristino dell’ordine predefinito; ordinamenti manuali ancora disponibili.
- Bandiere e distintivi di servizio nei cataloghi; per gli aerei Axis si distingue la Regia Aeronautica dalla Luftwaffe, in base alle forniture del periodo. Per gli aerei Allies il distintivo indica il servizio della fazione, non il paese costruttore. I simboli tedeschi sono distintivi grafici stilizzati, non vessilli storici completi.
- I Ju 87 R-2, Bf 109 G (eccetto G-14) e Ju 88 A-4 hanno insegna italiana in riferimento alle forniture storiche (Ju 88 in quantità limitata, soprattutto addestramento). Bf 109 G-14/AS: variante del 1944, mantenuta senza cambiare l’anno di gioco. Per nuove denominazioni Axis non riconosciute non si inventa un’insegna aerea.
- Badge Tipo per gli aerei e le navi; Turno n/10 senza ripetizione della stagione. Testata scenografica, mappa decorativa schematica e pulsanti Axis con contorno e ombra.
- Nessuna migrazione Nhost, nessuna modifica ai punti, alle disponibilità o alla logica di battaglia.

## Novità v1.2
- Colonna Classe subito dopo Nome, in corsivo e con dimensione ridotta; ordinabile e ricercabile. Repertorio storico pubblico indipendente dalla fazione, separato da cls (motore); i cataloghi di gioco restano privati. Nuove unità sconosciute: «—», senza supposizioni.
- Filtro Tipo Nave per sigla (BB, BC, CA, CL, DD, CV, SUB e altri tipi eventualmente presenti).
- Nuova icona Axis Persa/Perse: profilo storico del Vittorio Veneto quasi sommerso con fumo stilizzato. Grafica Royal Navy invariata salvo colonna e filtro.
- Fonti anagrafiche: https://www.navypedia.org/ships_index.htm e https://uboat.net/italian_submarines/boats/; https://uboat.net/allies/warships/; https://uboat.net/types/.
- Nessun intervento Nhost o sui dati della campagna.

## Novità v1.1
- Restyling Axis: testata, riepilogo flotte, navigazione, catalogo e badge originali BB/BC/CA/CL/DD/CV/SUB.
- Tre icone di stato ricavate dal profilo storico fornito del Vittorio Veneto; la nave persa è quasi sommersa, la riparazione mostra bacino e gru.
- Due voci illustrate: Vittorio Veneto (profilo fornito dall'utente) e Littorio (riferimento di classe esplicitamente indicato). Nessuna sagoma fittizia per le altre unità. Le tavole mancanti saranno integrate solo dopo acquisizione e verifica.
- Nessuna migrazione Nhost. Logica, dati e tema Royal Navy invariati.

## Novità v1.0
- Regola dei nomi di scafo condivisa tra Porto e motore; una perdita definitiva prevale su qualsiasi versione.
- Controlli delle versioni duplicate anche nel database, snapshot completi v2 e indicazione degli archivi incompleti (richiedono migrazione SQL e metadati).
- Rinnovo autenticazione coordinato nella singola scheda; messaggi di rete espliciti, timeout e protezione contro risposte obsolete.
- Interfaccia stabile durante la modifica di un campo, nessun ridisegno per notifiche equivalenti, controllo periodico di salute anche con WebSocket attivo.
- Icona neutra Apple Touch; versionamento degli import JavaScript.

## Installazione
Sostituire soltanto i file frontend del pacchetto GitHub, mantenendo CSS e asset esistenti.
Prima applicare gli script privati SQL/metadati v1.0 secondo la guida separata, dopo il backup.
Non pubblicare sul repository password, Hasura Admin Secret, esportazioni reali o script SQL privati.
Il piano gratuito può sospendere il progetto dopo inattività: controllare lo stato Nhost se il login non riesce.

## Sicurezza e limiti
Il backend, non il browser, deve far rispettare i filtri di fazione e i permessi delle funzioni.
L'estrazione avviene nel client; le mutazioni convalidano unità, porto, disponibilità e punteggi, ma non riproducono a server ogni tiro del seme. Il gioco presuppone giocatori collaborativi.
Usare profili browser distinti per le due fazioni: il token persistente è condiviso tra schede sullo stesso origin.
I test locali non sostituiscono il collaudo sul progetto Nhost attivo. Conservare backup indipendenti dal database.
