-- CANDIDATE ONLY — v2.51. Do not execute against production.
-- Based on the archived preflight 091 definitions. Must reconcile current server, range data,
-- snapshot compatibility, UI and PostgreSQL integration tests before producing an activation migration.
BEGIN;
SET LOCAL lock_timeout='8s';
SET LOCAL statement_timeout='90s';
DO $guard$
BEGIN
 IF md5(pg_get_functiondef('campaign_private.v2_contacts(jsonb,jsonb,jsonb,double precision)'::regprocedure))<>'40e54bfa807c7e6fa5c5338b0d00661e'
 OR md5(pg_get_functiondef('campaign_private.v2_validate_plan(jsonb,jsonb,jsonb,text,integer)'::regprocedure))<>'2d07ea894818e9684c8524e30a7e06c6'
 OR md5(pg_get_functiondef('campaign_private.v2_generate_contacts(uuid)'::regprocedure))<>'87396507cdd466b29f69a098633c821a' THEN
 RAISE EXCEPTION 'Definizioni Nhost diverse dal preflight 091';
 END IF;
END $guard$;
-- Distance reference inputs MUST be supplied and validated before migration.
CREATE TABLE campaign_private.v251_air_distance (
 base_id text NOT NULL,
 zone_id text NOT NULL,
 km numeric NOT NULL CHECK(km>=0),
 PRIMARY KEY(base_id,zone_id)
);
REVOKE ALL ON campaign_private.v251_air_distance FROM PUBLIC;
CREATE FUNCTION campaign_private.v251_air_reachable(p_base text,p_zone text,p_unit jsonb)
RETURNS boolean LANGUAGE sql STABLE SET search_path TO 'pg_catalog','pg_temp' AS $$
 SELECT CASE WHEN jsonb_typeof(p_unit->'airRadiusKm')='number' AND p_unit->>'airRadiusKm' ~ '^[0-9]{1,4}$'
 THEN (p_unit->>'airRadiusKm')::integer BETWEEN 1 AND 6000 AND EXISTS(SELECT 1 FROM campaign_private.v251_air_distance WHERE base_id=p_base AND zone_id=p_zone AND km<=(p_unit->>'airRadiusKm')::integer)
 ELSE false END;
$$;
CREATE FUNCTION campaign_private.v251_air_threshold(p_wings jsonb)
RETURNS integer LANGUAGE sql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $$
 SELECT CASE WHEN n=0 THEN 7 WHEN n=1 THEN 6 WHEN n<=4 THEN 5 WHEN n<=8 THEN 4 WHEN n<=13 THEN 3 ELSE 2 END
 FROM (SELECT coalesce(sum(CASE WHEN w ? 'forceId' OR w ? 'carrierShip' THEN 1 ELSE 2 END),0) n FROM jsonb_array_elements(p_wings) w) t;
$$;
CREATE FUNCTION campaign_private.v251_battle_wings(p_wings jsonb,p_rolls jsonb)
RETURNS jsonb LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $$
DECLARE w jsonb; out_wings jsonb:='[]'; r text;
BEGIN
 FOR w IN SELECT value FROM jsonb_array_elements(p_wings) ORDER BY value->>'id' LOOP
 IF w ? 'forceId' OR w ? 'carrierShip' THEN out_wings:=out_wings||jsonb_build_array(w);
 ELSE
  r:=p_rolls->>(w->>'id');
  IF r IS NULL OR r !~ '^[1-6]$' OR jsonb_typeof(p_rolls->(w->>'id')) IS DISTINCT FROM 'number' THEN RAISE EXCEPTION 'D6 partecipazione non valido'; END IF;
  IF r::integer>=4 THEN out_wings:=out_wings||jsonb_build_array(w); END IF;
 END IF;
 END LOOP;
 RETURN out_wings;
