# Mare Nostrum — v3.21 candidata, regolamento operazioni anfibie approvato

Approvato dal giocatore nelle quattro fasi. Non pubblicato. Il precedente installatore 108 di fondazione NON è utilizzabile per il rilascio definitivo: contiene le vecchie soglie e non integra le battaglie.

## Territori

| ID | Territorio | PRF/stagione | TR min. | Difesa | PT | Solo sbarco |
|---|---|---:|---:|---:|---:|---|
| malta | Malta | 2 | 2 | 5 | 100 | Sì |
| sicily | Sicilia | 2 | 3 | 5 | 100 | Sì |
| sardinia | Sardegna | 1 | 2 | 4 | 50 | Sì |
| crete | Creta | 1 | 2 | 4 | 75 | Sì |
| dodecanese | Dodecaneso | 1 | 1 | 3 | 50 | Sì |
| cyprus | Cipro | 1 | 1 | 3 | 50 | Sì |
| albania | Albania | 1 | 1 | 3 | 50 | No |
| greece | Grecia | 2 | 3 | 4 | 100 | No |
| tripoli | Tripolitania | 1 | 2 | 3 | 50 | No |
| bengasi | Cirenaica | 1 | 2 | 3 | 50 | No |
| tobruk | Tobruk | 1 | 2 | 4 | 50 | No |
| tunisia | Tunisia | 2 | 2 | 4 | 75 | No |
| algeria | Algeria | 2 | 3 | 4 | 75 | No |
| mersa | Egitto occidentale | 1 | 2 | 3 | 50 | No |
| egypt | Egitto orientale | 2 | 3 | 5 | 100 | No |

## 24 decisioni

1. Almeno una stagione di carenza consolidata; scorte a zero senza carenza non bastano.
2. Minimo trasporti variabile per territorio; massimo tre; consumo del pool mercantile del porto sorgente.
3. Almeno tre navi da guerra di superficie; autonomia A/R anche in caso di fallimento; sommergibili esclusi dalla TF anfibia.
4. Battaglia anfibia aggiuntiva rispetto a quella ordinaria (massimo tre battaglie, una ordinaria e una per fazione); fusione di eventi nello stesso settore quando le forze coincidono.
5. Guarnigioni differenziate.
6. Tabella approvata sopra.
7. Basta un trasporto superstite che ha raggiunto il settore di sbarco, anche se il minimo iniziale era più alto.
8. Superiorità aeronavale distinta: rapporto PT almeno 1,5:1; Hull residui per navi; ricognitori, riserve, sommergibili e trasporti esclusi dal supporto diretto. Se entrambe le forze sono zero, nessun bonus.
9. Ogni unità partecipa al massimo a una battaglia per stagione; priorità anfibia.
10. Evacuazione condizionata alla raggiungibilità e capacità delle basi amiche; unità impossibilitate perdute.
11. PT immediati a ogni conquista.
12. TR-A: Armor 2, Vital Armor 5, Hull 3, AA 3, velocità 1, artiglieria 0.
13. Obiettivo tattico: raggiungere settore sbarco, senza obbligo di permanenza un turno.
14. Avvistamento automatico in presenza di ricognizione nemica nella zona attraversata; assenza di ricognizione: nessun avvistamento da questo meccanismo.
15. Nessun limite di turni tattici.
16. Punteggio intero anche per ogni riconquista.
17. Una sola operazione per fazione e stagione.
18. Offensive terrestri sul continente; isole conquistabili solo con sbarchi, niente passaggio automatico per carenza.
19. Sequenza: pianificazione, avvistamenti, battaglie (assegnazione prioritaria anfibia), rifornimenti, sbarco D6, offensive terrestri, evacuazioni, riparazioni/consolidamento.
20. Fabbisogno del difensore coperto nella stagione: -1 al tiro, operazione non annullata.
21. Ogni TR superstite torna disponibile nella stagione successiva, anche danneggiato; TR distrutto riduce di uno il pool sorgente della stagione successiva.
22. Dopo successo scelta del giocatore fra rientro e permanenza compatibile nel porto conquistato; dopo fallimento rientro alle basi effettive.
23. Territorio conquistato: scorta pari a una stagione, capacità 100%, carenze azzerate.
24. Pubblici solo opportunità di attacco e parametri fissi territoriali; segrete scorte, carenze e piani nemici fino all'avvistamento. Probabilità effettiva mostrata alla risoluzione.

## D6

Soglia = difesa + 1. Modificatore = +1 critico, +1 per secondo TR sbarcato, +1 per terzo, +/-1 superiorità/inferiorità aerea, +/-1 navale, -1 se fabbisogno difensore coperto. 1 naturale fallisce; 6 naturale riesce se almeno un TR ha completato l'obiettivo ed è superstite. Senza intercettazione i trasporti superstiti raggiungono l'obiettivo. Nessun TR idoneo = fallimento automatico.

## Implementazione e limiti

Modulo puro aggiornato con catalogo, validazione preliminare, avvistamento, D6, esito TR, stato post-conquista e coda battaglie. 2592 combinazioni D6, test di proprietà e casi di pianificazione. I dati di ingresso devono in futuro essere ricavati e validati sul server, non accettati dal client. Il prototipo rifiuta conflitti tra due battaglie anfibie in zone diverse per la stessa unità: criterio di assegnazione da definire nell'integrazione (non una nuova regola approvata). Nessuna scrittura operativa, nessun cambio al database o al ramo main. Restano schema missione, RPC e persistenza delle battaglie, dichiarazione concordata degli esiti tattici, logistica condivisa, evacuazione effettiva, scelta destinazione, cartografia e punti, gestione conflitti e collaudo integrato. La migrazione 108 va riscritta per le regole definitive prima dell'uso.

