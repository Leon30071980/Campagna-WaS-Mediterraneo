-- v3.21 candidate: territorial resolution separated into supply, landings, land offensives.
-- Private functions only; not a migration or an active RPC. Requires the 15-region registry
-- and v321_territory_rules / v321_landing from 108_amphibious_planning.sql.
CREATE FUNCTION campaign_private.v321_supply_phase(p_state jsonb,p_receipts jsonb) RETURNS jsonb
LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE r record;q jsonb;new_state jsonb:='{}';avail jsonb:='{}';received jsonb:='{}';land_map jsonb:='{}';owner text;land int;delivered int;total int;deficit int;old_short int;need int;st int;cap int;
BEGIN
 IF jsonb_typeof(p_state) IS DISTINCT FROM 'object' OR jsonb_typeof(p_receipts) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Stato logistico non valido';END IF;
 FOR r IN SELECT * FROM campaign_private.v310_regions() LOOP
  q:=p_state->r.id;owner:=q->>'owner';
  IF owner IS NULL OR owner NOT IN ('axis','allies','neutral') OR coalesce((q->>'need')::int,-1)<>r.need OR coalesce((q->>'stock')::int,-1) NOT BETWEEN 0 AND r.need*3 OR coalesce((q->>'shortages')::int,-1)<0 THEN RAISE EXCEPTION 'Stato logistico non valido: %',r.id;END IF;
  delivered:=greatest(0,coalesce((p_receipts->>r.id)::int,0));
  -- Preserve the current 105 land contributions.
  land:=CASE WHEN owner='allies' AND r.id='egypt' THEN 2 WHEN owner='allies' AND r.id='algeria' THEN 2 WHEN owner='axis' AND r.id='greece' THEN 1 ELSE 0 END;
  IF owner='neutral' THEN delivered:=0;land:=0;END IF;
  received:=received||jsonb_build_object(r.id,delivered);land_map:=land_map||jsonb_build_object(r.id,land);
  avail:=avail||jsonb_build_object(r.id,(q->>'stock')::int+delivered+land);
 END LOOP;
 avail:=campaign_private.v310_pool(p_state,avail,ARRAY['tobruk','bengasi','tripoli']);
 avail:=campaign_private.v310_pool(p_state,avail,ARRAY['mersa','egypt']);
 FOR r IN SELECT * FROM campaign_private.v310_regions() LOOP
  q:=p_state->r.id;owner:=q->>'owner';need:=r.need;total:=(avail->>r.id)::int;old_short:=(q->>'shortages')::int;
  deficit:=CASE WHEN owner='neutral' OR total>=need THEN 0 ELSE old_short+1 END;
  st:=CASE WHEN owner='neutral' THEN 0 ELSE least(need*3,greatest(0,total-need)) END;
  cap:=CASE WHEN deficit>=2 THEN 50 WHEN deficit=1 THEN 75 ELSE 100 END;
  new_state:=new_state||jsonb_build_object(r.id,jsonb_build_object('owner',owner,'stock',st,'need',need,'max',need*3,'shortages',deficit,'delivered',(received->>r.id)::int,'land',(land_map->>r.id)::int,'capacity',cap,'change',NULL));
 END LOOP;
 RETURN new_state;