END $$;
REVOKE ALL ON FUNCTION campaign_private.v251_air_reachable(text,text,jsonb),campaign_private.v251_air_threshold(jsonb),campaign_private.v251_battle_wings(jsonb,jsonb) FROM PUBLIC;
CREATE OR REPLACE FUNCTION campaign_private.v2_validate_plan(p_plan jsonb, p_ships jsonb, p_air jsonb, p_side text, p_turn integer)
 RETURNS void
 LANGUAGE plpgsql
 STABLE
 SET search_path TO 'pg_catalog', 'pg_temp'
AS $function$
DECLARE
 y integer; st jsonb; f jsonb; w jsonb; u jsonb; c jsonb; escort jsonb;
 port campaign_private.v2_ports; dest campaign_private.v2_ports; rule campaign_private.v2_unit_rules;
 n text; pid text; key text; base_name text; fid text; z text; m text;
 used jsonb:='{}'; assigned jsonb:='{}'; wing_count jsonb:='{}';
 used_names text[]:='{}'; used_hulls text[]:='{}'; force_ids text[]:='{}'; wing_ids text[]:='{}';
 actual_port text; primary_required integer; required_nm integer; has_primary boolean;
 field campaign_private.v2_airfields; airfield_count jsonb:='{}';
 used_force text[]:='{}'; cur_count integer; capacity integer; carrier text; carrier_unit jsonb; hangars jsonb:='{}';