## Integrazione pianificazione (secondo stadio)

- Bozza dedicata `plan.amphibious` (una sola), distinta dalle TF ordinarie; missione `anfibio`. Campi: id, nome, porto sorgente, destinazione, navi, numero TR, rotta facoltativa, destinazione dopo conquista. La UI è accessibile da un porto vulnerabile e dalla sezione Logistica.
- Il modulo verifica pool condiviso con convogli, nave non impegnata, minimo territoriale, tre navi di superficie, autonomia A/R per ogni nave dalla propria base passando dal porto sorgente, rotta 107 automatica o manuale. Un gruppo interporto può radunarsi al porto sorgente; l'intero tragitto è a carico della nave.
- SQL privato in `docs/108_amphibious_planning.sql`: replica il controllo sullo stato vero della campagna, non usa dati di vulnerabilità o PT forniti dal client. Riusa la validazione del piano ordinario, controlla trasferimenti, danni, scafi affondati e trasporti sorgente, rotta e autonomia. Non installato né eseguito su PostgreSQL.
- La bozza resta locale; un blocco impedisce l'invio di un piano con missione anfibia fino al completamento della risoluzione. Non c'è ancora assegnazione operativa degli stormi né un contatore operativo sulla mappa. Il ramo main non cambia.

## Integrazione territoriale (terzo stadio)

`docs/108_amphibious_territorial_resolution.sql` separa la precedente v310_advance in rifornimenti, risoluzione degli sbarchi e offensive terrestri. Conserva apporti terrestri 105 e le entrate neutrali storiche. Malta, Creta, Sicilia, Sardegna, Dodecaneso e Cipro non possono più cambiare controllo tramite la fase terrestre; la modifica sarà attiva solo quando il nuovo consolidamento la chiamerà. Gli sbarchi leggono carenza iniziale e fabbisogno effettivamente coperto dopo le consegne. Le conquiste ricevono una stagione di scorte; il punteggio pieno è restituito come evento da registrare. Una conquista nemico->nemico vale PT anche se terrestre; un ingresso neutrale no. Per evitare un doppio cambio di bandiera o una catena di offensive nello stesso turno, i territori appena conquistati anfibiamente sono esclusi da ulteriori offensive automatiche (sia fonte sia bersaglio). Conservata la condizione storica di controffensiva continentale greca con supporto da Creta; Creta non viene conquistata per via terrestre. Queste sono scelte di integrazione da verificare. Nessuna funzione pubblica né attivazione del database. Test SQL in `tests/check-amphibious-territorial-v321.sql` predisposti, non eseguiti: servono un PostgreSQL candidato e le funzioni di fondazione installate. Manca il collegamento al risultato tattico concordato, l'applicazione delle evacuazioni, e la registrazione atomica dei punteggi nel motore attuale.

## Quarto stadio — esiti tattici multipli

Preflight reale e collaudo Nhost 108 ricevuti: 2592 combinazioni D6, 15 territori, quattro casi di coda, rollback confermato. Nessuna installazione 108. Le tabelle attuali conservano una riga di proposta per fazione/turno e una riga di risultato per turno. Il nuovo contratto `amphibious-battles-108-v1` raggruppa gli esiti in `battles` indicizzati per ID dello scontro e produce un aggregato delle perdite, dei convogli e dei TR-A. Il validatore SQL privato riusa `v2_validate_battle_result` per ogni singolo scontro e controlla i TR-A, mentre un secondo controllo usa gli Hull effettivi del catalogo. Il filtro dei dati pubblici usa una whitelist e non restituisce piani, porti o destinazioni nemiche. Il modulo JS equivalente ha superato un caso aggregato e 9 casi negativi. Test SQL nuovi predisposti, non eseguiti. La persistenza effettiva nelle RPC e la UI di invio non sono ancora collegate; non è un installatore.

## Quinto stadio — schermata esiti multipli

La schermata strategica gestisce il protocollo `amphibious-battles-108-v1` con uno scontro per riquadro, Hull, stormi, convogli e TR-A (Hull residui e obiettivo), e un'unica conferma di tutti gli esiti della propria fazione. Riepilogo distinto per battaglia e risultati territoriali. Il vecchio protocollo resta supportato. La nuova schermata si attiva solo se il server restituisce il nuovo protocollo. Verificata sintassi del modulo inline; non eseguito collaudo browser autenticato. Il blocco della pianificazione anfibia resta finché le RPC server sono pronte.

## Sesto stadio — integrazione UI operativa candidata

La bozza anfibia è parte del piano e usa il nuovo protocollo `battleBundleProtocol`. Pool condiviso, disponibilità da server, proiezione cartografica separata dai convogli effettivi, collegamento stormi e portaerei, protezione delle navi assegnate, rimozione controllata, resoconti territoriali ed evacuazioni. L'app rifiuta il vecchio server 107 e le sole fondazioni 108. Sintassi e test sintetici del pool verificati; manca il collaudo browser e il collaudo della migrazione integrata. Main resta invariato.
