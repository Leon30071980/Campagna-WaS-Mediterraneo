-- v3.21 candidate: private server planning contract. NOT AN INSTALLER.
-- Apply only with the final 108 transaction, after expansion to 15 territories.
-- Do not wire save/submit until the resolution pipeline is ready.
CREATE FUNCTION campaign_private.v321_territory_rules() RETURNS TABLE(id text,min_transports int,defense int,points int,island boolean) LANGUAGE sql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
 VALUES ('malta',2,5,100,true),('sicily',3,5,100,true),('sardinia',2,4,50,true),('crete',2,4,75,true),('dodecanese',1,3,50,true),('cyprus',1,3,50,true),('albania',1,3,50,false),('greece',3,4,100,false),('tripoli',2,3,50,false),('bengasi',2,3,50,false),('tobruk',2,4,50,false),('tunisia',2,4,75,false),('algeria',3,4,75,false),('mersa',2,3,50,false),('egypt',3,5,100,false)
$f$;
CREATE FUNCTION campaign_private.v321_landing(p_roll int,p_transports int,p_defense int,p_critical boolean,p_air int,p_naval int,p_supplied boolean) RETURNS jsonb LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE modifier int;
BEGIN
 IF p_roll IS NULL OR p_roll NOT BETWEEN 1 AND 6 OR p_transports IS NULL OR p_transports NOT BETWEEN 0 AND 3 OR p_defense IS NULL OR p_defense NOT IN (3,4,5) OR p_critical IS NULL OR p_air IS NULL OR p_air NOT BETWEEN -1 AND 1 OR p_naval IS NULL OR p_naval NOT BETWEEN -1 AND 1 OR p_supplied IS NULL THEN RAISE EXCEPTION 'Parametri sbarco non validi';END IF;
 modifier:=p_critical::int+greatest(0,p_transports-1)+p_air+p_naval-p_supplied::int;
 RETURN jsonb_build_object('roll',p_roll,'modifier',modifier,'threshold',p_defense+1,'success',p_transports>0 AND p_roll<>1 AND (p_roll=6 OR p_roll+modifier>=p_defense+1));