BEGIN
 IF p_turn IS NULL OR p_turn NOT BETWEEN 0 AND 9 OR p_side IS NULL OR p_side NOT IN ('axis','allies') THEN RAISE EXCEPTION 'Fazione o turno non valido'; END IF;
 y:=(ARRAY[1940,1940,1941,1941,1941,1942,1942,1942,1943,1943])[p_turn+1];
 IF jsonb_typeof(p_plan) IS DISTINCT FROM 'object' OR octet_length(p_plan::text)>250000 OR
    jsonb_typeof(p_plan->'stations') IS DISTINCT FROM 'array' OR jsonb_typeof(p_plan->'forces') IS DISTINCT FROM 'array' OR
    jsonb_typeof(p_plan->'wings') IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Formato piano non valido'; END IF;
 IF p_plan - ARRAY['stations','forces','wings']::text[] <> '{}'::jsonb OR
    jsonb_array_length(p_plan->'stations')>500 OR jsonb_array_length(p_plan->'forces')>100 OR jsonb_array_length(p_plan->'wings')>600 THEN RAISE EXCEPTION 'Campi o dimensione piano non validi'; END IF;
 FOR st IN SELECT value FROM jsonb_array_elements(p_plan->'stations') LOOP
  IF jsonb_typeof(st) IS DISTINCT FROM 'object' OR st-ARRAY['ship','portId']::text[]<>'{}'::jsonb THEN RAISE EXCEPTION 'Assegnazione non valida'; END IF;
  n:=st->>'ship';pid:=st->>'portId';
  IF n IS NULL OR btrim(n)='' OR pid IS NULL OR n=ANY(used_names) THEN RAISE EXCEPTION 'Nave mancante o ripetuta'; END IF;
  base_name:=campaign_private.v2_hull_name(n);
  IF base_name=ANY(used_hulls) THEN RAISE EXCEPTION 'Scafo ripetuto: %',base_name; END IF;
  SELECT value INTO u FROM jsonb_array_elements(p_ships) WHERE campaign_private.v2_hull_name(value->>'nome')=base_name AND (value->>'anno')::integer<=y
    ORDER BY (value->>'anno')::integer DESC, CASE WHEN value->>'nome' ~ '\(III\)$' THEN 3 WHEN value->>'nome' ~ '\(II\)$' THEN 2 ELSE 1 END DESC LIMIT 1;
  IF NOT FOUND OR u->>'nome' IS DISTINCT FROM n OR coalesce(nullif(u->>'ritirato',''),'9999')::integer<=y THEN RAISE EXCEPTION 'Nave non in servizio: %',n; END IF;
  port:=campaign_private.v2_port(pid,p_side,p_turn);
  key:=upper(btrim(coalesce(u->>'tipo','')));
  -- BB2 richiede una classificazione esplicita, non viene dedotta dall'anno.
  IF key='BB' AND u->'refitted'='true'::jsonb THEN key:='BB2'; END IF;
  SELECT * INTO rule FROM campaign_private.v2_unit_rules WHERE type_id=key;
  IF NOT FOUND OR rule.grade>port.anchor_grade THEN RAISE EXCEPTION 'Classe non supportata: %',n; END IF;
  cur_count:=coalesce((used->>pid)::integer,0)+rule.pcp;
  capacity:=CASE WHEN pid='malta' AND p_turn=5 THEN floor(port.pcp*0.75)::integer ELSE port.pcp END;
  IF cur_count>capacity THEN RAISE EXCEPTION 'Capienza superata: %',port.name; END IF;
  used:=used||jsonb_build_object(pid,cur_count);assigned:=assigned||jsonb_build_object(n,pid);
  used_names:=array_append(used_names,n);used_hulls:=array_append(used_hulls,base_name);
 END LOOP;
 FOR f IN SELECT value FROM jsonb_array_elements(p_plan->'forces') LOOP
  IF jsonb_typeof(f) IS DISTINCT FROM 'object' OR f-ARRAY['id','name','portId','zoneId','mission','shipIds','destinationId','escortFor','escortStart','escortEnd','refuelAtDestination']::text[]<>'{}'::jsonb THEN RAISE EXCEPTION 'Task force non valida'; END IF;
  fid:=f->>'id';pid:=f->>'portId';z:=f->>'zoneId';m:=f->>'mission';
  IF fid IS NULL OR length(btrim(fid)) NOT BETWEEN 1 AND 100 OR fid=ANY(force_ids) OR length(btrim(coalesce(f->>'name',''))) NOT BETWEEN 1 AND 100 OR
     m IS NULL OR m NOT IN ('convoglio','pattugliamento','intercettazione','scorta') OR jsonb_typeof(f->'shipIds') IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Task force incompleta o duplicata'; END IF;
  IF jsonb_array_length(f->'shipIds') NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'Task force senza navi o troppo estesa'; END IF;
  port:=campaign_private.v2_port(pid,p_side,p_turn);
  IF m IN ('convoglio','scorta') AND port.zone_id IS DISTINCT FROM z THEN RAISE EXCEPTION 'Zona base incoerente'; END IF;
  -- v2.11: validate mission fields from the main port, then each ship from its actual base.
  primary_required:=campaign_private.v24_required(f,p_plan);
  has_primary:=false;
  FOR c IN SELECT value FROM jsonb_array_elements(f->'shipIds') LOOP
   IF jsonb_typeof(c) IS DISTINCT FROM 'string' THEN RAISE EXCEPTION 'Identificativo nave non valido'; END IF;
   n:=c#>>'{}';
   actual_port:=assigned->>n;
   IF n=ANY(used_force) OR actual_port IS NULL THEN RAISE EXCEPTION 'Nave non assegnata alla base o già in missione: %',n; END IF;
   SELECT value INTO STRICT u FROM jsonb_array_elements(p_ships) WHERE value->>'nome'=n;
   IF NOT campaign_private.v2_mission_unit_allowed(m,u->>'tipo') THEN RAISE EXCEPTION 'Tipo di nave non consentito per la missione'; END IF;
   IF actual_port=pid THEN
    has_primary:=true; required_nm:=primary_required;
   ELSE
    IF coalesce((f->>'refuelAtDestination')::boolean,false) THEN RAISE EXCEPTION 'Rifornimento non previsto nelle formazioni interporto'; END IF;
    IF m='convoglio' THEN
     required_nm:=2*(campaign_private.v24_route_nm(actual_port,pid)+campaign_private.v24_route_nm(pid,f->>'destinationId'));
    ELSE
     required_nm:=campaign_private.v24_required(f||jsonb_build_object('portId',actual_port),p_plan);
    END IF;
   END IF;
   IF required_nm>campaign_private.v24_budget(u) THEN RAISE EXCEPTION 'Autonomia insufficiente: %',n; END IF;
   used_force:=array_append(used_force,n);
  END LOOP;
  IF NOT has_primary THEN RAISE EXCEPTION 'Selezionare almeno una nave del porto principale'; END IF;
  IF m='convoglio' THEN
   dest:=campaign_private.v2_port(f->>'destinationId',p_side,p_turn);
   IF dest.id=port.id THEN RAISE EXCEPTION 'Destinazione convoglio non valida'; END IF;
  ELSIF m='scorta' THEN
   SELECT value INTO escort FROM jsonb_array_elements(p_plan->'forces') WHERE value->>'id'=f->>'escortFor' AND value->>'mission'='convoglio';
   IF NOT FOUND THEN RAISE EXCEPTION 'Convoglio da scortare non presente'; END IF;
  END IF;
  PERFORM campaign_private.v24_refuel_check(f,p_plan,p_ships,p_side,p_turn);
  force_ids:=array_append(force_ids,fid);
 END LOOP;
 FOR w IN SELECT value FROM jsonb_array_elements(p_plan->'wings') LOOP
  IF jsonb_typeof(w) IS DISTINCT FROM 'object' OR w-ARRAY['id','typeId','baseId','zoneId','carrierShip','forceId']::text[]<>'{}'::jsonb THEN RAISE EXCEPTION 'Stormo non valido'; END IF;
  fid:=w->>'id';n:=w->>'typeId';pid:=w->>'baseId';z:=w->>'zoneId';
  IF fid IS NULL OR length(btrim(fid)) NOT BETWEEN 1 AND 100 OR fid=ANY(wing_ids) OR n IS NULL THEN RAISE EXCEPTION 'Stormo incompleto o duplicato'; END IF;
  SELECT value INTO u FROM jsonb_array_elements(p_air) WHERE value->>'nome'=n AND (value->>'anno')::integer<=y AND coalesce(nullif(value->>'ritirato',''),'9999')::integer>y;
  IF NOT FOUND THEN RAISE EXCEPTION 'Aereo non disponibile: %',n; END IF;
  IF w ? 'carrierShip' THEN
   IF jsonb_typeof(w->'carrierShip') IS DISTINCT FROM 'string' OR btrim(w->>'carrierShip')='' THEN RAISE EXCEPTION 'Portaerei non valida'; END IF;
   carrier:=w->>'carrierShip';
   IF upper(btrim(coalesce(u->>'base',''))) NOT IN ('IMBARCABILE','IMBARCATO') THEN RAISE EXCEPTION 'Aereo non imbarcabile: %',n; END IF;
   SELECT value INTO carrier_unit FROM jsonb_array_elements(p_ships) WHERE value->>'nome'=carrier;
   IF NOT FOUND OR upper(btrim(coalesce(carrier_unit->>'tipo',''))) NOT IN ('CV','CVL') OR assigned->>carrier IS DISTINCT FROM pid OR NOT (carrier=ANY(used_force)) THEN RAISE EXCEPTION 'Portaerei non assegnata a task force nella base: %',carrier; END IF;
   IF NOT EXISTS(SELECT 1 FROM jsonb_array_elements(p_plan->'forces') ff WHERE ff->>'zoneId'=z AND (ff->'shipIds') ? carrier) THEN RAISE EXCEPTION 'Portaerei fuori zona'; END IF;
   IF coalesce(nullif(carrier_unit->>'hangar',''),'3') !~ '^[0-9]{1,2}$' THEN RAISE EXCEPTION 'Hangar non valido'; END IF;
   capacity:=coalesce(nullif(carrier_unit->>'hangar',''),'3')::integer;
   IF capacity>20 THEN RAISE EXCEPTION 'Hangar non valido'; END IF;
   cur_count:=coalesce((hangars->>carrier)::integer,0)+1;
   IF cur_count>capacity THEN RAISE EXCEPTION 'Hangar pieno: %',carrier; END IF;
   hangars:=hangars||jsonb_build_object(carrier,cur_count);
  ELSE
   IF campaign_private.is_carrier_only_aircraft(u) OR coalesce(u->>'base','') NOT IN ('LAND BASED','IDRO','IMBARCABILE') THEN RAISE EXCEPTION 'Aereo non disponibile a terra: %',n; END IF;
  END IF;
  IF w ? 'carrierShip' THEN
   port:=campaign_private.v2_port(pid,p_side,p_turn);
  ELSE
   SELECT * INTO field FROM campaign_private.v2_airfields WHERE id=pid;
   IF NOT FOUND OR campaign_private.v2_airfield_owner(pid,p_turn) IS DISTINCT FROM p_side THEN RAISE EXCEPTION 'Aeroporto non disponibile'; END IF;
   IF NOT campaign_private.v251_air_reachable(pid,z,u) THEN RAISE EXCEPTION 'Raggio operativo aereo insufficiente o non configurato: %',n; END IF;
   cur_count:=coalesce((airfield_count->>pid)::integer,0)+1;
   IF cur_count>field.slots THEN RAISE EXCEPTION 'Slot aeroporto esauriti'; END IF;
   airfield_count:=airfield_count||jsonb_build_object(pid,cur_count);
  END IF;
  -- Land-based air support belongs to exactly one compatible TF or stays independent.
  IF w ? 'forceId' THEN
   IF w ? 'carrierShip' OR jsonb_typeof(w->'forceId') IS DISTINCT FROM 'string' OR length(btrim(coalesce(w->>'forceId',''))) NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'Collegamento stormo-TF non valido'; END IF;
   SELECT value INTO f FROM jsonb_array_elements(p_plan->'forces') WHERE value->>'id'=w->>'forceId';
   IF NOT FOUND THEN RAISE EXCEPTION 'Task force dello stormo inesistente'; END IF;
   IF NOT coalesce(z=ANY(campaign_private.v24_force_zones(f,p_plan)),false) THEN RAISE EXCEPTION 'Task force fuori dalla zona operativa dello stormo'; END IF;
   IF (SELECT count(*) FROM jsonb_array_elements(p_plan->'wings') ww WHERE NOT ww ? 'carrierShip' AND ww->>'forceId'=w->>'forceId')>4 THEN RAISE EXCEPTION 'Massimo 4 stormi terrestri per TF'; END IF;
  END IF;
  cur_count:=coalesce((wing_count->>n)::integer,0)+1;
  IF cur_count>4 THEN RAISE EXCEPTION 'Massimo 4 stormi dello stesso tipo'; END IF;
  wing_count:=wing_count||jsonb_build_object(n,cur_count);wing_ids:=array_append(wing_ids,fid);
 END LOOP;