END $f$;
CREATE FUNCTION campaign_private.v321_land_phase(p_state jsonb,p_next int,p_protected text[]) RETURNS jsonb
LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE new_state jsonb:=p_state;before_attacks jsonb;front text[]:=ARRAY['tripoli','bengasi','tobruk','mersa','egypt'];i int;a text;b text;
BEGIN
 IF p_next IS NULL OR p_next NOT BETWEEN 1 AND 10 OR p_protected IS NULL THEN RAISE EXCEPTION 'Stagione non valida';END IF;
 -- Neutral political entries are not enemy conquests; retain the existing schedule.
 IF p_next>=1 THEN
  IF new_state->'greece'->>'owner'='neutral' THEN new_state:=jsonb_set(new_state,'{greece}',campaign_private.v310_seed('allies',2,'Ingresso della Grecia in guerra')||jsonb_build_object('previousOwner','neutral'));END IF;
  IF new_state->'crete'->>'owner'='neutral' THEN new_state:=jsonb_set(new_state,'{crete}',campaign_private.v310_seed('allies',1,'Ingresso della Grecia in guerra')||jsonb_build_object('previousOwner','neutral'));END IF;
 END IF;
 IF p_next>=7 THEN
  IF new_state->'algeria'->>'owner'='neutral' THEN new_state:=jsonb_set(new_state,'{algeria}',campaign_private.v310_seed('allies',2,'Operazione Torch')||jsonb_build_object('previousOwner','neutral'));END IF;
  IF new_state->'tunisia'->>'owner'='neutral' THEN new_state:=jsonb_set(new_state,'{tunisia}',campaign_private.v310_seed('axis',2,'Occupazione della Tunisia dopo Torch')||jsonb_build_object('previousOwner','neutral'));END IF;
 END IF;
 before_attacks:=new_state;
 IF p_next>=2 THEN
  FOR i IN 1..4 LOOP
   a:=front[i];b:=front[i+1];
   IF NOT (a=ANY(p_protected) OR b=ANY(p_protected)) AND campaign_private.v310_ready(before_attacks,a,'axis') AND campaign_private.v310_critical(before_attacks,b,'allies') THEN new_state:=campaign_private.v310_change(new_state,b,'axis','Controffensiva dell Asse dal settore '||a);EXIT;END IF;
  END LOOP;
  FOR i IN REVERSE 5..2 LOOP
   a:=front[i];b:=front[i-1];
   IF NOT (a=ANY(p_protected) OR b=ANY(p_protected)) AND campaign_private.v310_ready(before_attacks,a,'allies') AND campaign_private.v310_critical(before_attacks,b,'axis') THEN new_state:=campaign_private.v310_change(new_state,b,'allies','Offensiva alleata dal settore '||a);EXIT;END IF;
  END LOOP;
  IF NOT ('greece'=ANY(p_protected)) AND campaign_private.v310_critical(before_attacks,'greece','allies') THEN new_state:=campaign_private.v310_change(new_state,'greece','axis','Offensiva terrestre nei Balcani');END IF;
 END IF;
 IF p_next>=8 THEN
  IF NOT ('tunisia'=ANY(p_protected)) AND campaign_private.v310_critical(before_attacks,'tunisia','axis') AND ((NOT ('tripoli'=ANY(p_protected)) AND campaign_private.v310_ready(before_attacks,'tripoli','allies')) OR (NOT ('algeria'=ANY(p_protected)) AND campaign_private.v310_ready(before_attacks,'algeria','allies'))) THEN new_state:=campaign_private.v310_change(new_state,'tunisia','allies','Offensiva alleata in Tunisia');END IF;
  IF NOT ('tripoli'=ANY(p_protected) OR 'tunisia'=ANY(p_protected)) AND campaign_private.v310_ready(before_attacks,'tripoli','axis') AND campaign_private.v310_critical(before_attacks,'tunisia','allies') THEN new_state:=campaign_private.v310_change(new_state,'tunisia','axis','Controffensiva in Tunisia');END IF;
  IF NOT ('tunisia'=ANY(p_protected) OR 'algeria'=ANY(p_protected)) AND campaign_private.v310_ready(before_attacks,'tunisia','axis') AND campaign_private.v310_critical(before_attacks,'algeria','allies') THEN new_state:=campaign_private.v310_change(new_state,'algeria','axis','Controffensiva in Algeria');END IF;
 END IF;
 -- Preserve the old continental Greece counteroffensive condition. Crete supplies support,
 -- but Crete itself never changes control through this phase.
 IF p_next>=9 AND NOT ('greece'=ANY(p_protected) OR 'crete'=ANY(p_protected)) AND campaign_private.v310_critical(before_attacks,'greece','axis') AND campaign_private.v310_ready(before_attacks,'crete','allies') THEN new_state:=campaign_private.v310_change(new_state,'greece','allies','Riconquista alleata della Grecia');END IF;
 RETURN new_state;