END $f$;
CREATE FUNCTION campaign_private.v321_validate_amphibious(p_session uuid,p_side text,p_plan jsonb) RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE c campaign_private.v2_sessions;d campaign_private.v2_sides;op jsonb;ordinary jsonb;region_id text;state jsonb;rule record;rr campaign_private.v24_route;origin text;target text;n int;used int;available int;ship_id text;st jsonb;u jsonb;transfers jsonb;approach int;required_nm int;details jsonb:='[]';
BEGIN
 IF p_side IS NULL OR p_side NOT IN ('axis','allies') OR jsonb_typeof(p_plan) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Piano anfibio non valido';END IF;
 SELECT * INTO STRICT c FROM campaign_private.v2_sessions WHERE id=p_session AND lifecycle='draft';
 SELECT * INTO STRICT d FROM campaign_private.v2_sides WHERE session_id=p_session AND side=p_side;
 ordinary:=p_plan-'amphibious';
 PERFORM campaign_private.v2_validate_plan(ordinary,d.catalog_ships,d.catalog_aircraft,p_side,c.turn_index);
 transfers:=campaign_private.v2_session_transfers(p_session,p_side,ordinary);
 IF NOT (p_plan?'amphibious') THEN RETURN NULL;END IF;
 op:=p_plan->'amphibious';
 IF jsonb_typeof(op) IS DISTINCT FROM 'object' OR op-ARRAY['id','name','mission','portId','destinationId','shipIds','transports','routeZones','afterCapture']::text[]<>'{}'::jsonb OR op->>'mission' IS DISTINCT FROM 'anfibio' OR jsonb_typeof(op->'id') IS DISTINCT FROM 'string' OR jsonb_typeof(op->'name') IS DISTINCT FROM 'string' OR length(btrim(coalesce(op->>'id',''))) NOT BETWEEN 1 AND 100 OR length(btrim(coalesce(op->>'name',''))) NOT BETWEEN 1 AND 100 OR op->>'afterCapture' IS NULL OR op->>'afterCapture' NOT IN ('return','stay') THEN RAISE EXCEPTION 'Formato missione anfibia non valido';END IF;
 IF EXISTS(SELECT 1 FROM jsonb_array_elements(ordinary->'forces') f WHERE f->>'id'=op->>'id') THEN RAISE EXCEPTION 'Identificativo TF duplicato';END IF;
 origin:=op->>'portId';target:=op->>'destinationId';region_id:=campaign_private.v310_region(target);
 IF campaign_private.v310_owner(origin,c.turn_index,p_session) IS DISTINCT FROM p_side OR campaign_private.v316_source_base(origin,p_side,c.turn_index)<=0 OR origin IS NULL OR target IS NULL OR origin=target THEN RAISE EXCEPTION 'Porto sorgente non valido';END IF;
 SELECT * INTO STRICT rule FROM campaign_private.v321_territory_rules() WHERE id=region_id;
 state:=campaign_private.v310_current(p_session,c.turn_index)->region_id;
 IF state->>'owner' IS NULL OR state->>'owner' NOT IN ('axis','allies') OR state->>'owner'=p_side OR campaign_private.v310_owner(target,c.turn_index,p_session) IS DISTINCT FROM state->>'owner' OR coalesce((state->>'shortages')::int,0)<1 THEN RAISE EXCEPTION 'Territorio non attaccabile';END IF;
 IF jsonb_typeof(op->'transports') IS DISTINCT FROM 'number' OR coalesce(op->>'transports','') !~ '^[1-3]$' THEN RAISE EXCEPTION 'Trasporti non validi';END IF;
 n:=(op->>'transports')::int;
 IF n<rule.min_transports THEN RAISE EXCEPTION 'Trasporti inferiori al minimo territoriale';END IF;
 SELECT count(*)::int INTO used FROM jsonb_array_elements(ordinary->'forces') f WHERE f->>'mission'='convoglio' AND f->>'portId'=origin;
 available:=campaign_private.v316_source_available(p_session,c.turn_index,p_side,origin);
 IF available IS NULL OR used+n>available THEN RAISE EXCEPTION 'Trasporti sorgente insufficienti';END IF;
 IF jsonb_typeof(op->'shipIds') IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Elenco navi non valido';END IF;
 IF jsonb_array_length(op->'shipIds') NOT BETWEEN 3 AND 100 OR EXISTS(SELECT 1 FROM jsonb_array_elements(op->'shipIds') j WHERE jsonb_typeof(j) IS DISTINCT FROM 'string') OR (SELECT count(DISTINCT value) FROM jsonb_array_elements_text(op->'shipIds'))<>jsonb_array_length(op->'shipIds') THEN RAISE EXCEPTION 'Servono almeno tre navi distinte';END IF;
 -- Reuse the authoritative 107 voyage, including optional manual sector sequence.
 rr:=campaign_private.v317_convoy_route(op||jsonb_build_object('mission','convoglio'));
 FOR ship_id IN SELECT value FROM jsonb_array_elements_text(op->'shipIds') LOOP
  SELECT value INTO STRICT st FROM jsonb_array_elements(ordinary->'stations') WHERE value->>'ship'=ship_id;
  SELECT value INTO STRICT u FROM jsonb_array_elements(d.catalog_ships) WHERE value->>'nome'=ship_id;
  IF upper(btrim(coalesce(u->>'tipo',''))) NOT IN ('BB','BB2','BC','CV','CVL','CA','CL','DD','DE','TB') OR campaign_private.v2_hull_name(ship_id)=ANY(coalesce(d.sunk_hulls,ARRAY[]::text[])) OR coalesce((d.hull_damage->>campaign_private.v2_hull_name(ship_id))::int,0)>0 OR EXISTS(SELECT 1 FROM jsonb_array_elements(ordinary->'forces') f WHERE (f->'shipIds')?ship_id) OR EXISTS(SELECT 1 FROM jsonb_array_elements(transfers) t WHERE t->>'ship'=ship_id) THEN RAISE EXCEPTION 'Nave non disponibile per sbarco: %',ship_id;END IF;
  approach:=CASE WHEN st->>'portId'=origin THEN 0 ELSE campaign_private.v24_route_nm(st->>'portId',origin) END;
  required_nm:=2*(approach+rr.nm);
  IF required_nm>campaign_private.v24_budget(u) THEN RAISE EXCEPTION 'Autonomia A/R insufficiente: %',ship_id;END IF;
  details:=details||jsonb_build_array(jsonb_build_object('id',ship_id,'required',required_nm,'budget',campaign_private.v24_budget(u)));
 END LOOP;
 RETURN jsonb_build_object('region',region_id,'zones',to_jsonb(rr.zones),'nm',rr.nm,'defense',rule.defense,'points',rule.points,'transports',n,'remaining',available-used-n,'ships',details);
END $f$;
REVOKE ALL ON FUNCTION campaign_private.v321_territory_rules() FROM PUBLIC;
REVOKE ALL ON FUNCTION campaign_private.v321_landing(int,int,int,boolean,int,int,boolean) FROM PUBLIC;
REVOKE ALL ON FUNCTION campaign_private.v321_validate_amphibious(uuid,text,jsonb) FROM PUBLIC;
-- No public RPC and no production mutation in this module.