END; $function$;
CREATE OR REPLACE FUNCTION campaign_private.v2_contacts(p_axis jsonb, p_allies jsonb, p_rolls jsonb, p_pick double precision)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO 'pg_catalog', 'pg_temp'
AS $function$
DECLARE z text; a jsonb; b jsonb; aw jsonb; bw jsonb; ar text; br text; aar text; bar text; ad boolean; bd boolean;
 zones jsonb:='[]'; candidates text[]:='{}'; chosen text; convoy jsonb:='[]'; f jsonb; rec record; status text; detected boolean;
BEGIN
 IF p_pick IS NULL OR NOT (p_pick>=0 AND p_pick<1) OR jsonb_typeof(p_rolls) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Sorteggio non valido'; END IF;
 FOR z IN SELECT id FROM campaign_private.v2_zones ORDER BY id LOOP
  ar:=p_rolls->z->>'axis'; br:=p_rolls->z->>'allies';
  IF ar IS NULL OR br IS NULL OR ar !~ '^[1-6]$' OR br !~ '^[1-6]$' OR jsonb_typeof(p_rolls->z->'axis') IS DISTINCT FROM 'number' OR jsonb_typeof(p_rolls->z->'allies') IS DISTINCT FROM 'number' THEN RAISE EXCEPTION 'D6 non valido: %',z; END IF;
  aar:=p_rolls->z->>'axisAir'; bar:=p_rolls->z->>'alliesAir';
  IF aar IS NULL OR bar IS NULL OR aar !~ '^[1-6]$' OR bar !~ '^[1-6]$' OR jsonb_typeof(p_rolls->z->'axisAir') IS DISTINCT FROM 'number' OR jsonb_typeof(p_rolls->z->'alliesAir') IS DISTINCT FROM 'number' THEN RAISE EXCEPTION 'D6 aereo non valido'; END IF;
  SELECT coalesce(jsonb_agg(value ORDER BY value->>'id'),'[]') INTO a FROM jsonb_array_elements(p_axis->'forces') WHERE z=ANY(campaign_private.v24_force_zones(value,p_axis));
  SELECT coalesce(jsonb_agg(value ORDER BY value->>'id'),'[]') INTO b FROM jsonb_array_elements(p_allies->'forces') WHERE z=ANY(campaign_private.v24_force_zones(value,p_allies));
  SELECT coalesce(jsonb_agg(value ORDER BY value->>'id'),'[]') INTO aw FROM jsonb_array_elements(p_axis->'wings') WHERE campaign_private.v24_wing_in_zone(value,p_axis,z);
  SELECT coalesce(jsonb_agg(value ORDER BY value->>'id'),'[]') INTO bw FROM jsonb_array_elements(p_allies->'wings') WHERE campaign_private.v24_wing_in_zone(value,p_allies,z);
  ad:=jsonb_array_length(b)>0 AND ((ar::integer>=3 AND EXISTS(SELECT 1 FROM jsonb_array_elements(a) WHERE value->>'mission'='pattugliamento')) OR aar::integer>=campaign_private.v251_air_threshold(aw));
  bd:=jsonb_array_length(a)>0 AND ((br::integer>=3 AND EXISTS(SELECT 1 FROM jsonb_array_elements(b) WHERE value->>'mission'='pattugliamento')) OR bar::integer>=campaign_private.v251_air_threshold(bw));
  IF ad OR bd THEN candidates:=array_append(candidates,z); END IF;
  zones:=zones||jsonb_build_array(jsonb_build_object('zoneId',z,'axisDetected',ad,'alliesDetected',bd,'axisRoll',ar::integer,'alliesRoll',br::integer,'axisAirRoll',aar::integer,'alliesAirRoll',bar::integer,'axisForces',campaign_private.v2_entry_groups(a),'alliesForces',campaign_private.v2_entry_groups(b),'axisWings',campaign_private.v2_entry_wings(aw,campaign_private.v2_entry_groups(a)),'alliesWings',campaign_private.v2_entry_wings(bw,campaign_private.v2_entry_groups(b))));
 END LOOP;
 IF cardinality(candidates)>0 THEN
  chosen:=candidates[1+floor(p_pick*cardinality(candidates))::integer];
  SELECT jsonb_agg(CASE WHEN v->>'zoneId'=chosen THEN v||jsonb_build_object('axisWings',campaign_private.v251_battle_wings(v->'axisWings',p_rolls->'axisParticipation'),'alliesWings',campaign_private.v251_battle_wings(v->'alliesWings',p_rolls->'alliesParticipation')) ELSE v END ORDER BY ord) INTO zones FROM jsonb_array_elements(zones) WITH ORDINALITY t(v,ord);
 END IF;

 -- Un solo record per convoglio, anche se avvistato in più settori.
 FOR rec IN SELECT 'axis'::text AS side,p_axis AS plan UNION ALL SELECT 'allies',p_allies LOOP
  FOR f IN SELECT value FROM jsonb_array_elements(rec.plan->'forces') WHERE value->>'mission'='convoglio' LOOP
   ar:=CASE WHEN rec.side='axis' THEN 'alliesDetected' ELSE 'axisDetected' END;
   SELECT value->>'zoneId' INTO z FROM jsonb_array_elements(zones)
    WHERE value->>'zoneId'=ANY(campaign_private.v24_force_zones(f,rec.plan)) AND (value->>ar)::boolean
    ORDER BY (value->>'zoneId'=chosen) DESC NULLS LAST,value->>'zoneId' LIMIT 1;
   status:=CASE WHEN z IS NULL THEN 'riuscito_non_avvistato' WHEN z=chosen THEN 'in_attesa_battaglia' ELSE 'avvistato_non_ingaggiato' END;
   convoy:=convoy||jsonb_build_array(jsonb_build_object('side',rec.side,'forceId',f->>'id','zoneId',coalesce(z,f->>'zoneId'),'scoreZoneId',f->>'zoneId','status',status));
  END LOOP;
 END LOOP;
 RETURN jsonb_build_object('battleZone',chosen,'detectionProtocol','air-operations-v251','candidateZones',to_jsonb(candidates),'zones',zones,'convoys',convoy);