END $f$;
CREATE FUNCTION campaign_private.v321_resolve_territories(p_state jsonb,p_receipts jsonb,p_next int,p_landings jsonb) RETURNS jsonb
LANGUAGE plpgsql IMMUTABLE SET search_path TO 'pg_catalog','pg_temp' AS $f$
DECLARE next_state jsonb;attack jsonb;rule record;side text;rid text;old_owner text;new_owner text;roll_result jsonb;results jsonb:='[]';points jsonb:='[]';protected text[]:='{}';seen_sides text[]:='{}';seen_targets text[]:='{}';critical boolean;supplied boolean;
BEGIN
 IF jsonb_typeof(p_landings) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Esiti anfibi non validi';END IF;
 IF jsonb_array_length(p_landings)>2 THEN RAISE EXCEPTION 'Troppe operazioni anfibie';END IF;
 next_state:=campaign_private.v321_supply_phase(p_state,p_receipts);
 -- p_landings is an INTERNAL trusted result prepared from locked plans, agreed transport
 -- objectives, actual surviving units and persisted dice. It is never a client payload.
 FOR attack IN SELECT value FROM jsonb_array_elements(p_landings) LOOP
  IF jsonb_typeof(attack) IS DISTINCT FROM 'object' OR attack-ARRAY['id','side','region','roll','landed','air','naval']::text[]<>'{}'::jsonb OR coalesce(attack->>'id','')='' OR attack->>'side' IS NULL OR attack->>'side' NOT IN ('axis','allies') OR attack->>'region' IS NULL THEN RAISE EXCEPTION 'Esito anfibio non valido';END IF;
  side:=attack->>'side';rid:=attack->>'region';old_owner:=p_state->rid->>'owner';
  IF side=ANY(seen_sides) OR rid=ANY(seen_targets) OR old_owner IS NULL OR old_owner NOT IN ('axis','allies') OR old_owner=side OR coalesce((p_state->rid->>'shortages')::int,0)<1 THEN RAISE EXCEPTION 'Operazione anfibia non autorizzata';END IF;
  seen_sides:=array_append(seen_sides,side);seen_targets:=array_append(seen_targets,rid);
  SELECT * INTO STRICT rule FROM campaign_private.v321_territory_rules() WHERE id=rid;
  IF EXISTS(SELECT 1 FROM unnest(ARRAY['roll','landed','air','naval']) k WHERE jsonb_typeof(attack->k) IS DISTINCT FROM 'number' OR coalesce(attack->>k,'') !~ '^-?[0-9]+$') THEN RAISE EXCEPTION 'Parametri risoluzione non validi';END IF;
  critical:=(p_state->rid->>'shortages')::int>=2;
  supplied:=(next_state->rid->>'shortages')::int=0;
  roll_result:=campaign_private.v321_landing((attack->>'roll')::int,(attack->>'landed')::int,rule.defense,critical,(attack->>'air')::int,(attack->>'naval')::int,supplied);
  results:=results||jsonb_build_array(attack||roll_result||jsonb_build_object('critical',critical,'supplied',supplied,'points',CASE WHEN (roll_result->>'success')::boolean THEN rule.points ELSE 0 END));
  IF (roll_result->>'success')::boolean THEN
   next_state:=campaign_private.v310_change(next_state,rid,side,'Conquista anfibia');
   protected:=array_append(protected,rid);
  END IF;
 END LOOP;
 next_state:=campaign_private.v321_land_phase(next_state,p_next,protected);
 -- A change from neutral ownership is not scored. A genuine enemy conquest, including
 -- a reconquest, is worth the full value; no repeated event for an unchanged owner.
 FOR rule IN SELECT * FROM campaign_private.v321_territory_rules() ORDER BY id LOOP
  rid:=rule.id;old_owner:=p_state->rid->>'owner';new_owner:=next_state->rid->>'owner';
  IF old_owner IN ('axis','allies') AND new_owner IN ('axis','allies') AND old_owner<>new_owner THEN
   IF rule.island AND NOT rid=ANY(protected) THEN RAISE EXCEPTION 'Conquista insulare senza sbarco: %',rid;END IF;
   points:=points||jsonb_build_array(jsonb_build_object('region',rid,'side',new_owner,'previousOwner',old_owner,'points',rule.points,'kind',CASE WHEN rid=ANY(protected) THEN 'amphibious' ELSE 'land' END));
  END IF;
 END LOOP;
 RETURN jsonb_build_object('logisticsNext',next_state,'amphibiousResults',results,'territorialScores',points);
END $f$;
REVOKE ALL ON FUNCTION campaign_private.v321_supply_phase(jsonb,jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION campaign_private.v321_land_phase(jsonb,int,text[]) FROM PUBLIC;
REVOKE ALL ON FUNCTION campaign_private.v321_resolve_territories(jsonb,jsonb,int,jsonb) FROM PUBLIC;
