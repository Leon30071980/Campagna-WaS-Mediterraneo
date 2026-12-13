-- v3.21 candidate: validate all tactical results using the current v2 validator.
-- Private functions only. Does not replace public RPCs or activate production.
CREATE FUNCTION campaign_private.v321_validate_battle_bundle(p_report jsonb,p_side text,p_submission jsonb) RETURNS jsonb
LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE b jsonb;r jsonb;land jsonb;cv jsonb;one_report jsonb;combined jsonb;item record;tr_id text;i int;allowed_tr text[];seen_ships text[]:='{}';seen_wings text[]:='{}';seen_cv text[]:='{}';seen_tr text[]:='{}';n text;hits jsonb:='{}';convoys jsonb:='{}';air_losses jsonb:='[]';transport_results jsonb:='{}';bundle jsonb;
BEGIN
 IF p_side IS NULL OR p_side NOT IN ('axis','allies') OR jsonb_typeof(p_report->'battles') IS DISTINCT FROM 'array' OR jsonb_array_length(p_report->'battles') NOT BETWEEN 1 AND 3 OR jsonb_typeof(p_submission) IS DISTINCT FROM 'object' OR p_submission-ARRAY['battles']::text[]<>'{}'::jsonb OR jsonb_typeof(p_submission->'battles') IS DISTINCT FROM 'object' OR octet_length(p_submission::text)>300000 THEN RAISE EXCEPTION 'Esito stagionale non valido';END IF;
 bundle:=p_submission->'battles';
 IF (SELECT count(*) FROM jsonb_object_keys(bundle))<>jsonb_array_length(p_report->'battles') OR (SELECT count(DISTINCT value->>'id') FROM jsonb_array_elements(p_report->'battles'))<>jsonb_array_length(p_report->'battles') THEN RAISE EXCEPTION 'Esiti battaglie incompleti';END IF;
 FOR b IN SELECT value FROM jsonb_array_elements(p_report->'battles') LOOP
  r:=bundle->(b->>'id');
  IF jsonb_typeof(r) IS DISTINCT FROM 'object' OR r-ARRAY['hits','convoys','airLosses','transports']::text[]<>'{}'::jsonb OR jsonb_typeof(r->'hits') IS DISTINCT FROM 'object' OR jsonb_typeof(r->'convoys') IS DISTINCT FROM 'object' OR jsonb_typeof(r->'airLosses') IS DISTINCT FROM 'array' OR jsonb_typeof(r->'transports') IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Esito battaglia non valido: %',b->>'id';END IF;
  FOR n IN SELECT sh.value FROM jsonb_array_elements(b->(p_side||'Forces')) f CROSS JOIN LATERAL jsonb_array_elements_text(f->'shipIds') sh LOOP
   IF n IS NULL OR n=ANY(seen_ships) THEN RAISE EXCEPTION 'Nave in piu battaglie: %',n;END IF;seen_ships:=array_append(seen_ships,n);
  END LOOP;
  FOR n IN SELECT value->>'id' FROM jsonb_array_elements(b->(p_side||'Wings')) LOOP
   IF n IS NULL OR n=ANY(seen_wings) THEN RAISE EXCEPTION 'Stormo in piu battaglie: %',n;END IF;seen_wings:=array_append(seen_wings,n);
  END LOOP;
  SELECT coalesce(jsonb_agg(value ORDER BY value->>'forceId'),'[]') INTO cv FROM jsonb_array_elements(p_report->'convoys') WHERE value->>'side'=p_side AND value->>'battleId'=b->>'id' AND value->>'status'='in_attesa_battaglia';
  FOR n IN SELECT value->>'forceId' FROM jsonb_array_elements(cv) LOOP
   IF n IS NULL OR n=ANY(seen_cv) THEN RAISE EXCEPTION 'Convoglio in piu battaglie';END IF;seen_cv:=array_append(seen_cv,n);
  END LOOP;
  one_report:=jsonb_build_object('battleZone',b->>'zoneId','zones',jsonb_build_array(b),'convoys',cv);
  combined:='{"winner":"draw","axisHits":{},"alliesHits":{},"axisConvoys":{},"alliesConvoys":{},"axisAirLosses":[],"alliesAirLosses":[]}'::jsonb||jsonb_build_object(p_side||'Hits',r->'hits',p_side||'Convoys',r->'convoys',p_side||'AirLosses',r->'airLosses');
  PERFORM campaign_private.v2_validate_battle_result(one_report,combined);
  allowed_tr:='{}';
  FOR land IN SELECT value FROM jsonb_array_elements(b->'landings') WHERE value->>'side'=p_side LOOP
   IF coalesce(land->>'id','')='' OR coalesce(land->>'transports','') !~ '^[1-3]$' THEN RAISE EXCEPTION 'TR-A non validi';END IF;
   FOR i IN 1..(land->>'transports')::int LOOP
    tr_id:=(land->>'id')||':TR-A:'||i;
    IF tr_id=ANY(seen_tr) THEN RAISE EXCEPTION 'Trasporto in piu battaglie';END IF;
    seen_tr:=array_append(seen_tr,tr_id);allowed_tr:=array_append(allowed_tr,tr_id);
   END LOOP;
  END LOOP;
  IF (SELECT count(*) FROM jsonb_object_keys(r->'transports'))<>cardinality(allowed_tr) THEN RAISE EXCEPTION 'Esiti TR-A incompleti';END IF;
  FOR item IN SELECT * FROM jsonb_each(r->'transports') LOOP
   IF NOT item.key=ANY(allowed_tr) OR jsonb_typeof(item.value) IS DISTINCT FROM 'object' OR item.value-ARRAY['hull','reached']::text[]<>'{}'::jsonb OR jsonb_typeof(item.value->'hull') IS DISTINCT FROM 'number' OR coalesce(item.value->>'hull','') !~ '^[0-3]$' OR jsonb_typeof(item.value->'reached') IS DISTINCT FROM 'boolean' THEN RAISE EXCEPTION 'Esito TR-A non valido: %',item.key;END IF;
  END LOOP;
  hits:=hits||(r->'hits');convoys:=convoys||(r->'convoys');air_losses:=air_losses||(r->'airLosses');transport_results:=transport_results||(r->'transports');
 END LOOP;
 IF EXISTS(SELECT 1 FROM jsonb_array_elements(p_report->'convoys') q WHERE q->>'side'=p_side AND q->>'status'='in_attesa_battaglia' AND NOT (coalesce(q->>'forceId','')=ANY(seen_cv))) THEN RAISE EXCEPTION 'Convoglio ingaggiato senza battaglia';END IF;
 RETURN jsonb_build_object('hits',hits,'convoys',convoys,'airLosses',(SELECT coalesce(jsonb_agg(value ORDER BY value),'[]') FROM jsonb_array_elements(air_losses)),'transportResults',transport_results,'battles',bundle);