END; $function$;
CREATE OR REPLACE FUNCTION campaign_private.v2_generate_contacts(p_session uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'pg_catalog', 'pg_temp'
AS $function$
DECLARE c campaign_private.v2_sessions; a campaign_private.v2_sides; b campaign_private.v2_sides; rolls jsonb; result jsonb;
BEGIN
 SELECT * INTO STRICT c FROM campaign_private.v2_sessions WHERE id=p_session AND lifecycle='draft' FOR UPDATE;
 IF c.phase<>'locked' THEN RAISE EXCEPTION 'Schieramenti non bloccati'; END IF;
 -- Idempotente: nessun nuovo tiro per lo stesso turno, anche con richieste concorrenti.
 SELECT report INTO result FROM campaign_private.v2_turn_contacts WHERE session_id=p_session AND turn_index=c.turn_index;
 IF FOUND THEN RETURN result; END IF;
 IF EXISTS(SELECT 1 FROM campaign_private.v2_hull_events WHERE session_id=p_session AND turn_index=c.turn_index) THEN RAISE EXCEPTION 'Risoluzione gia avviata'; END IF;
 SELECT * INTO STRICT a FROM campaign_private.v2_sides WHERE session_id=p_session AND side='axis';
 SELECT * INTO STRICT b FROM campaign_private.v2_sides WHERE session_id=p_session AND side='allies';
 IF NOT a.submitted OR NOT b.submitted THEN RAISE EXCEPTION 'Schieramenti non confermati'; END IF;
 PERFORM campaign_private.v2_validate_plan(a.plan,a.catalog_ships,a.catalog_aircraft,'axis',c.turn_index);
 PERFORM campaign_private.v2_validate_plan(b.plan,b.catalog_ships,b.catalog_aircraft,'allies',c.turn_index);
 PERFORM campaign_private.v2_session_transfers(p_session,'axis',a.plan);
 PERFORM campaign_private.v2_session_transfers(p_session,'allies',b.plan);
 SELECT jsonb_object_agg(id,jsonb_build_object('axis',1+floor(random()*6)::integer,'allies',1+floor(random()*6)::integer,'axisAir',1+floor(random()*6)::integer,'alliesAir',1+floor(random()*6)::integer)) INTO rolls FROM campaign_private.v2_zones;
 rolls:=rolls||jsonb_build_object('axisParticipation',(SELECT coalesce(jsonb_object_agg(w->>'id',1+floor(random()*6)::integer),'{}') FROM jsonb_array_elements(a.plan->'wings') w WHERE NOT (w ? 'forceId' OR w ? 'carrierShip')),'alliesParticipation',(SELECT coalesce(jsonb_object_agg(w->>'id',1+floor(random()*6)::integer),'{}') FROM jsonb_array_elements(b.plan->'wings') w WHERE NOT (w ? 'forceId' OR w ? 'carrierShip')));
 result:=campaign_private.v2_contacts(a.plan,b.plan,rolls,random());
 INSERT INTO campaign_private.v2_turn_contacts(session_id,turn_index,report) VALUES(p_session,c.turn_index,result);
 RETURN result;
END; $function$;
-- Intentionally rollback: this is an integration draft, never an installer.
ROLLBACK;
