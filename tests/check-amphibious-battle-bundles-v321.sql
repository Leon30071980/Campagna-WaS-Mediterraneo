-- Disposable 108 transaction only, after 108_amphibious_battle_bundles.sql.
DO $test$
DECLARE r jsonb:='{"battles":[{"id":"battle-sicilia","zoneId":"sicilia","ordinary":false,"axisForces":[{"id":"ax","shipIds":["ZARA"],"portId":"napoli","destinationId":"malta","mission":"anfibio"}],"axisWings":[{"id":"a1","typeId":"F"}],"alliesForces":[{"id":"al","shipIds":["HOOD"],"portId":"gibilterra","mission":"pattugliamento"}],"alliesWings":[],"landings":[{"side":"axis","id":"op1","transports":2}]},{"id":"battle-ionio","zoneId":"ionio","ordinary":true,"axisForces":[{"id":"cv1","shipIds":["GRANATIERE"]}],"axisWings":[],"alliesForces":[],"alliesWings":[],"landings":[]}],"convoys":[{"side":"axis","forceId":"cv1","battleId":"battle-ionio","status":"in_attesa_battaglia"}]}'::jsonb;
 sub jsonb:='{"battles":{"battle-sicilia":{"hits":{"ZARA":2},"airLosses":["a1"],"convoys":{},"transports":{"op1:TR-A:1":{"hull":2,"reached":true},"op1:TR-A:2":{"hull":0,"reached":false}}},"battle-ionio":{"hits":{"GRANATIERE":1},"airLosses":[],"convoys":{"cv1":false},"transports":{}}}}'::jsonb;
 v jsonb;bad jsonb;rejected boolean;
BEGIN
 v:=campaign_private.v321_validate_battle_bundle(r,'axis',sub);
 IF v->'hits'<>'{"ZARA":2,"GRANATIERE":1}'::jsonb OR v->'convoys'<>'{"cv1":false}'::jsonb OR v->'airLosses'<>'["a1"]'::jsonb OR jsonb_typeof(v->'transportResults'->'op1:TR-A:1'->'reached')<>'boolean' THEN RAISE EXCEPTION 'Aggregazione risultati non valida';END IF;
 FOR bad IN SELECT value FROM jsonb_array_elements(jsonb_build_array(sub#-'{battles,battle-ionio}',jsonb_set(sub,'{battles,battle-ionio,hits}','{"ZARA":1}'),jsonb_set(sub,'{battles,battle-sicilia,transports,op1:TR-A:1,hull}','4'),sub#-'{battles,battle-sicilia,transports,op1:TR-A:2}',jsonb_set(sub,'{battles,battle-ionio,convoys}','{}'))) LOOP
  rejected:=false;BEGIN PERFORM campaign_private.v321_validate_battle_bundle(r,'axis',bad);EXCEPTION WHEN OTHERS THEN rejected:=true;END;
  IF NOT rejected THEN RAISE EXCEPTION 'Esito non valido accettato';END IF;
 END LOOP;
 v:=campaign_private.v321_public_battles(r,'allies',false);
 IF v->0?'axisForces' OR jsonb_array_length(v->0->'landings')<>0 OR v::text LIKE '%napoli%' OR v::text LIKE '%gibilterra%' OR v::text LIKE '%malta%' THEN RAISE EXCEPTION 'Fuga dati pre-conclusione';END IF;
 v:=campaign_private.v321_public_battles(r,'allies',true);
 IF NOT (v->0?'axisForces') OR v::text LIKE '%napoli%' OR v::text LIKE '%gibilterra%' OR v::text LIKE '%malta%' THEN RAISE EXCEPTION 'Fuga dati dopo conclusione';END IF;
END $test$;
