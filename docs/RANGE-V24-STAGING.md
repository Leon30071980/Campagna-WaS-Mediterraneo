# v2.4 — autonomia e rotte
Rilascio v2.4: installazione 079 confermata dal log dell'utente, con protocollo naval-range-v1. L'editor abilita le nuove missioni soltanto quando il server restituisce il protocollo. La simulazione locale non modifica il piano.

## Modello
- Budget 60% autonomia nominale; raggio A/R 30%; unità limitante per task force.
- 41 porti × 12 zone: matrice indicativa della proposta, non verificata con un motore nautico. Rotte porto-porto tramite grafo marittimo pesato, sei corridoi stimati espliciti. Niente pretesa di precisione navigazionale. Dati di classe con URL quando verificati, altre stime marcate *; verificare tutti i valori prima del rilascio.
- Convoglio: rientro alla base, oppure rifornimento ipotetico in destinazione amica compatibile, con verifica separata di ogni tratta. Scorta intera o segmenti contigui, con avvicinamento e ritorno. Il modello stima la distanza del segmento dalla quota di rotta. Trasferimento in sola andata, soggetto a capienza e classe.
- Il modello non cambia controllo dei porti, danni, capacità o valori dei punti. Il punteggio convoglio è raggruppato per zona di origine. Nessuna penalità di tempo d'intervento ancora implementata.

## Procedura di migrazione (cronologia e checklist)
1. Backup privato completo di PostgreSQL (schema, dati, auth, storage metadata) e metadata Hasura, verifica ripristino su istanza separata. Non pubblicare dump nel repository pubblico.
2. Estrarre le definizioni ATTUALI di tutte le funzioni v2 da Nhost; usare preflight in docs/076_v24_preflight.sql (sola lettura). Le precedenti migrazioni locali non provano lo stato attivo.
3. Trasporre matrice, autonomia e rotte in tabelle/funzioni private; definire identificazione scafi/classi canonica, riserva, stime e protocollo naval-range-v1. Verificare stime con le classi effettive.
4. Aggiornare validazione server piani, trasferimenti, contatti e composizione battaglia; scorte contigue, sovrapposizione con convoglio e calcolo per ogni nave. Ricalcolare le rotte sul server (non fidarsi dei dati del client). Non alterare regole aeree terrestri; stormi imbarcati seguono il vettore.
5. Una battaglia per stagione, contatti per zona, nessun doppio punteggio per un convoglio. Mantenere output privati e whitelist post-battaglia. Salvaguardare storico, salvataggi, revisione, reset e riparazioni.
6. Test su clone DB, fasi in corso e due account; eseguire npm run test:range e test preesistenti. Solo dopo backup verificato, migrazione transazionale e protocollo confermato, integrare i nuovi campi nel vero editor e pubblicare.

## Esito 30 novembre 2026
- 077: collaudo SQL superato e rollback confermato.
- 078: dump PostgreSQL e metadati Hasura verificati in lettura e con SHA256; nessun ripristino effettivo su clone, file binari Storage esclusi.
- 079: migrazione installata, protocollo, 492 distanze, 1640 rotte e metadati verificati dopo commit.
- Collaudo browser con account Axis e Allies ancora necessario. Distanze e stime di classe non sono misure di navigazione certificate.
