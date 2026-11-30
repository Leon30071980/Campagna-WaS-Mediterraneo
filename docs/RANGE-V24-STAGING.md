# v2.4 — autonomia e rotte: staging (non rilasciata)
Ramo di sviluppo dalla v2.3, nessuna scrittura Nhost. Non fare merge in main per attivare le nuove missioni finché il backend non è stato migrato e collaudato. L'interfaccia consente una simulazione locale con navi proprie operative già assegnate; la pianificazione effettiva resta v2.3.

## Modello
- Budget 60% autonomia nominale; raggio A/R 30%; unità limitante per task force.
- 41 porti × 12 zone: matrice indicativa della proposta, non verificata con un motore nautico. Rotte porto-porto tramite grafo marittimo pesato, sei corridoi stimati espliciti. Niente pretesa di precisione navigazionale. Dati di classe con URL quando verificati, altre stime marcate *; verificare tutti i valori prima del rilascio.
- Convoglio: rientro alla base, oppure rifornimento ipotetico in destinazione amica compatibile, con verifica separata di ogni tratta. Scorta intera o segmenti contigui, con avvicinamento e ritorno. Il modello stima la distanza del segmento dalla quota di rotta. Trasferimento in sola andata, soggetto a capienza e classe.
- Il prototipo non cambia controllo dei porti, danni, capacità o punteggi. Nessuna penalità di tempo d'intervento ancora implementata.

## Migrazione necessaria (non eseguita)
1. Backup privato completo di PostgreSQL (schema, dati, auth, storage metadata) e metadata Hasura, verifica ripristino su istanza separata. Non pubblicare dump nel repository pubblico.
2. Estrarre le definizioni ATTUALI di tutte le funzioni v2 da Nhost; usare preflight in docs/076_v24_preflight.sql (sola lettura). Le precedenti migrazioni locali non provano lo stato attivo.
3. Trasporre matrice, autonomia e rotte in tabelle/funzioni private; definire identificazione scafi/classi canonica, riserva, stime e protocollo naval-range-v1. Verificare stime con le classi effettive.
4. Aggiornare validazione server piani, trasferimenti, contatti e composizione battaglia; scorte contigue, sovrapposizione con convoglio e calcolo per ogni nave. Ricalcolare le rotte sul server (non fidarsi dei dati del client). Non alterare regole aeree terrestri; stormi imbarcati seguono il vettore.
5. Una battaglia per stagione, contatti per zona, nessun doppio punteggio per un convoglio. Mantenere output privati e whitelist post-battaglia. Salvaguardare storico, salvataggi, revisione, reset e riparazioni.
6. Test su clone DB, fasi in corso e due account; eseguire npm run test:range e test preesistenti. Solo dopo backup verificato, migrazione transazionale e protocollo confermato, integrare i nuovi campi nel vero editor e pubblicare.
