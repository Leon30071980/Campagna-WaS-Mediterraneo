# Sviluppo supporto aereo — candidato v2.51 (NON rilasciato)

La produzione resta v2.50. Questa branch contiene motore puro, test e bozza SQL con rollback; non attivare la bozza sul server. L'integrazione con l'interfaccia, i dati di raggio storici e il collaudo Nhost restano da completare.

## Regole deliberate
- 4 stormi terrestri per TF, imbarcati esclusi (Hangar indipendente); massimo 4 per modello in tutta la fazione, rimpiazzi e slot invariati.
- Un solo settore operativo per stormo terrestre; baseId è l'aeroporto fisico, zoneId il settore scelto, anche diverso se raggiungibile. Coordinate vere degli aeroporti e punti operativi rappresentativi delle zone; raggio di combattimento per singolo modello in km, non autonomia di trasferimento.
- Ricognizione: indipendente 2 punti, associato o imbarcato 1. Soglie 0=nessun tiro, 1=6+, 2–4=5+, 5–8=4+, 9–13=3+, >=14=2+. Pattugliamento navale 3+ separato; occorrono navi nemiche.
- Dopo il contatto e la scelta della zona: indipendenti tirano 4+ ciascuno, entrano al turno 1 se estratti; associati/imbarcati con TF impegnata, seguono entryTurn. I tiri devono essere generati una volta e persistiti nel report, senza possibilità di rilancio. Il server deve essere autoritativo.
- Otto indipendenti: 83,3%, 4 attesi. Otto associati (2 TF): 50%, 8 garantiti se entrambe impegnate. 4+4: 66,7%, 6 attesi.

## Sviluppo effettuato
- js/common/strategic-air-v251.js: motore puro con verifiche di distanza Haversine, scelta aeroporti capienti amici, massimo 4 terrestri, probabilità, selezione stormi.
- tests/check-air-v251.mjs: test deterministici.
- docs/095_air_candidate.sql: bozza basata sulle definizioni archiviate del preflight 091, con guardia hash e ROLLBACK finale. NON è una migrazione installabile.
- Verifica_Aereo_v251.ps1: interrogazione di sola lettura per acquisire elenco modelli effettivi e definizioni attuali senza esportare schieramenti o salvataggi.

## Bloccanti prima del rilascio
1. Verificare funzioni e cataloghi attuali sul server. Le immagini del catalogo pubblico non sono una fonte per il raggio storico.
2. Ricercare e calibrare i raggi di combattimento per modello, coordinate dei 29 aeroporti; creare 232 distanze base-zona. Nessun fallback inventato.
3. Integrare UI di selezione aeroporto/settore, distanza e disponibilità, limite TF, riepiloghi e regolamento; estendere bootstrap e validazioni.
4. Garantire compatibilità delle campagne salvate e già bloccate: non modificare retroattivamente tiri, battaglie o snapshot. Nessun passaggio in produzione finché non è verificato.
5. Eseguire migrazione transazionale e test server su copia, aggiornare marker di protocollo e versione solo al rilascio.
