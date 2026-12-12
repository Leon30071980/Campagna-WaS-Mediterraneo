-- Run ONLY against a disposable candidate database with all 108 private modules installed.
DO $test$
DECLARE base jsonb;state jsonb;r record;res jsonb;after jsonb;attack jsonb;
BEGIN
 SELECT jsonb_object_agg(id,campaign_private.v310_seed('axis',need)) INTO base FROM campaign_private.v310_regions();
 FOR r IN SELECT * FROM campaign_private.v310_regions() WHERE id IN ('malta','crete','cyprus') LOOP
  base:=jsonb_set(base,ARRAY[r.id],campaign_private.v310_seed('allies',r.need)||'{"stock":0,"shortages":2,"capacity":50}'::jsonb);
 END LOOP;
 res:=campaign_private.v321_resolve_territories(base,'{}',9,'[]');
 IF res->'logisticsNext'->'malta'->>'owner'<>'allies' OR res->'logisticsNext'->'crete'->>'owner'<>'allies' OR res->'logisticsNext'->'cyprus'->>'owner'<>'allies' THEN RAISE EXCEPTION 'Isola conquistata automaticamente';END IF;
 attack:='[{"id":"test","side":"axis","region":"malta","roll":6,"landed":1,"air":0,"naval":0}]';
 res:=campaign_private.v321_resolve_territories(base,'{}',9,attack);after:=res->'logisticsNext';
 IF after->'malta'->>'owner'<>'axis' OR after->'malta'->>'stock'<>'2' OR after->'malta'->>'shortages'<>'0' OR NOT EXISTS(SELECT 1 FROM jsonb_array_elements(res->'territorialScores') v WHERE v->>'region'='malta' AND v->>'points'='100') THEN RAISE EXCEPTION 'Conquista o punteggio Malta incoerente';END IF;
 res:=campaign_private.v321_resolve_territories(base,'{"malta":2}',9,attack);
 IF res->'amphibiousResults'->0->>'supplied'<>'true' OR res->'amphibiousResults'->0->>'modifier'<>'0' THEN RAISE EXCEPTION 'Rifornimento difensore non applicato';END IF;
 res:=campaign_private.v321_resolve_territories(base,'{}',9,jsonb_set(attack,'{0,landed}','0'));
 IF res->'logisticsNext'->'malta'->>'owner'<>'allies' OR res->'amphibiousResults'->0->>'success'<>'false' THEN RAISE EXCEPTION 'Conquista con zero TR';END IF;
 state:=jsonb_set(after,'{malta}',after->'malta'||'{"stock":0,"shortages":1,"capacity":75}'::jsonb);
 res:=campaign_private.v321_resolve_territories(state,'{}',10,'[{"id":"recapture","side":"allies","region":"malta","roll":6,"landed":1,"air":0,"naval":0}]');
 IF res->'logisticsNext'->'malta'->>'owner'<>'allies' OR NOT EXISTS(SELECT 1 FROM jsonb_array_elements(res->'territorialScores') v WHERE v->>'region'='malta' AND v->>'side'='allies' AND v->>'points'='100') THEN RAISE EXCEPTION 'Riconquista senza punti pieni';END IF;
END $test$;