END $f$;
-- Check actual hulls from the authenticated faction row before any persistent write.
CREATE FUNCTION campaign_private.v321_validate_battle_hulls(p_catalog jsonb,p_damage jsonb,p_sunk text[],p_own jsonb) RETURNS void
LANGUAGE plpgsql STABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE item record;u jsonb;k text;remaining int;
BEGIN
 FOR item IN SELECT * FROM jsonb_each(p_own->'hits') LOOP
  SELECT value INTO STRICT u FROM jsonb_array_elements(p_catalog) WHERE value->>'nome'=item.key;
  k:=campaign_private.v2_hull_name(item.key);remaining:=(u->>'maxHull')::int-coalesce((p_damage->>k)::int,0);
  IF remaining IS NULL OR remaining NOT BETWEEN 1 AND 8 OR k=ANY(p_sunk) OR (item.value::text)::int>remaining THEN RAISE EXCEPTION 'Danno superiore agli Hull residui: %',item.key;END IF;
 END LOOP;
END $f$;
-- Whitelist, not subtraction: no route/origin/destination or enemy plan details.
CREATE FUNCTION campaign_private.v321_public_battles(p_report jsonb,p_side text,p_reveal boolean) RETURNS jsonb
LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE b jsonb;out_b jsonb;s text;out_all jsonb:='[]';fs jsonb;ws jsonb;
BEGIN
 IF p_side IS NULL OR p_side NOT IN ('axis','allies') OR p_reveal IS NULL THEN RAISE EXCEPTION 'Fazione non valida';END IF;
 FOR b IN SELECT value FROM jsonb_array_elements(p_report->'battles') LOOP
  out_b:=jsonb_build_object('id',b->>'id','zoneId',b->>'zoneId','ordinary',b->'ordinary','landings',(SELECT coalesce(jsonb_agg(jsonb_build_object('side',value->>'side','id',value->>'id','transports',value->'transports')),'[]') FROM jsonb_array_elements(b->'landings') WHERE p_reveal OR value->>'side'=p_side));
  FOREACH s IN ARRAY ARRAY['axis','allies'] LOOP
   IF s<>p_side AND NOT p_reveal THEN CONTINUE;END IF;
   SELECT coalesce(jsonb_agg(jsonb_build_object('id',value->>'id','mission',value->>'mission','shipIds',value->'shipIds','entryTurn',coalesce((value->>'entryTurn')::int,1)) ORDER BY value->>'id'),'[]') INTO fs FROM jsonb_array_elements(b->(s||'Forces'));
   SELECT coalesce(jsonb_agg(jsonb_build_object('id',value->>'id','typeId',value->>'typeId','forceId',value->>'forceId','carrierShip',value->>'carrierShip','entryTurn',coalesce((value->>'entryTurn')::int,1)) ORDER BY value->>'id'),'[]') INTO ws FROM jsonb_array_elements(b->(s||'Wings'));
   out_b:=out_b||jsonb_build_object(s||'Forces',fs,s||'Wings',ws);
  END LOOP;
  out_all:=out_all||jsonb_build_array(out_b);
 END LOOP;
 RETURN out_all;
END $f$;
REVOKE ALL ON FUNCTION campaign_private.v321_validate_battle_bundle(jsonb,text,jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION campaign_private.v321_validate_battle_hulls(jsonb,jsonb,text[],jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION campaign_private.v321_public_battles(jsonb,text,boolean) FROM PUBLIC;
