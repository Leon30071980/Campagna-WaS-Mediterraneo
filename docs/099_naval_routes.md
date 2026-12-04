# Migrazione 099 (v3.3)

- 820 coppie, 1640 direzioni; 206 coppie corrette, 412 righe; 19 divergenze cartografiche conservate per non introdurre settori aggiuntivi.
- 100 coppie con sequenza minima come sottosequenza della precedente; ulteriori 106 coppie corrette privilegiando un percorso diretto senza Egeo (rapporto massimo 1,10 rispetto al minimo cartografico). Una correzione preesistente ulteriormente affinata.
- Distanze NM originali conservate: la carta non è una carta nautica in scala; non usare pixel per ricalibrare l'autonomia.
- Nessun cambiamento ai porti, ai settori, ai cataloghi o alle battaglie concluse. Le intercettazioni e le scorte usano la sequenza nuova solo dopo attivazione Nhost.
- Il client e la valutazione interporto condividono la stessa istanza del modulo di autonomia v3.3; prima del marker le rotte precedenti restano attive.
- Applicare migrations/099_naval_routes.sql con entrambi i piani in pianificazione non confermati; la transazione valida tutti i piani, e si interrompe senza modifiche in caso di incompatibilità. Non scollega né sposta stormi automaticamente; i salvataggi con convogli interessati sono protetti da un blocco preventivo.
- Allegati audit: 099_route_audit.csv, 099_route_audit.json e 099_route_patch.json.
